-- 전체채팅 · 수족관 방명록 안전장치 (금칙어·링크 필터, 도배 방지, 채금, 삭제 권한, 신고, 차단)
-- Supabase 대시보드 > SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다.
-- 먼저 schema.sql · global_chat.sql · aquarium_social.sql 이 실행돼 있어야 한다.
-- 주의: 이 파일을 실행한 뒤에는 global_chat.sql · aquarium_social.sql 을 다시 실행하지 말 것
--       (그 파일들의 옛 함수가 여기서 바꾼 함수를 덮어써 안전장치가 풀린다)

-- ============================================================
-- 0) 준비: 채금 컬럼, 조회 속도용 인덱스
-- ============================================================
-- 유저는 profiles 의 nickname·char 만 고칠 수 있어서(schema.sql 의 grant) 이 칸은 스스로 못 바꾼다
alter table public.profiles add column if not exists chat_muted_until timestamptz;

create index if not exists global_chat_author_time_idx on public.global_chat (author_id, created_at desc);
create index if not exists aquarium_comments_author_time_idx on public.aquarium_comments (author_id, created_at desc);

-- 관리자 여부
create or replace function public.chat_is_admin(uid uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select is_admin from public.profiles where id = uid), false);
$$;

-- ============================================================
-- 1) 금칙어 (나중에 이 테이블에 insert / delete 로 추가·수정)
--    예) insert into public.chat_banned_words (word, kind) values ('새단어', '욕설') on conflict do nothing;
--        delete from public.chat_banned_words where word = '뺄단어';
--    '보지(마)', '자지(마)', '시바(견)'처럼 평범한 말에 섞이는 단어는 일부러 뺐다
--    검사할 때 글은 소문자로 바꾸고 띄어쓰기·특수문자를 빼고 비교한다 ("시 발", "시.발" 도 걸림)
-- ============================================================
create table if not exists public.chat_banned_words (
  word text primary key,
  kind text not null default '기타',
  created_at timestamptz not null default now()
);
alter table public.chat_banned_words enable row level security;
-- 정책 없음 = 앱에서는 못 읽고, 아래 검사 함수(security definer)만 읽는다

insert into public.chat_banned_words (word, kind) values
  -- 욕설
  ('시발', '욕설'), ('씨발', '욕설'), ('씨바', '욕설'), ('ㅅㅂ', '욕설'), ('ㅆㅂ', '욕설'),
  ('병신', '욕설'), ('븅신', '욕설'), ('ㅂㅅ', '욕설'), ('좆', '욕설'), ('존나', '욕설'), ('졸라', '욕설'), ('ㅈㄴ', '욕설'),
  ('개새끼', '욕설'), ('개색기', '욕설'), ('개세끼', '욕설'), ('미친놈', '욕설'), ('미친년', '욕설'), ('미친새끼', '욕설'),
  ('지랄', '욕설'), ('ㅈㄹ', '욕설'), ('엠창', '욕설'), ('니애미', '욕설'), ('느금마', '욕설'), ('느그엄마', '욕설'),
  ('닥쳐', '욕설'), ('꺼져', '욕설'), ('등신', '욕설'), ('찐따', '욕설'),
  ('fuck', '욕설'), ('shit', '욕설'), ('bitch', '욕설'),
  -- 성적
  ('섹스', '성적'), ('섹파', '성적'), ('야동', '성적'), ('자위행위', '성적'),
  ('조건만남', '성적'), ('원나잇', '성적'), ('sex', '성적'), ('porn', '성적'),
  -- 사행성
  ('토토사이트', '사행성'), ('카지노', '사행성'), ('바카라', '사행성'), ('먹튀', '사행성'), ('도박', '사행성'),
  ('홀덤', '사행성'), ('배팅', '사행성'), ('베팅', '사행성'), ('파워볼', '사행성'),
  -- 광고성
  ('텔레그램', '광고'), ('오픈채팅', '광고'), ('오픈톡', '광고'), ('카톡아이디', '광고'),
  ('리딩방', '광고'), ('코인리딩', '광고'), ('부업', '광고'), ('대출', '광고'), ('홍보합니다', '광고'), ('광고합니다', '광고')
on conflict (word) do nothing;

