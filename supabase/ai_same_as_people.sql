-- 랭킹·명예의 전당·수족관 추천에서 AI 계정도 사람과 똑같이 (2026-12-28, 콤보 포함). 서버 함수에서 AI 전용 규칙만 걷어 낸다.
-- 앞의 AI SQL을 실행했든 안 했든 이것 하나만 실행하면 된다. 여러 번 실행해도 안전.
do $fix$
declare
  f text; g text; fn text; a int; b int;
begin
  foreach fn in array array['get_ranking', 'get_hall_of_fame', 'get_aquarium_visits'] loop
    select pg_get_functiondef(p.oid) into strict f
    from pg_proc p
    where p.pronamespace = 'public'::regnamespace and p.proname = fn;

    if fn = 'get_aquarium_visits' then
      continue when position('<> all (ai)' in f) = 0;
      g := regexp_replace(f, '\s+and p\.id <> all \(ai\)', '');
    elsif fn = 'get_hall_of_fame' then
      continue when position('g.id not in' in f) = 0;
      g := regexp_replace(f, '\s+and \(kind_in <> ''combo'' or g\.id not in \([^)]*\)\)', '');
      g := regexp_replace(g, '\s+and g\.id not in \([^)]*\)', '');
    else
      continue when position('ai_bk' in f) = 0;
      a := position('  ai as (' in f);
      b := position('  r3 as (' in f);
      if a = 0 or b < a then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (1)'; end if;
      g := left(f, a - 1) || substr(f, b);
      a := position('case when ai_bk.k is not null then' in g);
      b := position('else r2.best_combo end as best_combo' in g);
      if a = 0 or b < a then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (2)'; end if;
      g := left(g, a - 1) || 'r2.best_combo' || substr(g, b + length('else r2.best_combo end as best_combo'));
      g := regexp_replace(g, '\s+left join aiv on aiv\.id = r2\.id\s+left join ai_bk on ai_bk\.id = r2\.id\s+cross join hs\s+cross join hc', '');
      if position('ai_bk' in g) > 0 then raise exception '랭킹에서 고칠 자리를 못 찾았어요 (3)'; end if;
    end if;
    if g = f then raise exception '% 에서 고칠 자리를 못 찾았어요', fn; end if;
    execute g;
  end loop;
end
$fix$;

select p.proname as "고친 곳",
  position('<> all (ai)' in p.prosrc) = 0
  and position('ai_bk' in p.prosrc) = 0
  and position('g.id not in' in p.prosrc) = 0 as "됨"
from pg_proc p
where p.pronamespace = 'public'::regnamespace
  and p.proname in ('get_ranking', 'get_hall_of_fame', 'get_aquarium_visits');
