-- Spartan Trainer schema + row level security
-- Run this once in Supabase SQL Editor (or via `supabase db push`).

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null default '',
  age integer not null default 30,
  sex text not null default 'male' check (sex in ('male', 'female')),
  height_in numeric not null default 68,
  weight_lb numeric not null default 180,
  goal text not null default 'maintain' check (goal in ('lose', 'maintain', 'gain')),
  level integer not null default 1 check (level between 1 and 5),
  race_date date not null default '2028-03-15',
  equipment jsonb not null default '{}'::jsonb,
  start_date date not null default current_date,
  exam_done boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "profiles_delete_own" on public.profiles
  for delete using (auth.uid() = id);

-- ---------------------------------------------------------------------------
-- strength_map (one row per user)
-- ---------------------------------------------------------------------------
create table if not exists public.strength_map (
  user_id uuid primary key references auth.users (id) on delete cascade,
  endurance numeric not null default 20 check (endurance between 0 and 100),
  speed numeric not null default 20 check (speed between 0 and 100),
  strength numeric not null default 20 check (strength between 0 and 100),
  grip numeric not null default 15 check (grip between 0 and 100),
  power numeric not null default 20 check (power between 0 and 100),
  carry numeric not null default 20 check (carry between 0 and 100),
  updated_at timestamptz not null default now()
);

alter table public.strength_map enable row level security;

create policy "strength_map_select_own" on public.strength_map
  for select using (auth.uid() = user_id);
create policy "strength_map_insert_own" on public.strength_map
  for insert with check (auth.uid() = user_id);
create policy "strength_map_update_own" on public.strength_map
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "strength_map_delete_own" on public.strength_map
  for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- workout_logs
-- ---------------------------------------------------------------------------
create table if not exists public.workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  date timestamptz not null default now(),
  workout_name text not null,
  level integer not null check (level between 1 and 5)
);

alter table public.workout_logs enable row level security;

create index if not exists workout_logs_user_date_idx on public.workout_logs (user_id, date desc);

create policy "workout_logs_select_own" on public.workout_logs
  for select using (auth.uid() = user_id);
create policy "workout_logs_insert_own" on public.workout_logs
  for insert with check (auth.uid() = user_id);
create policy "workout_logs_update_own" on public.workout_logs
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "workout_logs_delete_own" on public.workout_logs
  for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- runs
-- ---------------------------------------------------------------------------
create table if not exists public.runs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  date timestamptz not null default now(),
  seconds integer not null check (seconds >= 0),
  miles numeric not null check (miles >= 0)
);

alter table public.runs enable row level security;

create index if not exists runs_user_date_idx on public.runs (user_id, date desc);

create policy "runs_select_own" on public.runs
  for select using (auth.uid() = user_id);
create policy "runs_insert_own" on public.runs
  for insert with check (auth.uid() = user_id);
create policy "runs_update_own" on public.runs
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "runs_delete_own" on public.runs
  for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- foods
-- ---------------------------------------------------------------------------
create table if not exists public.foods (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null default current_date,
  meal text not null check (meal in ('breakfast', 'lunch', 'dinner', 'snack')),
  name text not null,
  calories integer not null check (calories >= 0),
  protein numeric not null default 0 check (protein >= 0)
);

alter table public.foods enable row level security;

create index if not exists foods_user_date_idx on public.foods (user_id, date desc);

create policy "foods_select_own" on public.foods
  for select using (auth.uid() = user_id);
create policy "foods_insert_own" on public.foods
  for insert with check (auth.uid() = user_id);
create policy "foods_update_own" on public.foods
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "foods_delete_own" on public.foods
  for delete using (auth.uid() = user_id);

-- ---------------------------------------------------------------------------
-- exam_results
-- ---------------------------------------------------------------------------
create table if not exists public.exam_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  date timestamptz not null default now(),
  results jsonb not null default '[]'::jsonb,
  placed_level integer not null check (placed_level between 1 and 5)
);

alter table public.exam_results enable row level security;

create index if not exists exam_results_user_date_idx on public.exam_results (user_id, date desc);

create policy "exam_results_select_own" on public.exam_results
  for select using (auth.uid() = user_id);
create policy "exam_results_insert_own" on public.exam_results
  for insert with check (auth.uid() = user_id);
create policy "exam_results_update_own" on public.exam_results
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "exam_results_delete_own" on public.exam_results
  for delete using (auth.uid() = user_id);
