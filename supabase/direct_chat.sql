-- 피싱업체 — 서로 이웃끼리 1:1 대화 (2026-12-23)
-- Supabase SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다.
-- 먼저 schema.sql · global_chat.sql · aquarium_social.sql · chat_safety.sql 이 실행돼 있어야 한다.
-- 주의: chat_safety.sql 을 나중에 다시 실행했다면 이 파일도 다시 실행할 것 (신고 함수 3개를 여기서 넓혀 쓴다).
-- 서로 이웃 = 두 사람 저장 데이터(favAq)에 서로의 id 가 있고, 어느 쪽도 상대를 차단하지 않은 사이

-- 1) 대화 표: 앱에서 직접 읽고 쓰지 못하고 아래 함수로만 다룬다
create table if not exists public.direct_messages (
  id bigserial primary key,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  receiver_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 80),
  read_at timestamptz,
  created_at timestamptz not null default now(),
  check (sender_id <> receiver_id)
);
create index if not exists direct_messages_pair_idx on public.direct_messages (sender_id, receiver_id, id desc);
create index if not exists direct_messages_unread_idx on public.direct_messages (receiver_id, sender_id) where read_at is null;
create index if not exists direct_messages_time_idx on public.direct_messages (created_at);
alter table public.direct_messages enable row level security;
revoke all on public.direct_messages from public, anon, authenticated;

-- 2) 안에서만 쓰는 함수
create or replace function public.dm_has_fav(owner uuid, target uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select case when jsonb_typeof(s.data->'favAq') = 'array' then (s.data->'favAq') ? target::text else false end
    from public.saves s where s.user_id = owner
  ), false);
$$;

create or replace function public.dm_is_mutual(a uuid, b uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select a is not null and b is not null and a <> b
    and public.dm_has_fav(a, b) and public.dm_has_fav(b, a)
    and not exists (
      select 1 from public.chat_blocks k
      where (k.blocker_id = a and k.blocked_id = b) or (k.blocker_id = b and k.blocked_id = a)
    );
$$;

-- 3) 서로 이웃 목록과 안 읽은 글 수 · 마지막 대화 시각
create or replace function public.get_dm_list()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', p.id,
      'unread', (
        select count(*) from public.direct_messages m
        where m.receiver_id = me and m.sender_id = p.id and m.read_at is null
          and m.created_at > now() - interval '30 days'
      ),
      'last_at', (
        select max(m.created_at) from public.direct_messages m
        where ((m.sender_id = me and m.receiver_id = p.id) or (m.sender_id = p.id and m.receiver_id = me))
          and m.created_at > now() - interval '30 days'
      )
    ))
    from public.saves s
    cross join lateral jsonb_array_elements_text(
      case when jsonb_typeof(s.data->'favAq') = 'array' then s.data->'favAq' else '[]'::jsonb end
    ) f(fid)
    join public.profiles p on p.id::text = f.fid
    where s.user_id = me and public.dm_is_mutual(me, p.id)
  ), '[]'::jsonb);
end;
$$;

-- 4) 대화 읽기: 최근 50개 (새 글이 앞). 받은 글은 읽음으로 바꾼다
create or replace function public.get_dm(target_id uuid)
returns jsonb
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if not public.dm_is_mutual(me, target_id) then raise exception '서로 이웃일 때만 대화할 수 있어요'; end if;
  delete from public.direct_messages where created_at < now() - interval '30 days';
  update public.direct_messages set read_at = now()
  where receiver_id = me and sender_id = target_id and read_at is null;
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'id', m.id, 'author_id', m.sender_id, 'body', m.body, 'created_at', m.created_at
    ) order by m.id desc)
    from (
      select d.* from public.direct_messages d
      where (d.sender_id = me and d.receiver_id = target_id)
         or (d.sender_id = target_id and d.receiver_id = me)
      order by d.id desc limit 50
    ) m
  ), '[]'::jsonb);
end;
$$;

-- 5) 보내기: 전체채팅과 같은 검사 (채금 · 욕설 · 링크 · 3초 도배 · 10초 같은 글)
create or replace function public.send_dm(target_id uuid, chat_body text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  txt text := btrim(coalesce(chat_body, ''));
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if char_length(txt) < 1 or char_length(txt) > 80 then
    raise exception '대화는 1~80자로 입력해 주세요';
  end if;
  if not public.dm_is_mutual(me, target_id) then raise exception '서로 이웃일 때만 대화할 수 있어요'; end if;
  perform public.chat_check_mute(me);
  perform public.chat_check_text(txt);
  perform public.chat_check_rate(me, txt);
  if exists (select 1 from public.direct_messages where sender_id = me and created_at > now() - interval '3 seconds') then
    raise exception '잠시 후 다시 보내 주세요';
  end if;
  if exists (select 1 from public.direct_messages where sender_id = me and body = txt and created_at > now() - interval '10 seconds') then
    raise exception '같은 내용은 잠시 후 다시 보내 주세요';
  end if;
  insert into public.direct_messages (sender_id, receiver_id, body) values (me, target_id, txt);
  return public.get_dm(target_id);
end;
$$;

-- 6) 내가 쓴 글 지우기 (상대 화면에서도 사라짐)
create or replace function public.delete_dm(message_id bigint)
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
  delete from public.direct_messages where id = message_id and sender_id = me returning id into did;
  if did is null then raise exception '삭제 권한이 없어요'; end if;
  return jsonb_build_object('ok', true);
