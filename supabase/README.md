# Supabase Setup — PHP Learning Studio

- **Supabase Project Account:** `mhdazlan.abaziz.dev@gmail.com`

## Setup

1. Sign in to Supabase under `mhdazlan.abaziz.dev@gmail.com` and open the project's **SQL Editor**.
2. Run [`schema.sql`](./schema.sql) to create:
   - `public.attempt_logs` — stores consent-gated anonymous exercise attempt logs (`anonymous_id`, `exercise_id`, `attempt_number`, `correct`, `hint_level_used`, `help_before_first_attempt`, `created_at`).
   - `public.hint_rate_limits` and `public.consume_hint_rate_limit` — enforces the 10 requests/hour limit per `anonymous_id` for `POST /api/hint`.
3. Copy the project **URL** and **Service Role Key** into Vercel Environment Variables:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`

## Security & Privacy Notes

- Row Level Security (RLS) is enabled on both tables with **no public (`anon` / `authenticated`) policies**; only Vercel serverless endpoints (`api/hint.js`, `api/log.js`) access them using `SUPABASE_SERVICE_ROLE_KEY`.
- Never expose `SUPABASE_SERVICE_ROLE_KEY` in client (`src/`) code.
- Names, student IDs, emails, and other PII are never collected or logged.
