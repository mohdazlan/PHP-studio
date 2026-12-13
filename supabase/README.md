# Supabase Setup — PHP Learning Studio

- **Supabase Project Account:** `mhdazlan.abaziz.dev@gmail.com`

## Setup

1. Sign in to Supabase under `mhdazlan.abaziz.dev@gmail.com` and open the project's **SQL Editor**.
2. Run [`schema.sql`](./schema.sql) to create:
   - `public.attempt_logs` — stores consent-gated anonymous exercise attempt logs (`anonymous_id`, `exercise_id`, `attempt_number`, `correct`, `hint_level_used`, `help_before_first_attempt`, `created_at`).
   - `public.hint_rate_limits` and `public.consume_hint_rate_limit` — enforces the 10 requests/hour limit per `anonymous_id` for `POST /api/hint`.
   - `public.participants` — stores pseudonymous participant code accounts (`participant_code`, `pin_hash`, `consent`, `progress`) for cross-device sync without PII.
   - `public.hint_telemetry` — stores non-PII AI guardrail evaluation counts (`exercise_id`, `hint_level`, `retried`, `fallback_used`) for research reporting.
3. Copy the project **URL** and **Service Role Key** into Vercel Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Security & Privacy Notes

- Row Level Security (RLS) is enabled on all tables with **no public (`anon` / `authenticated`) policies**; only Vercel serverless endpoints (`api/hint.js`, `api/log.js`, `api/auth.js`) access them using `SUPABASE_SERVICE_ROLE_KEY`.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in client (`src/`) code.
- Names, student IDs, emails, and other PII are never collected or logged.
