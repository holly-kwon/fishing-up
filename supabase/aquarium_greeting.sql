-- 피싱업체 — 수족관 한 줄 인사말 (2026-12-27)
-- Supabase SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다.
-- 먼저 schema.sql · aquarium_social.sql · chat_safety.sql 이 실행돼 있어야 한다 (다시 실행할 필요는 없음).
-- 기존 데이터를 지우거나 바꾸지 않는다. chat_safety.sql 이나 direct_chat.sql 을 나중에 다시 실행했다면 이 파일도 다시 실행할 것
-- (get_aquarium_social · 신고 함수가 그 파일의 옛 버전으로 돌아가기 때문).

-- 1) 표: 한 사람에 한 줄. 고칠 때마다 id 가 새로 매겨져서, 바뀐 글은 다시 신고할 수 있다
create table if not exists public.aquarium_greetings (
  id bigserial primary key,
  owner_id uuid not null unique references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 20),
  created_at timestamptz not null default now()
);
alter table public.aquarium_greetings enable row level security;
-- 읽기·쓰기는 아래 함수로만 (금칙어 검사를 건너뛰지 못하게)
revoke all on public.aquarium_greetings from anon, authenticated;

-- 2) 수족관 정보에 greeting 추가. 나머지는 chat_safety.sql 과 같다. 내가 차단한 사람의 인사말은 안 보임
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
    'greeting', (
      select jsonb_build_object('id', g.id, 'body', g.body)
      from public.aquarium_greetings g
      where g.owner_id = target_id
        and (me is null or not exists (select 1 from public.chat_blocks b where b.blocker_id = me and b.blocked_id = target_id))
    ),
    'comments', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', c.id,
        'author_id', c.author_id,
        'author_name', coalesce(pr.nickname, c.author_name),
        'author_title', coalesce(nullif(sv.data->>'titleOverride', ''), sv.data->>'title'),
        'body', c.body,
        'created_at', c.created_at
      ) order by c.created_at desc)
      from (
        select a.* from public.aquarium_comments a
        where a.owner_id = target_id
          and (me is null or not exists (select 1 from public.chat_blocks b where b.blocker_id = me and b.blocked_id = a.author_id))
        order by a.created_at desc limit 30
      ) c
      left join public.profiles pr on pr.id = c.author_id
      left join public.saves sv on sv.user_id = c.author_id
    ), '[]'::jsonb)
  );
end;
$$;

-- 3) 내 인사말 저장. 빈 글이면 지움 (채팅 금지 중에도 지우기는 됨)
create or replace function public.set_aquarium_greeting(greeting_body text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  txt text := btrim(regexp_replace(coalesce(greeting_body, ''), '\s+', ' ', 'g'));
  old_body text;
  old_at timestamptz;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  perform pg_advisory_xact_lock(hashtext('aqua_greet:' || me::text));
  if txt = '' then
    delete from public.aquarium_greetings where owner_id = me;
    return public.get_aquarium_social(me);
  end if;
  if char_length(txt) > 20 then raise exception '인사말은 20자까지 쓸 수 있어요'; end if;
  perform public.chat_check_mute(me);
  perform public.chat_check_text(txt);
  select body, created_at into old_body, old_at from public.aquarium_greetings where owner_id = me;
  if old_body is not distinct from txt then return public.get_aquarium_social(me); end if;
  if old_at > now() - interval '3 seconds' then raise exception '잠시 후 다시 저장해 주세요'; end if;
  delete from public.aquarium_greetings where owner_id = me;
  insert into public.aquarium_greetings (owner_id, body) values (me, txt);
  return public.get_aquarium_social(me);
end;
$$;

-- 4) 신고: 종류에 'aquarium_greeting' 추가 (전체채팅·방명록·1:1 대화는 그대로)
alter table public.chat_reports add column if not exists handled boolean not null default false;
alter table public.chat_reports drop constraint if exists chat_reports_target_type_check;
alter table public.chat_reports add constraint chat_reports_target_type_check
  check (target_type in ('global_chat', 'aquarium_comment', 'direct', 'aquarium_greeting'));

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
  elsif kind = 'aquarium_greeting' then
    select owner_id, body into uid, snap from public.aquarium_greetings where id = ref_id;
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

-- 신고된 원글이 아직 있는지 (안에서만 씀. 1:1 대화 표가 없는 곳에서도 오류가 안 나게 종류별로 나눠 봄)
create or replace function public.chat_ref_exists(t text, rid bigint)
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if t = 'global_chat' then return exists (select 1 from public.global_chat where id = rid);
  elsif t = 'aquarium_comment' then return exists (select 1 from public.aquarium_comments where id = rid);
  elsif t = 'aquarium_greeting' then return exists (select 1 from public.aquarium_greetings where id = rid);
  elsif t = 'direct' then return exists (select 1 from public.direct_messages where id = rid);
  end if;
  return false;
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
        'exists', public.chat_ref_exists(r.target_type, r.target_ref_id)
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
    elsif t = 'aquarium_comment' then delete from public.aquarium_comments where id = rid;
    elsif t = 'aquarium_greeting' then delete from public.aquarium_greetings where id = rid;
    elsif t = 'direct' then delete from public.direct_messages where id = rid;
    end if;
  end if;
  update public.chat_reports set handled = true where target_type = t and target_ref_id = rid;
  return public.get_chat_reports();
end;
$$;

-- 5) 실행 권한
revoke all on function public.chat_ref_exists(text, bigint) from public, anon, authenticated;
revoke all on function public.set_aquarium_greeting(text) from public, anon;
grant execute on function public.set_aquarium_greeting(text) to authenticated;
grant execute on function public.get_aquarium_social(uuid) to anon, authenticated;
grant execute on function public.report_chat(text, bigint, text) to authenticated;
grant execute on function public.get_chat_reports() to authenticated;
grant execute on function public.handle_chat_report(bigint, boolean) to authenticated;
