-- 피싱업체 — 수족관 마실 (추천 수족관 · 단골) (2026-12-23)
-- Supabase SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다.
-- 먼저 schema.sql · aquarium_social.sql · chat_safety.sql 이 실행돼 있어야 한다 (그 파일들을 다시 실행할 필요는 없음).
-- 새 테이블은 없고, 기존 데이터를 바꾸거나 지우지 않는다. 단골 목록은 각자 저장 데이터(favAq)에 들어 있다.

-- ============================================================
-- 1) 한 사람 카드 (안에서만 쓰는 함수, 화면에서 직접 못 부름)
--    랭킹(get_ranking)과 같은 칸만 넘긴다. 돈·가방 등 다른 저장 정보는 넘기지 않는다
-- ============================================================
create or replace function public.aquarium_card(uid uuid)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'id', p.id,
    'nickname', p.nickname,
    'char', p."char",
    'title', left(nullif(s.data->>'titleOverride', ''), 14),
    'lv', coalesce((s.data->>'lv')::int, 1),
    'catches', coalesce((
      select sum((e.value->>'catches')::int)
      from jsonb_each(case when jsonb_typeof(s.data->'perChar') = 'object' then s.data->'perChar' else '{}'::jsonb end) e
    ), 0),
    'dex', coalesce(
      case when jsonb_typeof(s.data->'rankDex') = 'number' then (s.data->>'rankDex')::int end,
      case when jsonb_typeof(s.data->'dex') = 'array' then jsonb_array_length(s.data->'dex') end, 0),
    -- 주간 점수·콤보는 랭킹에서만 보여 준다 (AI 계정은 랭킹에서 값을 조정하므로 여기서 원래 값이 새지 않게 0)
    'boss_score', 0,
    'best_combo', 0,
    'big_cm', 0,
    'is_admin', p.is_admin,
    'is_me', coalesce(p.id = auth.uid(), false),
    'week_likes', (
      select count(distinct l.liker_id) from public.aquarium_likes l
      where l.owner_id = p.id and l.created_at > now() - interval '7 days'
    ),
    'liked_today', exists (
      select 1 from public.aquarium_likes l
      where l.owner_id = p.id and l.liker_id = auth.uid()
        and l.like_date = to_char(now() at time zone 'Asia/Seoul', 'YYYY-MM-DD')
    ),
    'look', jsonb_build_object(
      'equip', s.data->'equip'->p."char",
      'coordi', s.data->'coordiEquip'->p."char",
      'suit', s.data->'suitEquip'->p."char",
      'pet', s.data->>'activePet',
      'zone', s.data->'zone',
      'fx', s.data->'fxEquip'->p."char",
      'frame', s.data->>'frame',
      'aquarium', case when jsonb_typeof(s.data->'aquarium') = 'array' then s.data->'aquarium' else '[]'::jsonb end,
      'house', coalesce((s.data->>'house')::int, 1),
      'bestCombo', case when jsonb_typeof(s.data->'bestCombo') = 'number' then least((s.data->>'bestCombo')::int, 9999) else 0 end
    )
  )
  from public.profiles p
  left join public.saves s on s.user_id = p.id
  where p.id = uid;
$$;

revoke all on function public.aquarium_card(uuid) from public, anon, authenticated;

