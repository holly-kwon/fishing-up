-- 피싱업체 — 온라인 랭킹
-- Supabase SQL Editor > New query 에 전체를 붙여넣고 Run. 여러 번 실행해도 안전하다.
-- char 는 SQL 예약어라 "char" 로 따옴표를 붙인다.
-- 다른 사람의 저장 데이터는 직접 읽을 수 없고, 이 함수가 랭킹에 필요한 숫자만 꺼내 준다.

create or replace function public.get_ranking(sort_by text default 'lv')
returns table (
  rank bigint,
  nickname text,
  "char" text,
  lv int,
  catches int,
  best_combo int,
  dex int,
  is_admin boolean,
  is_me boolean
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
      coalesce((s.data->>'lv')::int, 1) as lv,
      coalesce((s.data->>'exp')::int, 0) as exp,
      coalesce((
        select sum((e.value->>'catches')::int)
        from jsonb_each(case when jsonb_typeof(s.data->'perChar') = 'object' then s.data->'perChar' else '{}'::jsonb end) e
      ), 0)::int as catches,
      coalesce((s.data->>'bestCombo')::int, 0) as best_combo,
      coalesce(case when jsonb_typeof(s.data->'dex') = 'array' then jsonb_array_length(s.data->'dex') end, 0) as dex
    from profiles p
    left join saves s on s.user_id = p.id
  ),
  ranked as (
    select r.*,
      row_number() over (
        order by
          case sort_by
            when 'catches' then catches
            when 'combo' then best_combo
            when 'dex' then dex
            else lv
          end desc,
          case when sort_by = 'lv' then exp else lv end desc,
          nickname
      ) as rank
    from r
  )
  select rank, nickname, "char", lv, catches, best_combo, dex, is_admin, id = auth.uid()
  from ranked
  where rank <= 50 or id = auth.uid()
  order by rank;
$$;

revoke all on function public.get_ranking(text) from public, anon;
grant execute on function public.get_ranking(text) to authenticated;
