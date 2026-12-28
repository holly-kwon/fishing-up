-- 피싱업체 — 랭킹 명예의 전당 (2026-12-23)
-- Supabase SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다. ranking.sql 을 먼저 실행해 둘 것.
--
-- 랭킹 탭(주간 보스·주간 콤보·주간 대어)마다 지금까지 가장 높았던 기록 한 명을 남겨 탭 맨 위에 고정해 보여 준다.
-- 기록은 누가 랭킹 탭을 열 때마다 갱신한다: 그 탭의 지금 1위가 역대 기록보다 높으면 바로 바뀐다.
-- 조작 방지:
--   - get_ranking 은 부른 사람 본인의 줄은 이상 수치 검사를 건너뛰므로, 본인 줄(is_me)은 기록하지 않는다.
--     본인 기록은 다른 사람이 그 탭을 열 때 들어간다.
--     단, 마스터(is_admin)는 믿을 수 있는 계정이라 본인이 열어도 기록한다 (2026-12-23).
--   - AI 계정(app.js AUTO_IDS)도 사람과 똑같이 오른다 (2026-12-28). 주간 콤보만 랭킹에서 조정한 값이라 뺀다.
-- 표 hall_of_fame 은 이 함수만 읽고 쓴다(RLS 켜고 정책 없음).

create table if not exists public.hall_of_fame (
  kind text primary key,          -- boss_score | combo | big
  user_id uuid,
  nickname text,                  -- 기록할 때 닉네임 (계정이 지워졌을 때 보여 줄 값)
  "char" text,
  value numeric not null default 0,
  wk int,                         -- 기록한 주차 (app.js currentRankWeek 와 같은 계산). 대어는 이 주차로 물고기 이름을 찾음
  at timestamptz not null default now()
);
alter table public.hall_of_fame enable row level security;
revoke all on public.hall_of_fame from public, anon, authenticated;

drop function if exists public.get_hall_of_fame(text);

create or replace function public.get_hall_of_fame(kind_in text)
returns table (
  id uuid,
  nickname text,
  "char" text,
  title text,
  lv int,
  catches int,
  dex int,
  value numeric,
  wk int,
  at timestamptz,
  is_me boolean,
  look jsonb
)
language plpgsql
volatile
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  c record;
  v numeric;
begin
  if kind_in not in ('boss_score', 'combo', 'big') then
    return;
  end if;

  -- 지금 그 탭 1위 (콤보만 AI 제외, 본인 줄은 마스터일 때만)
  select g.* into c
  from public.get_ranking(kind_in) g
  where (not g.is_me or coalesce(g.is_admin, false))
    and (kind_in <> 'combo' or g.id not in ('118e3cdd-9fda-4b45-8b70-708503b3564c'::uuid, '1c08629b-b8ab-44ff-8264-75f8840fe2dd'::uuid, 'e86440a3-ee59-4106-9983-3c3dd08f9c87'::uuid, 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c'::uuid, '0d7ff288-9a86-4907-9b04-e86db43a8bf2'::uuid, '61082f36-65ec-457b-bfca-fac54e3844e8'::uuid, 'f9d9bc25-c719-4316-8a86-52ef5135126f'::uuid))
  order by g.rank
  limit 1;

  if found then
    v := case kind_in when 'boss_score' then c.boss_score when 'combo' then c.best_combo else c.big_cm end;
    if coalesce(v, 0) > 0 then
      insert into public.hall_of_fame as h (kind, user_id, nickname, "char", value, wk, at)
      values (kind_in, c.id, c.nickname, c."char", v, floor((extract(epoch from now()) + 259200) / 604800)::int, now())
      on conflict (kind) do update
        set user_id = excluded.user_id, nickname = excluded.nickname, "char" = excluded."char",
            value = excluded.value, wk = excluded.wk, at = excluded.at
        where excluded.value > h.value;
    end if;
  end if;

  -- 보여 줄 값: 닉네임·캐릭터·칭호·모습은 지금 프로필·저장 기준 (계정이 지워졌으면 기록할 때 닉네임)
  return query
  select
    h.user_id,
    coalesce(p.nickname, h.nickname),
    coalesce(p."char", h."char"),
    left(nullif(s.data->>'titleOverride', ''), 14),
    coalesce((s.data->>'lv')::int, 1),
    coalesce((
      select sum((e.value->>'catches')::int)
      from jsonb_each(case when jsonb_typeof(s.data->'perChar') = 'object' then s.data->'perChar' else '{}'::jsonb end) e
    ), 0)::int,
    coalesce(case when jsonb_typeof(s.data->'rankDex') = 'number' then (s.data->>'rankDex')::int end,
             case when jsonb_typeof(s.data->'dex') = 'array' then jsonb_array_length(s.data->'dex') end, 0),
    h.value,
    h.wk,
    h.at,
    h.user_id = auth.uid(),
    case when s.data is null then '{}'::jsonb else jsonb_build_object(
      'equip', s.data->'equip'->p."char",
      'coordi', s.data->'coordiEquip'->p."char",
      'suit', s.data->'suitEquip'->p."char",
      'pet', s.data->>'activePet',
      'zone', s.data->'zone',
      'fx', s.data->'fxEquip'->p."char", 'frame', s.data->>'frame',
      'aquarium', coalesce(s.data->'aquarium', '[]'::jsonb),
      'house', coalesce((s.data->>'house')::int, 1),
      'bestCombo', case when jsonb_typeof(s.data->'bestCombo') = 'number' then least((s.data->>'bestCombo')::int, 9999) else 0 end
    ) end
  from public.hall_of_fame h
  left join public.profiles p on p.id = h.user_id
  left join public.saves s on s.user_id = h.user_id
  where h.kind = kind_in;
end;
$$;

revoke all on function public.get_hall_of_fame(text) from public, anon;
grant execute on function public.get_hall_of_fame(text) to authenticated;