-- ============================================================
-- 2) 한 사람 정보: 채팅·방명록 이름을 눌렀을 때 랭킹 50위 밖이어도 실제 레벨·수족관이 보이게
-- ============================================================
create or replace function public.get_player_card(target_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then raise exception '로그인이 필요해요'; end if;
  return public.aquarium_card(target_id);
end;
$$;

revoke all on function public.get_player_card(uuid) from public, anon;
grant execute on function public.get_player_card(uuid) to authenticated;

-- ============================================================
-- 3) 마실 목록: { picks: 추천 5곳, favs: 단골 (최대 20명, 보낸 순서대로) }
--    추천 = 최근 7일 하트 준 사람이 많은 곳 2 + 최근 7일 나에게 하트·방명록 남긴 사람 1 + 나머지는 하트 적은 곳 위주 랜덤
--    나 · 이미 이웃(서로 이웃 포함) · 빈 수족관 · 내가 차단한 사람 · AI 계정은 빼고, 오늘 이미 하트를 준 곳은 뒤로 보낸다
-- ============================================================
create or replace function public.get_aquarium_visits(fav_ids uuid[] default '{}')
returns jsonb
language plpgsql
volatile
security definer
set search_path = public
as $$
declare
  me uuid := auth.uid();
  today_kst text := to_char(now() at time zone 'Asia/Seoul', 'YYYY-MM-DD');
  -- AUTO_IDS (app.js) · ranking.sql 과 같은 6명. AI 계정이 늘면 여기도 추가
  ai uuid[] := array[
    '118e3cdd-9fda-4b45-8b70-708503b3564c',
    '1c08629b-b8ab-44ff-8264-75f8840fe2dd',
    'e86440a3-ee59-4106-9983-3c3dd08f9c87',
    'b9db4655-4240-4093-a4c9-ff7e50f4dd0c',
    '0d7ff288-9a86-4907-9b04-e86db43a8bf2',
    '61082f36-65ec-457b-bfca-fac54e3844e8'
  ]::uuid[];
  picks jsonb;
  favs jsonb;
begin
  if me is null then raise exception '로그인이 필요해요'; end if;

  with cand as materialized (
    select p.id,
      (select count(distinct l.liker_id) from public.aquarium_likes l
        where l.owner_id = p.id and l.created_at > now() - interval '7 days') as wl,
      exists (select 1 from public.aquarium_likes l
        where l.owner_id = p.id and l.liker_id = me and l.like_date = today_kst) as liked,
      greatest(
        (select max(l.created_at) from public.aquarium_likes l where l.owner_id = me and l.liker_id = p.id),
        (select max(c.created_at) from public.aquarium_comments c where c.owner_id = me and c.author_id = p.id)
      ) as came_at,
      random() as rnd
    from public.profiles p
    join public.saves s on s.user_id = p.id
    where p.id <> me
      and p.id <> all (ai)
      and p.id <> all (coalesce(fav_ids, '{}'::uuid[]))
      and case when jsonb_typeof(s.data->'aquarium') = 'array' then jsonb_array_length(s.data->'aquarium') else 0 end > 0
      and not exists (select 1 from public.chat_blocks b where b.blocker_id = me and b.blocked_id = p.id)
  ),
  hot as materialized (
    select id from cand where wl > 0 order by liked, wl desc, rnd limit 2
  ),
  came as materialized (
    select id from cand
    where came_at > now() - interval '7 days' and id not in (select id from hot)
    order by liked, came_at desc limit 1
  ),
  rest as materialized (
    select id from cand
    where id not in (select id from hot) and id not in (select id from came)
    order by liked, wl + rnd * 3
    limit 5 - (select count(*) from hot) - (select count(*) from came)
  ),
  chosen as (
    select id, 'hot' as why, 1 as o from hot
    union all select id, 'came', 2 from came
    union all select id, 'rand', 3 from rest
  )
  select coalesce(jsonb_agg(public.aquarium_card(ch.id) || jsonb_build_object('why', ch.why) order by c.liked, ch.o, c.rnd), '[]'::jsonb)
    into picks
  from chosen ch join cand c on c.id = ch.id;

  select coalesce(jsonb_agg(public.aquarium_card(p.id) order by f.o), '[]'::jsonb)
    into favs
  from (
    select x.id, min(x.o) as o
    from unnest(coalesce(fav_ids, '{}'::uuid[])) with ordinality as x(id, o)
    where x.o <= 20
    group by x.id
  ) f
  join public.profiles p on p.id = f.id
  where p.id <> me
    and not exists (select 1 from public.chat_blocks b where b.blocker_id = me and b.blocked_id = p.id);

  return jsonb_build_object('picks', picks, 'favs', favs);
end;
$$;

revoke all on function public.get_aquarium_visits(uuid[]) from public, anon;
grant execute on function public.get_aquarium_visits(uuid[]) to authenticated;