end;
$$;

-- 7) 신고: 종류에 'direct' 추가. 받은 사람만 신고할 수 있고, 관리자는 신고된 그 글만 본다
alter table public.chat_reports add column if not exists handled boolean not null default false;
create index if not exists chat_reports_open_idx on public.chat_reports (handled, created_at desc);
alter table public.chat_reports drop constraint if exists chat_reports_target_type_check;
alter table public.chat_reports add constraint chat_reports_target_type_check
  check (target_type in ('global_chat', 'aquarium_comment', 'direct'));

create or replace function public.report_chat(kind text, ref_id bigint, reason text default '')
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  uid uuid;
  snap text;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if kind = 'global_chat' then
    select author_id, body into uid, snap from public.global_chat where id = ref_id;
  elsif kind = 'aquarium_comment' then
    select author_id, body into uid, snap from public.aquarium_comments where id = ref_id;
  elsif kind = 'direct' then
    select sender_id, body into uid, snap from public.direct_messages where id = ref_id and receiver_id = me;
  else
    raise exception '잘못된 신고예요';
  end if;
  if uid is null then raise exception '이미 지워진 글이에요'; end if;
  if uid = me then raise exception '내 글은 신고할 수 없어요'; end if;
  insert into public.chat_reports (target_type, target_ref_id, reporter_id, target_user_id, reason, body_snapshot)
  values (kind, ref_id, me, uid, left(coalesce(reason, ''), 100), snap)
  on conflict (reporter_id, target_type, target_ref_id) do nothing;
  if not found then raise exception '이미 신고한 글이에요'; end if;
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.get_chat_reports()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.chat_is_admin(auth.uid()) then raise exception '관리자만 볼 수 있어요'; end if;
  return coalesce((
    select jsonb_agg(x order by (x->>'created_at') desc)
    from (
      select jsonb_build_object(
        'id', r.id,
        'created_at', r.created_at,
        'target_type', r.target_type,
        'target_ref_id', r.target_ref_id,
        'reason', r.reason,
        'body', r.body_snapshot,
        'reporter_name', coalesce(rp.nickname, '?'),
        'target_user_id', r.target_user_id,
        'target_name', coalesce(tp.nickname, '?'),
        'target_muted_until', tp.chat_muted_until,
        'count', (select count(*) from public.chat_reports r2 where r2.target_type = r.target_type and r2.target_ref_id = r.target_ref_id and not r2.handled),
        'exists', case r.target_type
                    when 'global_chat' then exists (select 1 from public.global_chat g where g.id = r.target_ref_id)
                    when 'direct' then exists (select 1 from public.direct_messages d where d.id = r.target_ref_id)
                    else exists (select 1 from public.aquarium_comments a where a.id = r.target_ref_id) end
      ) as x
      from public.chat_reports r
      left join public.profiles rp on rp.id = r.reporter_id
      left join public.profiles tp on tp.id = r.target_user_id
      where not r.handled
      order by r.created_at desc
      limit 100
    ) t
  ), '[]'::jsonb);
end;
$$;

create or replace function public.handle_chat_report(report_id bigint, del boolean default false)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  t text;
  rid bigint;
begin
  if not public.chat_is_admin(auth.uid()) then raise exception '관리자만 할 수 있어요'; end if;
  select target_type, target_ref_id into t, rid from public.chat_reports where id = report_id;
  if t is null then raise exception '없는 신고예요'; end if;
  if del then
    if t = 'global_chat' then delete from public.global_chat where id = rid;
    elsif t = 'direct' then delete from public.direct_messages where id = rid;
    else delete from public.aquarium_comments where id = rid; end if;
  end if;
  update public.chat_reports set handled = true where target_type = t and target_ref_id = rid;
  return public.get_chat_reports();
end;
$$;

-- 8) 실행 권한
revoke all on function public.dm_has_fav(uuid, uuid) from public, anon, authenticated;
revoke all on function public.dm_is_mutual(uuid, uuid) from public, anon, authenticated;
revoke all on function public.get_dm_list() from public, anon;
revoke all on function public.get_dm(uuid) from public, anon;
revoke all on function public.send_dm(uuid, text) from public, anon;
revoke all on function public.delete_dm(bigint) from public, anon;
grant execute on function public.get_dm_list() to authenticated;
grant execute on function public.get_dm(uuid) to authenticated;
grant execute on function public.send_dm(uuid, text) to authenticated;
grant execute on function public.delete_dm(bigint) to authenticated;
grant execute on function public.report_chat(text, bigint, text) to authenticated;
grant execute on function public.get_chat_reports() to authenticated;
grant execute on function public.handle_chat_report(bigint, boolean) to authenticated;
