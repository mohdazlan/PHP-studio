-- PHP Learning Studio — Supabase schema for anonymous research logging & hint rate limiting
-- Supabase project account: mhdazlan.abaziz.dev@gmail.com
-- Run this in the Supabase SQL Editor before deploying /api/hint and /api/log.

create extension if not exists pgcrypto;

-- 1. Anonymous exercise attempt logs (consent-gated in client and /api/log)
create table if not exists public.attempt_logs (
  id uuid primary key default gen_random_uuid(),
  anonymous_id text not null check (anonymous_id ~ '^[a-zA-Z0-9_-]{4,128}$'),
  exercise_id text not null check (char_length(exercise_id) between 1 and 120),
  attempt_number integer not null check (attempt_number >= 1),
  correct boolean not null,
  hint_level_used integer not null default 0 check (hint_level_used between 0 and 3),
  help_before_first_attempt boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_attempt_logs_anon_time
  on public.attempt_logs (anonymous_id, created_at desc);

create index if not exists idx_attempt_logs_exercise_time
  on public.attempt_logs (exercise_id, created_at desc);

alter table public.attempt_logs enable row level security;
grant insert on table public.attempt_logs to service_role;

-- 2. Hourly rate-limit state for POST /api/hint (10 requests / anonymous_id / hour)
create table if not exists public.hint_rate_limits (
  anonymous_id text primary key check (anonymous_id ~ '^[a-zA-Z0-9_-]{4,128}$'),
  window_start timestamptz not null default now(),
  request_count integer not null default 0 check (request_count >= 0)
);

alter table public.hint_rate_limits enable row level security;
grant select, insert, update on table public.hint_rate_limits to service_role;

-- 3. Pseudonymous participant accounts (participant code + hashed PIN, zero PII)
create table if not exists public.participants (
  participant_code text primary key check (participant_code ~ '^[A-Za-z0-9_-]{4,32}$'),
  pin_hash text not null,
  consent boolean not null default false,
  progress jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.participants enable row level security;
grant select, insert, update on table public.participants to service_role;

-- 4. Non-PII AI guardrail telemetry (no student text, no participant ID)
create table if not exists public.hint_telemetry (
  id uuid primary key default gen_random_uuid(),
  exercise_id text not null check (char_length(exercise_id) between 1 and 120),
  hint_level integer not null check (hint_level between 1 and 3),
  retried boolean not null default false,
  fallback_used boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_hint_telemetry_time
  on public.hint_telemetry (created_at desc);

alter table public.hint_telemetry enable row level security;
grant insert on table public.hint_telemetry to service_role;

-- Ensure existing deployments accept 4-character participant codes as anonymous_id
alter table public.attempt_logs drop constraint if exists attempt_logs_anonymous_id_check;
alter table public.attempt_logs
  add constraint attempt_logs_anonymous_id_check
  check (anonymous_id ~ '^[a-zA-Z0-9_-]{4,128}$');

alter table public.hint_rate_limits drop constraint if exists hint_rate_limits_anonymous_id_check;
alter table public.hint_rate_limits
  add constraint hint_rate_limits_anonymous_id_check
  check (anonymous_id ~ '^[a-zA-Z0-9_-]{4,128}$');

-- Atomic fixed-window rate-limit check & increment
create or replace function public.consume_hint_rate_limit(
  p_anonymous_id text,
  p_limit integer default 10,
  p_window_seconds integer default 3600
)
returns table (
  allowed boolean,
  remaining integer,
  reset_at timestamptz
)
language plpgsql
security definer
as $$
declare
  v_now timestamptz := now();
  v_window interval := make_interval(secs => p_window_seconds);
  v_row public.hint_rate_limits%rowtype;
begin
  insert into public.hint_rate_limits (anonymous_id, window_start, request_count)
  values (p_anonymous_id, v_now, 1)
  on conflict (anonymous_id) do update
    set
      window_start = case
        when public.hint_rate_limits.window_start + v_window <= v_now then v_now
        else public.hint_rate_limits.window_start
      end,
      request_count = case
        when public.hint_rate_limits.window_start + v_window <= v_now then 1
        else least(public.hint_rate_limits.request_count + 1, p_limit + 1)
      end
  returning * into v_row;

  return query
  select
    (v_row.request_count <= p_limit) as allowed,
    greatest(0, p_limit - v_row.request_count) as remaining,
    v_row.window_start + v_window as reset_at;
end;
$$;
