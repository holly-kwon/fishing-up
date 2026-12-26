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
  big_cm numeric,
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
      -- 만렙(Lv.60) 뒤로는 피싱상자 바퀴(maxLaps) × 715202(Lv.59→60 필요량)를 더해 누적 경험치로 순위 (2026-12-21)
      (coalesce((s.data->>'exp')::bigint, 0)
        + case when jsonb_typeof(s.data->'maxLaps') = 'number' then least((s.data->>'maxLaps')::bigint, 100000) * 715202 else 0 end) as exp,
      coalesce((
        select sum((e.value->>'catches')::int)
        from jsonb_each(case when jsonb_typeof(s.data->'perChar') = 'object' then s.data->'perChar' else '{}'::jsonb end) e
      ), 0)::int as catches,
      -- 주간 점수·콤보는 이번 주(weeklyRankWeek)에 기록한 것만. 예전엔 weeklyMig1 이 없는(v2.22 뒤로 안 들어온) 사람의
      -- 역대 기록을 보여 줘서 이번 주에 안 들어온 사람이 순위에 올라왔음 (2026-12-21 고침)
      case when (s.data->>'weeklyRankWeek')::int = floor((extract(epoch from now()) + 259200) / 604800)::int
        then coalesce((s.data->>'weeklyBossScore')::int, 0) else 0 end as boss_score,
      -- 주간 보스 점수를 마지막으로 올린 시각(ms). 동점이면 먼저 달성한 사람이 앞 (값 없으면 맨 뒤)
      coalesce((s.data->>'weeklyBossAt')::bigint, 9000000000000000) as boss_at,
      case when (s.data->>'weeklyRankWeek')::int = floor((extract(epoch from now()) + 259200) / 604800)::int
        then coalesce((s.data->>'weeklyCombo')::int, 0) else 0 end as best_combo,
      -- 이번 주 낚시 수 (주간 미션 wq.c, wq.wk 가 이번 주일 때만): 낚시하는김대리 주간 보스 점수 계산용
      case when jsonb_typeof(s.data->'wq') = 'object'
            and (s.data->'wq'->>'wk')::int = floor((extract(epoch from now()) + 259200) / 604800)::int
        then coalesce((s.data->'wq'->>'c')::int, 0) else 0 end as week_catches,
      -- 주간 대어 대회 (2026-12-21): 이번 주 대상 물고기 최대 cm (weeklyBig.wk 가 이번 주일 때만), 같은 cm면 먼저 잡은 사람이 앞
      case when jsonb_typeof(s.data->'weeklyBig') = 'object'
            and (s.data->'weeklyBig'->>'wk')::int = floor((extract(epoch from now()) + 259200) / 604800)::int
        then least(coalesce((s.data->'weeklyBig'->>'cm')::numeric, 0), 200) else 0 end as big_cm,
      case when jsonb_typeof(s.data->'weeklyBig') = 'object'
        then coalesce((s.data->'weeklyBig'->>'at')::bigint, 9000000000000000) else 9000000000000000 end as big_at,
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
        'house', coalesce((s.data->>'house')::int, 1),
        -- 영구 최고 콤보: 랭킹 칭호(타점의 달인·피버 마스터) 검사용. best_combo 칸은 '이번 주' 콤보라 따로 보냄 (2026-12-21)
        'bestCombo', case when jsonb_typeof(s.data->'bestCombo') = 'number' then least((s.data->>'bestCombo')::int, 9999) else 0 end
      ) as look
    from profiles p
    left join saves s on s.user_id = p.id
  ),
  -- 이상 수치 걸러내기: 저장은 게임 화면이 쓰므로 조작할 수 있다. 잡은 수로는 도달할 수 없는 레벨,
  -- 520종을 넘는 도감(초보~예리 30종씩 + 우주·유령·토이·요리·보석·지옥·천국·시간 50종씩 = 520종), 잡은 수보다 많은 도감·콤보는 랭킹에서 뺀다(본인 화면에는 그대로 보임, 마스터는 제외 안 함).
  -- 레벨 lv 까지 필요한 누적 경험치 = 레벨 1칸 경험치(app.js LV_EXP 와 같은 표, 2026-12-21 레벨 곡선)를 1 ~ lv-1 까지 더한 값, 한 마리당 넉넉히 3000 까지 인정
  r2 as (
    select r.* from r
    where r.is_admin
      or r.id = auth.uid()
      or (
        r.lv between 1 and 60 /* 만렙 Lv.60 */
        and r.dex <= 520
        and r.dex <= r.catches
        and r.best_combo <= r.catches
        and (
          select coalesce(sum(
            case when l < 40 then (array[180,360,730,1090,2660,2930,3190,3460,3720,6290,6710,7550,8390,8810,12000,13200,14400,15600,16800,37910,42280,46650,51030,55400,62940,69930,76920,83920,90910,101080,113710,126350,138980,151620,145610,163190,180760,198330,215910])[l]
                 else 283030 * power(1.05::float8, l - 40) end), 0)
          from generate_series(1, least(r.lv, 500) - 1) as l
        ) <= r.catches * 3000.0 + 5000
      )
  ),
  -- AI 계정(AUTO_IDS 5명) 콤보: 실제 값을 쓰되 3위보다 위로는 못 올라간다.
  --   상한 = 사람(AI 제외) 중 2위 콤보 - 1 (사람이 2명 미만이면 10)
  --   실제 콤보 높은 AI부터 상한 -0 / -2 / -4, 그리고 AI끼리는 앞 AI보다 최소 1 낮게(같은 숫자 금지)
  ai as (
    select r2.id, r2.best_combo as a,
      (row_number() over (order by r2.best_combo desc, r2.id) - 1)::int as k
    from r2
    where r2.id in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid, 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c'::uuid, '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid)
  ),
  ai_cap as (
    select coalesce((
      select x.best_combo - 1 from r2 x
      where x.id not in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid, 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c'::uuid, '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid)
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
  -- 주간 보스 랭킹용: AI 순번(0~4, 낚시하는김대리는 항상 맨 뒤 4)과 사람 상위 3명 점수·요일(0=월 9시~ … 6=일 9시~)·12시간 칸
  ai_bk as (
    select r2.id, (row_number() over (order by (r2.id = '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid), r2.id) - 1)::int as k
    from r2
    where r2.id in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid, 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c'::uuid, '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid)
  ),
  hs as (
    select
      count(*)::int as n,
      coalesce(max(case when q.o = 1 then q.boss_score end), 0) as h1,
      coalesce(max(case when q.o = 2 then q.boss_score end), 0) as h2,
      coalesce(max(case when q.o = 3 then q.boss_score end), 0) as h3,
      floor(((extract(epoch from now()) + 259200)::bigint % 604800) / 86400)::int as day,
      floor(extract(epoch from now()) / 43200)::int as slot
    from (
      select x.boss_score, row_number() over (order by x.boss_score desc, x.boss_at) as o
      from r2 x
      where x.id not in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid, 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c'::uuid, '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid)
        and x.boss_score > 0
    ) q
  ),
  -- 주간 콤보 랭킹용: 사람 상위 3명 콤보 (규칙은 보스 점수와 같음)
  hc as (
    select
      count(*)::int as n,
      coalesce(max(case when q.o = 1 then q.best_combo end), 0) as h1,
      coalesce(max(case when q.o = 2 then q.best_combo end), 0) as h2,
      coalesce(max(case when q.o = 3 then q.best_combo end), 0) as h3
    from (
      select x.best_combo, row_number() over (order by x.best_combo desc, x.id) as o
      from r2 x
      where x.id not in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid, 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c'::uuid, '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid)
        and x.best_combo > 0
    ) q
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
      -- AI 5명(꼬봉·미피·로드·티니핑·낚시하는김대리) 주간 보스 점수 (2026-12-21 바꿈): 사람 점수와 상관없이 시간 따라 조금씩 오름
      --   월 9시(한국 시간) 0점 → 다음 월 9시 직전에 최대. 최대는 AI 순번(id 순)대로 50 / 42 / 34 / 26점 (50점을 넘지 않음)
      --   한 번 오른 점수는 주중에 내려가지 않음. 사람 1~3위 안에 들면 AI도 보상 받음
      --   이번 주(2973주)만: 꼬봉(AUTO_IDS 첫 번째 118e3cdd…)은 2026-12-21 저녁(1797855726) 30점에서 시작해 정산 직전(1798416000) 50점까지 오름
      --   낚시하는김대리(순번 4)만 시간이 아니라 이번 주 낚시 수에 비례: 20마리마다 1점, 최대 18점 (2026-12-23)
      case when r2.id = '118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid and floor((extract(epoch from now()) + 259200) / 604800)::int = 2973 then
        least(50, 30 + floor(20 * greatest(0, extract(epoch from now()) - 1797855726) / (1798416000 - 1797855726)))::int
      when r2.id = '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid then least(18, r2.week_catches / 20)
      when ai_bk.k is not null then
        floor((array[50, 42, 34, 26])[ai_bk.k + 1] * (((extract(epoch from now()) + 259200)::bigint % 604800) / 604800.0))::int
      else r2.boss_score end as boss_score,
      -- AI 5명 주간 콤보: 4명은 돌아가며 순위가 바뀌고, 낚시하는김대리(순번 4)는 늘 AI 중 맨 아래 (사람 3명 미만이면 예전 규칙 aiv — 사람 2위보다 아래)
      case when ai_bk.k is not null then
        case when hc.n < 3 then coalesce(aiv.v, r2.best_combo)
        when r2.id = '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid then least(r2.week_catches, greatest(0, hc.h3 - case when hs.day = 6 then 5 else 3 end)) /* 이번 주 낚시 수보다 클 수 없음 */
        when hs.day = 6 then greatest(0, hc.h3 - 1 - ai_bk.k)
        when hs.day <= 2 and ai_bk.k = ((hs.slot + 1) % 4) and (hs.slot + 2) % 4 = 0 then hc.h1 + 1
        else greatest(0, case (hs.slot + ai_bk.k + 2) % 4
          when 0 then hc.h2 + 1
          when 1 then hc.h3 + 1
          when 2 then hc.h3 - 1
          else hc.h3 - 2 end)
        end
      else r2.best_combo end as best_combo,
      r2.dex,
      -- 주간 대어: AI 5명도 사람과 똑같이 실제 기록으로 참여 (2026-12-21)
      r2.big_cm,
      r2.big_at,
      r2.boss_at,
      r2.look
    from r2
    left join aiv on aiv.id = r2.id
    left join ai_bk on ai_bk.id = r2.id
    cross join hs
    cross join hc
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
            when 'big' then big_cm
            else lv
          end desc,
          case when sort_by = 'boss_score' then boss_at when sort_by = 'big' then big_at end asc,
          case when sort_by = 'lv' then exp else lv end desc,
          nickname
      ) as rank
    from r3 r
  )
  select id, rank, nickname, "char", title, lv, catches, boss_score, best_combo, dex, big_cm, is_admin, id = auth.uid(), look
  from ranked
  where rank <= 50 or id = auth.uid()
  order by rank;
$$;

revoke all on function public.get_ranking(text) from public, anon;
grant execute on function public.get_ranking(text) to authenticated;
