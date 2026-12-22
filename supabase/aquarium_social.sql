-- ⚠️ chat_safety.sql 을 실행한 뒤에는 이 파일을 다시 실행하지 말 것 (안전장치가 들어간 함수를 옛 함수로 덮어씀)
-- 수족관 좋아요(하루 10회 · 같은 유저 하루 1회 중복 불가) & 방명록 댓글
create table if not exists public.aquarium_likes (
  id bigserial primary key,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  liker_id uuid not null references public.profiles(id) on delete cascade,
  like_date text not null,
  created_at timestamptz not null default now(),
  unique (owner_id, liker_id, like_date)
);

create table if not exists public.aquarium_comments (
  id bigserial primary key,
  owner_id uuid not null references public.profiles(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  author_name text not null,
  body text not null check (char_length(body) between 1 and 80),
  created_at timestamptz not null default now()
);

alter table public.aquarium_likes enable row level security;
alter table public.aquarium_comments enable row level security;

create policy "aq_likes_read" on public.aquarium_likes for select using (true);
create policy "aq_comments_read" on public.aquarium_comments for select using (true);

create or replace function public.get_aquarium_social(target_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  today_kst text := to_char(now() at time zone 'Asia/Seoul', 'YYYY-MM-DD');
  me uuid := auth.uid();
begin
  return jsonb_build_object(
    'likes', (select count(*) from public.aquarium_likes where owner_id = target_id),
    'likedToday', case when me is null then false else exists(
      select 1 from public.aquarium_likes where owner_id = target_id and liker_id = me and like_date = today_kst
    ) end,
    'usedToday', case when me is null then 0 else (
      select count(*) from public.aquarium_likes where liker_id = me and like_date = today_kst
    ) end,
    'comments', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', c.id,
        'author_id', c.author_id,
        'author_name', coalesce(pr.nickname, c.author_name),
        'author_title', coalesce(nullif(sv.data->>'titleOverride', ''), sv.data->>'title'),
        'body', c.body,
        'created_at', c.created_at
      ) order by c.created_at desc)
      from (select * from public.aquarium_comments where owner_id = target_id order by created_at desc limit 30) c
      left join public.profiles pr on pr.id = c.author_id
      left join public.saves sv on sv.user_id = c.author_id
    ), '[]'::jsonb)
  );
end;
$$;

create or replace function public.like_aquarium(target_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  today_kst text := to_char(now() at time zone 'Asia/Seoul', 'YYYY-MM-DD');
  me uuid := auth.uid();
  used int;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if me = target_id then raise exception '내 수족관에는 하트를 누를 수 없어요'; end if;
  if exists (select 1 from public.aquarium_likes where owner_id = target_id and liker_id = me and like_date = today_kst) then
    raise exception '오늘 이미 이 수족관에 하트를 눌렀어요';
  end if;
  select count(*) into used from public.aquarium_likes where liker_id = me and like_date = today_kst;
  if used >= 10 then
    raise exception '오늘 하트 10회를 모두 사용했어요';
  end if;
  insert into public.aquarium_likes (owner_id, liker_id, like_date) values (target_id, me, today_kst);
  return public.get_aquarium_social(target_id);
end;
$$;

create or replace function public.comment_aquarium(target_id uuid, comment_body text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  nick text;
  txt text := btrim(coalesce(comment_body, ''));
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if char_length(txt) < 1 or char_length(txt) > 80 then
    raise exception '댓글은 1~80자로 입력해 주세요';
  end if;
  select nickname into nick from public.profiles where id = me;
  insert into public.aquarium_comments (owner_id, author_id, author_name, body)
  values (target_id, me, coalesce(nick, '낚시꾼'), txt);
  return public.get_aquarium_social(target_id);
end;
$$;

create or replace function public.edit_aquarium_comment(comment_id bigint, comment_body text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  txt text := btrim(coalesce(comment_body, ''));
  oid uuid;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if char_length(txt) < 1 or char_length(txt) > 80 then
    raise exception '댓글은 1~80자로 입력해 주세요';
  end if;
  update public.aquarium_comments set body = txt where id = comment_id and author_id = me returning owner_id into oid;
  if oid is null then raise exception '본인 댓글만 수정할 수 있어요'; end if;
  return public.get_aquarium_social(oid);
end;
$$;

create or replace function public.delete_aquarium_comment(comment_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  oid uuid;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  delete from public.aquarium_comments where id = comment_id and author_id = me returning owner_id into oid;
  if oid is null then raise exception '본인 댓글만 삭제할 수 있어요'; end if;
  return public.get_aquarium_social(oid);
end;
$$;

grant execute on function public.get_aquarium_social(uuid) to anon, authenticated;
grant execute on function public.like_aquarium(uuid) to authenticated;
grant execute on function public.comment_aquarium(uuid, text) to authenticated;
grant execute on function public.edit_aquarium_comment(bigint, text) to authenticated;
grant execute on function public.delete_aquarium_comment(bigint) to authenticated;