-- ============================================================
-- 2) 공용 검사 함수
-- ============================================================
-- 글 내용 검사: 외부 링크 · 금칙어. 걸리면 예외
create or replace function public.chat_check_text(txt text)
returns void
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  low text := lower(coalesce(txt, ''));
  nospace text := regexp_replace(lower(coalesce(txt, '')), '\s+', '', 'g');
  -- 금칙어 비교용: 띄어쓰기·숫자 아닌 특수문자 제거
  norm text := regexp_replace(lower(coalesce(txt, '')), '[[:space:][:punct:]·ㆍ~★☆♥♡]+', '', 'g');
  hit text;
begin
  -- 외부 링크: 주소, www, 도메인, 오픈채팅·디스코드·텔레그램 초대
  if low ~ 'https?:' or nospace ~ 'https?://' or nospace ~ 'www\.'
     or nospace ~ '[a-z0-9가-힣-]+\.(com|net|org|kr|co|gg|io|me|xyz|top|ly|tv|app|link|site|shop|info|biz|club|online|store|to)($|[^a-z])'
     or nospace ~ '(open\.kakao|discord\.(gg|com)|discordapp|t\.me/|bit\.ly)'
     or nospace ~ '(닷컴|닷넷|닷케이알|쩜컴|점컴)'
  then
    raise exception '외부 링크는 보낼 수 없어요';
  end if;

  select w.word into hit
  from public.chat_banned_words w
  where position(lower(w.word) in norm) > 0 or position(lower(w.word) in nospace) > 0
  limit 1;
  if hit is not null then
    raise exception '사용할 수 없는 단어가 있어요';
  end if;
end;
$$;

-- 채금 검사: 걸리면 남은 시간 안내
create or replace function public.chat_check_mute(uid uuid)
returns void
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  until_at timestamptz;
  mins int;
begin
  select chat_muted_until into until_at from public.profiles where id = uid;
  if until_at is null or until_at <= now() then return; end if;
  if until_at > now() + interval '50 years' then
    raise exception '채팅이 금지된 계정이에요';
  end if;
  mins := ceil(extract(epoch from (until_at - now())) / 60.0)::int;
  if mins >= 60 then
    raise exception '채팅 금지 중이에요 (%시간 %분 남음)', mins / 60, mins % 60;
  end if;
  raise exception '채팅 금지 중이에요 (%분 남음)', greatest(mins, 1);
end;
$$;

