-- ⚠️ chat_safety.sql 을 실행한 뒤에는 이 파일을 다시 실행하지 말 것 (안전장치가 들어간 함수를 옛 함수로 덮어씀)
-- 홈 화면 전체 채팅 테이블 & RPC
create table if not exists public.global_chat (
  id bigserial primary key,
  author_id uuid not null references public.profiles(id) on delete cascade,
  author_name text not null,
  body text not null check (char_length(body) between 1 and 80),
  created_at timestamptz not null default now()
);

alter table public.global_chat enable row level security;

drop policy if exists "global_chat_read" on public.global_chat;
create policy "global_chat_read" on public.global_chat for select using (true);

create or replace function public.get_global_chat()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', c.id,
      'author_id', c.author_id,
      'author_name', coalesce(pr.nickname, c.author_name),
      'author_title', coalesce(nullif(sv.data->>'titleOverride', ''), sv.data->>'title'),
      'body', c.body,
      'created_at', c.created_at
    ) order by c.created_at desc)
    from (select * from public.global_chat order by created_at desc limit 30) c
    left join public.profiles pr on pr.id = c.author_id
    left join public.saves sv on sv.user_id = c.author_id
  ), '[]'::jsonb);
$$;

create or replace function public.send_global_chat(chat_body text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  nick text;
  txt text := btrim(coalesce(chat_body, ''));
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if char_length(txt) < 1 or char_length(txt) > 80 then
    raise exception '채팅은 1~80자로 입력해 주세요';
  end if;
  select nickname into nick from public.profiles where id = me;
  insert into public.global_chat (author_id, author_name, body)
  values (me, coalesce(nick, '낚시꾼'), txt);
  return public.get_global_chat();
end;
$$;

create or replace function public.delete_global_chat(chat_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  did bigint;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  delete from public.global_chat where id = chat_id and author_id = me returning id into did;
  if did is null then raise exception '본인 채팅만 삭제할 수 있어요'; end if;
  return public.get_global_chat();
end;
$$;

grant execute on function public.get_global_chat() to anon, authenticated;
grant execute on function public.send_global_chat(text) to authenticated;
grant execute on function public.delete_global_chat(bigint) to authenticated;
