-- AI 계정에 한명회 추가 + 명예의 전당(콤보 빼고)·수족관 추천은 AI도 사람과 똑같이 (2026-12-28). 여러 번 실행해도 안전.
do $fix$
declare
  h text := '61082f36-65ec-457b-bfca-fac54e3844e8';
  k text := '0d7ff288-9a86-4907-9b04-e86db43a8bf2';
  b text := 'b9db4655-4240-4093-a4c9-ff7e50f4dd0c';
  f text; g text; fn text;
begin
  foreach fn in array array['get_ranking', 'get_hall_of_fame', 'get_aquarium_visits'] loop
    select pg_get_functiondef(p.oid) into strict f
    from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname = fn;

    if fn = 'get_aquarium_visits' then
      continue when position('<> all (ai)' in f) = 0;
      g := regexp_replace(f, '\s+and p\.id <> all \(ai\)', '');
    elsif fn = 'get_hall_of_fame' then
      continue when position('kind_in <> ''combo''' in f) > 0;
      g := regexp_replace(f, 'and g\.id not in \([^)]*' || k || '[^)]*\)',
        'and (kind_in <> ''combo'' or g.id not in (''118e3cdd-9fda-4b45-8b70-708503b3564c''::uuid, ''1c08629b-b8ab-44ff-8264-75f8840fe2dd''::uuid, ''e86440a3-ee59-4106-9983-3c3dd08f9c87''::uuid, ''' || b || '''::uuid, ''' || k || '''::uuid, ''' || h || '''::uuid))');
    else
      continue when position(h in f) > 0;
      g := replace(f,
        '''' || b || '''::uuid, ''' || k || '''::uuid)',
        '''' || b || '''::uuid, ''' || k || '''::uuid, ''' || h || '''::uuid)');
    end if;
    if g = f then raise exception '% 에서 고칠 자리를 못 찾았어요', fn; end if;

    if fn = 'get_ranking' then
      f := g;
      g := replace(g,
        'order by (r2.id = ''' || k || '''::uuid), r2.id',
        'order by (r2.id in (''' || k || '''::uuid, ''' || h || '''::uuid)), r2.id');
      if g = f then raise exception '주간 콤보 순번 자리를 못 찾았어요'; end if;
      f := g;
      g := replace(g,
        'when r2.id = ''' || k || '''::uuid then least(',
        'when r2.id = ''' || h || '''::uuid then least(r2.week_catches, greatest(0, hc.h3 - case when hs.day = 6 then 6 else 4 end)) when r2.id = ''' || k || '''::uuid then least(');
      if g = f then raise exception '주간 콤보 계산 자리를 못 찾았어요'; end if;
    end if;
    execute g;
  end loop;
end
$fix$;

select p.proname as "고친 곳",
  case p.proname
    when 'get_ranking' then position('61082f36' in p.prosrc) > 0
    when 'get_hall_of_fame' then position('kind_in <> ''combo''' in p.prosrc) > 0
    else position('<> all (ai)' in p.prosrc) = 0
  end as "됨"
from pg_proc p
where p.pronamespace = 'public'::regnamespace
  and p.proname in ('get_ranking', 'get_hall_of_fame', 'get_aquarium_visits');