-- 도배 검사: 채팅·방명록을 합쳐 3초 안 재전송, 같은 문구 10초 안 재전송 차단
create or replace function public.chat_check_rate(uid uuid, txt text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  last_at timestamptz;
begin
  -- 같은 유저가 동시에 여러 번 보내 검사를 빠져나가지 않게 한 줄로 세운다
  perform pg_advisory_xact_lock(hashtext('chat_rate:' || uid::text));
  select greatest(
    (select max(created_at) from public.global_chat where author_id = uid),
    (select max(created_at) from public.aquarium_comments where author_id = uid)
  ) into last_at;
  if last_at is not null and last_at > now() - interval '3 seconds' then
    raise exception '잠시 후 다시 보내 주세요';
  end if;
  if exists (select 1 from public.global_chat where author_id = uid and btrim(body) = txt and created_at > now() - interval '10 seconds')
     or exists (select 1 from public.aquarium_comments where author_id = uid and btrim(body) = txt and created_at > now() - interval '10 seconds') then
    raise exception '같은 내용은 잠시 후 다시 보내 주세요';
  end if;
end;
$$;

-- ============================================================
-- 3) 차단 · 신고 테이블
-- ============================================================
create table if not exists public.chat_blocks (
  blocker_id uuid not null references public.profiles(id) on delete cascade,
  blocked_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index if not exists chat_blocks_blocked_idx on public.chat_blocks (blocked_id);
alter table public.chat_blocks enable row level security;

drop policy if exists "chat_blocks_select_own" on public.chat_blocks;
create policy "chat_blocks_select_own" on public.chat_blocks for select to authenticated using (blocker_id = auth.uid());
drop policy if exists "chat_blocks_insert_own" on public.chat_blocks;
create policy "chat_blocks_insert_own" on public.chat_blocks for insert to authenticated with check (blocker_id = auth.uid());
drop policy if exists "chat_blocks_delete_own" on public.chat_blocks;
create policy "chat_blocks_delete_own" on public.chat_blocks for delete to authenticated using (blocker_id = auth.uid());
revoke all on public.chat_blocks from anon;
grant select, insert, delete on public.chat_blocks to authenticated;

create table if not exists public.chat_reports (
  id bigserial primary key,
  target_type text not null check (target_type in ('global_chat', 'aquarium_comment')),
  target_ref_id bigint not null,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  target_user_id uuid references public.profiles(id) on delete set null,
  reason text not null default '' check (char_length(reason) <= 100),
  body_snapshot text, -- 신고 당시 글 내용 (글이 지워져도 관리자가 볼 수 있게)
  created_at timestamptz not null default now(),
  unique (reporter_id, target_type, target_ref_id)
);
alter table public.chat_reports enable row level security;

drop policy if exists "chat_reports_admin_read" on public.chat_reports;
create policy "chat_reports_admin_read" on public.chat_reports for select to authenticated using (public.chat_is_admin(auth.uid()));
revoke all on public.chat_reports from anon, authenticated;
grant select on public.chat_reports to authenticated; -- 위 정책 때문에 관리자만 실제로 보인다
-- 신고 등록은 아래 report_chat RPC 로만

-- ============================================================
-- 4) 전체채팅 RPC (시그니처 그대로)
-- ============================================================
-- (선택) 비로그인 화면에 채팅이 필요 없으면 아래 두 줄로 로그인 유저 전용으로 잠글 수 있다. 지금은 게스트도 보므로 유지
-- drop policy if exists "global_chat_read" on public.global_chat;
-- create policy "global_chat_read" on public.global_chat for select to authenticated using (true);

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
    from (
      select g.* from public.global_chat g
      where auth.uid() is null
         or not exists (select 1 from public.chat_blocks b where b.blocker_id = auth.uid() and b.blocked_id = g.author_id)
      order by g.created_at desc limit 30
    ) c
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
  perform public.chat_check_mute(me);
  perform public.chat_check_text(txt);
  perform public.chat_check_rate(me, txt);
  select nickname into nick from public.profiles where id = me;
  insert into public.global_chat (author_id, author_name, body)
  values (me, coalesce(nick, '낚시꾼'), txt);
  return public.get_global_chat();
end;
$$;

-- 작성자 본인 또는 관리자만 삭제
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
  delete from public.global_chat
  where id = chat_id and (author_id = me or public.chat_is_admin(me))
  returning id into did;
  if did is null then raise exception '삭제 권한이 없어요'; end if;
  return public.get_global_chat();
end;
$$;

-- ============================================================
-- 5) 수족관 방명록 RPC (시그니처 그대로)
-- ============================================================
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
  perform public.chat_check_mute(me);
  -- 집주인이 나를 차단했으면 그 수족관엔 못 남김
  if exists (select 1 from public.chat_blocks where blocker_id = target_id and blocked_id = me) then
    raise exception '이 수족관에는 댓글을 남길 수 없어요';
  end if;
  perform public.chat_check_text(txt);
  perform public.chat_check_rate(me, txt);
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
  -- 수정으로 금칙어·링크를 넣거나 채금 중에 고치는 것도 막는다
  perform public.chat_check_mute(me);
  perform public.chat_check_text(txt);
  update public.aquarium_comments set body = txt where id = comment_id and author_id = me returning owner_id into oid;
  if oid is null then raise exception '본인 댓글만 수정할 수 있어요'; end if;
  return public.get_aquarium_social(oid);
end;
$$;

-- 작성자 본인 · 수족관 주인 · 관리자만 삭제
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
  delete from public.aquarium_comments
  where id = comment_id and (author_id = me or owner_id = me or public.chat_is_admin(me))
  returning owner_id into oid;
  if oid is null then raise exception '삭제 권한이 없어요'; end if;
  return public.get_aquarium_social(oid);
end;
$$;

-- ============================================================
-- 6) 신고 · 차단 · 채금 RPC
-- ============================================================
-- 신고: kind = 'global_chat' | 'aquarium_comment'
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

