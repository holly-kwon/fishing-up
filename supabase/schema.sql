-- 피싱업체2 (fishing-up) — Supabase 데이터베이스 설정
-- Supabase 대시보드 > SQL Editor > New query 에 전체를 붙여넣고 Run.
-- 여러 번 실행해도 안전하다.

-- 1) 프로필: 계정당 캐릭터 하나 + 닉네임 + 관리자 여부
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null check (char_length(nickname) between 2 and 10),
  char text not null check (char in ('jaeyong', 'hayoung', 'yeri')),
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);
-- 닉네임 중복 불가 (대소문자 구분 없이)
create unique index if not exists profiles_nickname_key on public.profiles (lower(nickname));

-- 2) 저장 데이터: 계정당 게임 저장 한 묶음
create table if not exists public.saves (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- 3) 보안 규칙 (RLS): 내 데이터만 쓰고, 닉네임은 랭킹용으로 모두 읽기 가능
alter table public.profiles enable row level security;
alter table public.saves enable row level security;

drop policy if exists "profiles read" on public.profiles;
create policy "profiles read" on public.profiles
  for select to authenticated using (true);
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles
  for insert to authenticated with check (id = auth.uid());
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
  for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "saves own" on public.saves;
create policy "saves own" on public.saves
  for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- 유저가 스스로 관리자(is_admin)가 될 수 없게: 쓸 수 있는 칸을 제한
revoke insert, update on public.profiles from authenticated, anon;
grant usage on schema public to authenticated;
grant select on public.profiles to authenticated;
grant insert (id, nickname, char) on public.profiles to authenticated;
grant update (nickname, char) on public.profiles to authenticated;
revoke all on public.saves from anon;
grant select, insert, update on public.saves to authenticated;

-- 4) 마스터 계정 지정 — 게임에서 내 계정으로 가입한 뒤, 닉네임을 바꿔서 이 줄만 따로 실행:
-- update public.profiles set is_admin = true where nickname = '내닉네임';
