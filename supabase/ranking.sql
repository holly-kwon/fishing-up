-- 피싱업체 — 온라인 랭킹
-- Supabase SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다.
-- char 는 SQL 예약어라 "char" 로 따옴표를 붙인다.
-- 다른 사람의 저장 데이터는 직접 읽을 수 없고, 이 함수가 랭킹에 필요한 숫자만 꺼내 준다.

-- 돌려주는 칸이 바뀌면 create or replace 만으로는 안 돼서 먼저 지운다
drop function if exists public.get_ranking(text);

create or replace function public.get_ranking(sort_by text default 'lv')
returns table (
  id uuid,
  rank bigint,
  nickname text,
  "char" text,
  title text,
  lv int,
  catches int,
  boss_score int,
  best_combo int,
  dex int,
  is_admin boolean,
  is_me boolean,
  look jsonb
)
language sql
stable
security definer
set search_path = public
as $$
  with r as (
    select
      p.id,
      p.nickname,
      p."char",
      p.is_admin,
      left(nullif(s.data->>'titleOverride', ''), 14) as title,
      coalesce((s.data->>'lv')::int, 1) as lv,
      coalesce((s.data->>'exp')::int, 0) as exp,
      coalesce((
        select sum((e.value->>'catches')::int)
        from jsonb_each(case when jsonb_typeof(s.data->'perChar') = 'object' then s.data->'perChar' else '{}'::jsonb end) e
      ), 0)::int as catches,
      case when coalesce((s.data->>'weeklyMig1')::boolean, false) = false
        then greatest(coalesce((s.data->>'weeklyBossScore')::int, 0), coalesce((s.data->>'bossScore')::int, 0))
        when (s.data->>'weeklyRankWeek')::int = floor((extract(epoch from now()) + 259200) / 604800)::int
        then coalesce((s.data->>'weeklyBossScore')::int, 0) else 0 end as boss_score,
      -- 주간 보스 점수를 마지막으로 올린 시각(ms). 동점이면 먼저 달성한 사람이 앞 (값 없으면 맨 뒤)
      coalesce((s.data->>'weeklyBossAt')::bigint, 9000000000000000) as boss_at,
      case when coalesce((s.data->>'weeklyMig1')::boolean, false) = false
        then greatest(coalesce((s.data->>'weeklyCombo')::int, 0), coalesce((s.data->>'bestCombo')::int, 0))
        when (s.data->>'weeklyRankWeek')::int = floor((extract(epoch from now()) + 259200) / 604800)::int
        then coalesce((s.data->>'weeklyCombo')::int, 0) else 0 end as best_combo,
      -- rankDex: 전 마을 입장 계정(꿀떡)은 열린 마을 기준 도감 수를 따로 저장 → 있으면 그걸 씀
      coalesce(case when jsonb_typeof(s.data->'rankDex') = 'number' then (s.data->>'rankDex')::int end,
               case when jsonb_typeof(s.data->'dex') = 'array' then jsonb_array_length(s.data->'dex') end, 0) as dex,
      -- 랭킹 팝업용: 그 캐릭터가 지금 입은 것만 (아이템·코디·슈트 id). 돈·가방 등 다른 저장 정보는 넘기지 않는다
      jsonb_build_object(
        'equip', s.data->'equip'->p."char",
        'coordi', s.data->'coordiEquip'->p."char",
        'suit', s.data->'suitEquip'->p."char",
        'pet', s.data->>'activePet',
        'zone', s.data->'zone',
        'fx', s.data->'fxEquip'->p."char",'frame', s.data->>'frame',
        'aquarium', coalesce(s.data->'aquarium', '[]'::jsonb),
        'house', coalesce((s.data->>'house')::int, 1)
      ) as look
    from profiles p
    left join saves s on s.user_id = p.id
  ),
  -- 이상 수치 걸러내기: 저장은 게임 화면이 쓰므로 조작할 수 있다. 잡은 수로는 도달할 수 없는 레벨,
  -- 320종을 넘는 도감(초보~예리 30종씩 + 우주·유령·토이·요리 50종씩 = 320종), 잡은 수보다 많은 도감·콤보는 랭킹에서 뺀다(본인 화면에는 그대로 보임, 마스터는 제외 안 함).
  -- 레벨 lv 까지 필요한 누적 경험치 = 레벨 1칸 경험치(app.js LV_EXP 와 같은 표)를 1 ~ lv-1 까지 더한 값, 한 마리당 넉넉히 3000 까지 인정
  r2 as (
    select r.* from r
    where r.is_admin
      or r.id = auth.uid()
      or (
        r.lv between 1 and 500
        and r.dex <= 320
        and r.dex <= r.catches
        and r.best_combo <= r.catches
        and (
          select coalesce(sum(
            case when l < 5 then 1660 when l < 10 then 4940 when l < 15 then 11410 when l < 20 then 20020
                 when l < 25 then 65640 when l < 30 then 114520 when l < 35 then 189590
                 else 189590 * power(1.05::float8, l - 34) end), 0)
          from generate_series(1, least(r.lv, 500) - 1) as l
        ) <= r.catches * 3000.0 + 5000
      )
  ),
  -- AI 계정(AUTO_IDS 3명) 콤보: 실제 값을 쓰되 3위보다 위로는 못 올라간다.
  --   상한 = 사람(AI 제외) 중 2위 콤보 - 1 (사람이 2명 미만이면 10)
  --   실제 콤보 높은 AI부터 상한 -0 / -2 / -4, 그리고 AI끼리는 앞 AI보다 최소 1 낮게(같은 숫자 금지)
  ai as (
    select r2.id, r2.best_combo as a,
      (row_number() over (order by r2.best_combo desc, r2.id) - 1)::int as k
    from r2
    where r2.id in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid)
  ),
  ai_cap as (
    select coalesce((
      select x.best_combo - 1 from r2 x
      where x.id not in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid)
        and x.best_combo > 0
      order by x.best_combo desc
      offset 1 limit 1
    ), 10) as cap
  ),
  aiv as (
    select a1.id, greatest(0, min(least(a2.a, c.cap - 2 * a2.k) - (a1.k - a2.k)))::int as v
    from ai a1
    join ai a2 on a2.k <= a1.k
    cross join ai_cap c
    group by a1.id
  ),
  r3 as (
    select
      r2.id,
      r2.nickname,
      r2."char",
      r2.is_admin,
      r2.title,
      r2.lv,
      r2.exp,
      r2.catches,
      case when r2.id in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid) then
        greatest(0, coalesce((select percentile_disc(0.5) within group (order by x.boss_score) from r2 x where x.id not in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid) and x.boss_score > 0), 0) - case when r2.id = '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid then 1 else 0 end)
      else r2.boss_score end as boss_score,
      coalesce(aiv.v, r2.best_combo) as best_combo,
      r2.dex,
      r2.boss_at,
      r2.look
    from r2
    left join aiv on aiv.id = r2.id
  ),
  ranked as (
    select r.*,
      row_number() over (
        order by
          case sort_by
            when 'boss_score' then boss_score
            when 'catches' then catches
            when 'combo' then best_combo
            when 'dex' then dex
            else lv
          end desc,
          case when sort_by = 'boss_score' then boss_at end asc,
          case when sort_by = 'lv' then exp else lv end desc,
          nickname
      ) as rank
    from r3 r
  )
  select id, rank, nickname, "char", title, lv, catches, boss_score, best_combo, dex, is_admin, id = auth.uid(), look
  from ranked
  where rank <= 50 or id = auth.uid()
  order by rank;
$$;

revoke all on function public.get_ranking(text) from public, anon;
grant execute on function public.get_ranking(text) to authenticated;