create or replace function public.block_chat_user(target_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  if target_id is null or target_id = me then raise exception '차단할 수 없어요'; end if;
  insert into public.chat_blocks (blocker_id, blocked_id) values (me, target_id) on conflict do nothing;
  return jsonb_build_object('ok', true);
end;
$$;

create or replace function public.unblock_chat_user(target_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
begin
  if me is null then raise exception '로그인이 필요해요'; end if;
  delete from public.chat_blocks where blocker_id = me and blocked_id = target_id;
  return public.get_chat_blocks();
end;
$$;

-- 내가 차단한 유저 목록 (닉네임 포함)
create or replace function public.get_chat_blocks()
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((
    select jsonb_agg(jsonb_build_object('id', b.blocked_id, 'nickname', coalesce(p.nickname, '낚시꾼'), 'created_at', b.created_at) order by b.created_at desc)
    from public.chat_blocks b
    left join public.profiles p on p.id = b.blocked_id
    where b.blocker_id = auth.uid()
  ), '[]'::jsonb);
$$;

-- 관리자 채금: mute_hours = 1 · 24 (시간), -1 = 영구, 0 = 해제
create or replace function public.admin_mute_chat(target_id uuid, mute_hours int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  until_at timestamptz;
begin
  if me is null or not public.chat_is_admin(me) then raise exception '관리자만 할 수 있어요'; end if;
  if target_id is null or target_id = me then raise exception '채금할 수 없어요'; end if;
  if mute_hours is null or mute_hours = 0 then
    until_at := null;
  elsif mute_hours < 0 then
    until_at := now() + interval '100 years';
  else
    until_at := now() + make_interval(hours => least(mute_hours, 24 * 365));
  end if;
  update public.profiles set chat_muted_until = until_at where id = target_id;
  if not found then raise exception '없는 유저예요'; end if;
  return jsonb_build_object('ok', true, 'muted_until', until_at);
end;
$$;

-- ============================================================
-- 6-2) 관리자 신고 목록 (게임 설정 화면의 '신고 목록'에서 씀)
-- ============================================================
alter table public.chat_reports add column if not exists handled boolean not null default false;
create index if not exists chat_reports_open_idx on public.chat_reports (handled, created_at desc);

-- 관리자만: 처리 안 한 신고(최근 100개). 대상 닉네임·채금 상태·원글이 아직 있는지 포함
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
        -- 같은 글에 들어온 신고 수
        'count', (select count(*) from public.chat_reports r2 where r2.target_type = r.target_type and r2.target_ref_id = r.target_ref_id and not r2.handled),
        'exists', case when r.target_type = 'global_chat'
                       then exists (select 1 from public.global_chat g where g.id = r.target_ref_id)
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

-- 관리자만: 처리 완료 (같은 글에 들어온 신고를 한꺼번에), del = true 면 원글도 지움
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
    else delete from public.aquarium_comments where id = rid; end if;
  end if;
  update public.chat_reports set handled = true where target_type = t and target_ref_id = rid;
  return public.get_chat_reports();
end;
$$;

-- ============================================================
-- 7) 실행 권한
-- ============================================================
-- 내부 검사 함수는 앱에서 직접 못 부르게
revoke execute on function public.chat_check_text(text) from public, anon, authenticated;
revoke execute on function public.chat_check_mute(uuid) from public, anon, authenticated;
revoke execute on function public.chat_check_rate(uuid, text) from public, anon, authenticated;
revoke execute on function public.chat_is_admin(uuid) from public, anon, authenticated;

grant execute on function public.get_global_chat() to anon, authenticated;
grant execute on function public.send_global_chat(text) to authenticated;
grant execute on function public.delete_global_chat(bigint) to authenticated;
grant execute on function public.get_aquarium_social(uuid) to anon, authenticated;
grant execute on function public.comment_aquarium(uuid, text) to authenticated;
grant execute on function public.edit_aquarium_comment(bigint, text) to authenticated;
grant execute on function public.delete_aquarium_comment(bigint) to authenticated;
grant execute on function public.report_chat(text, bigint, text) to authenticated;
grant execute on function public.block_chat_user(uuid) to authenticated;
grant execute on function public.unblock_chat_user(uuid) to authenticated;
grant execute on function public.get_chat_blocks() to authenticated;
grant execute on function public.admin_mute_chat(uuid, int) to authenticated;
grant execute on function public.get_chat_reports() to authenticated;
grant execute on function public.handle_chat_report(bigint, boolean) to authenticated;
