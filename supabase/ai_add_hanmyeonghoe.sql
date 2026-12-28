-- AI 계정에 한명회·f9d9bc25 추가 + 명예의 전당(콤보 빼고)·수족관 추천은 AI도 사람과 똑같이 (2026-12-28).
-- 앞의 SQL을 실행했든 안 했든 이것 하나만 실행하면 된다. 여러 번 실행해도 안전.
do $fix$
declare
  k text := '0d7ff288-9a86-4907-9b04-e86db43a8bf2';
  h text := '61082f36-65ec-457b-bfca-fac54e3844e8';
  n text := 'f9d9bc25-c719-4316-8a86-52ef5135126f';
  f text; g text; g0 text;
begin
  -- 1) 랭킹: 주간 콤보 조정 명단
  select pg_get_functiondef(p.oid) into strict f from pg_proc p
  where p.pronamespace = 'public'::regnamespace and p.proname = 'get_ranking';
  g := f;
  if position(h in g) = 0 then
    g := replace(g, ', ''' || k || '''::uuid)', ', ''' || k || '''::uuid, ''' || h || '''::uuid)');
    g0 := g;
    g := replace(g, 'order by (r2.id = ''' || k || '''::uuid), r2.id',
      'order by (r2.id in (''' || k || '''::uuid, ''' || h || '''::uuid)), r2.id');
    if g = g0 then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (1)'; end if;
    g0 := g;
    g := replace(g, 'when r2.id = ''' || k || '''::uuid then least(',
      'when r2.id = ''' || h || '''::uuid then least(r2.week_catches, greatest(0, hc.h3 - case when hs.day = 6 then 6 else 4 end)) when r2.id = ''' || k || '''::uuid then least(');
    if g = g0 then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (2)'; end if;
  end if;
  if position(n in g) = 0 then
    g0 := g;
    g := replace(g, ', ''' || h || '''::uuid)', ', ''' || h || '''::uuid, ''' || n || '''::uuid)');
    if g = g0 then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (3)'; end if;
    g0 := g;
    g := replace(g, 'when r2.id = ''' || h || '''::uuid then least(',
      'when r2.id = ''' || n || '''::uuid then least(r2.week_catches, greatest(0, hc.h3 - case when hs.day = 6 then 7 else 5 end)) when r2.id = ''' || h || '''::uuid then least(');
    if g = g0 then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (4)'; end if;
  end if;
  if g <> f then execute g; end if;

  -- 2) 명예의 전당: 콤보만 AI 빼기
  select pg_get_functiondef(p.oid) into strict f from pg_proc p
  where p.pronamespace = 'public'::regnamespace and p.proname = 'get_hall_of_fame';
  if position(n in f) = 0 then
    g := regexp_replace(f, 'and \(kind_in <> ''combo'' or g\.id not in \([^)]*\)\)', 'and g.id not in ()');
    g0 := g;
    g := regexp_replace(g, 'and g\.id not in \([^)]*\)',
      'and (kind_in <> ''combo'' or g.id not in (''118e3cdd-9fda-4b45-8b70-708503b3564c''::uuid, ''1c08629b-b8ab-44ff-8264-75f8840fe2dd''::uuid, ''e86440a3-ee59-4106-9983-3c3dd08f9c87''::uuid, ''b9db4655-4240-4093-a4c9-ff7e50f4dd0c''::uuid, ''' || k || '''::uuid, ''' || h || '''::uuid, ''' || n || '''::uuid))');
    if g = g0 then raise exception '명예의 전당에서 고칠 자리를 못 찾았어요'; end if;
    execute g;
  end if;

  -- 3) 수족관 추천: AI도 사람과 똑같이
  select pg_get_functiondef(p.oid) into strict f from pg_proc p
  where p.pronamespace = 'public'::regnamespace and p.proname = 'get_aquarium_visits';
  if position('<> all (ai)' in f) > 0 then
    g := regexp_replace(f, '\s+and p\.id <> all \(ai\)', '');
    if g = f then raise exception '수족관 추천에서 고칠 자리를 못 찾았어요'; end if;
    execute g;
  end if;
end
$fix$;

select p.proname as "고친 곳",
  case p.proname
    when 'get_ranking' then position('f9d9bc25-c719-4316-8a86-52ef5135126f' in p.prosrc) > 0
    when 'get_hall_of_fame' then position('kind_in <> ''combo''' in p.prosrc) > 0 and position('f9d9bc25-c719-4316-8a86-52ef5135126f' in p.prosrc) > 0
    else position('<> all (ai)' in p.prosrc) = 0
  end as "됨"
from pg_proc p
where p.pronamespace = 'public'::regnamespace
  and p.proname in ('get_ranking', 'get_hall_of_fame', 'get_aquarium_visits');
