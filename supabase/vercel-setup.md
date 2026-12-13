# PHP Learning Studio production setup

1. Open the [Supabase project](https://supabase.com/dashboard/project/boenpytvxidvvbqddkja). Its standard project URL is `https://boenpytvxidvvbqddkja.supabase.co`.
2. Open [Vercel environment variables](https://vercel.com/mohdazlans-projects/php-studio/settings/environment-variables) and select Production. Set `SUPABASE_URL` to the project URL.
3. For the current server helper, copy the **service_role** key from [Legacy API Keys](https://supabase.com/dashboard/project/boenpytvxidvvbqddkja/settings/api-keys/legacy). Paste it directly into the sensitive variable `SUPABASE_SERVICE_ROLE_KEY`. Keep the credential out of screenshots and notes.
4. Save and redeploy Production. Run `npm test` and `npm run test:live -- https://php-studio.vercel.app` from the repository root. A successful run returns a generated hint, rejects logging without consent (403), and inserts a synthetic consented attempt (201).
5. If logging returns 502, check the project's Data API logs and compare its table and grants with [schema.sql](schema.sql). The application returns the same message for several upstream failures.

On 13 December 2026, all 12 local tests passed. The public production URL returned a generated hint and enforced consent, but the consented insert returned 502. The deployment-specific URL required Vercel authentication.

The server helper sends the same key as both apikey and a bearer token. For migration to an sb_secret_ key, update the helper to send that key in the apikey header and omit the bearer token for that key type. [Supabase API key documentation](https://supabase.com/docs/guides/api/api-keys)

## Production logging verification on 13 December 2026

1. In the Supabase SQL Editor for production project `boenpytvxidvvbqddkja`, open a fresh query and run section 1 of [schema.sql](schema.sql). It creates `public.attempt_logs` and its two indexes and enables row-level security. Supabase reported success.
2. From the repository root, run `npm run test:live -- https://php-studio.vercel.app`. The generated hint returned 200 with fallback=false. Logging without consent returned the expected 403. The consented insert returned 502 instead of 201.
3. Check the effective privilege in the same project's SQL Editor with `select has_table_privilege('service_role', 'public.attempt_logs', 'INSERT');`. The role lacked INSERT after section 1 succeeded.
4. Ran `GRANT INSERT ON TABLE public.attempt_logs TO service_role;` in the production SQL Editor. Repeated the privilege check from step 3 and confirmed it returned `true`.
5. Reran `npm run test:live -- https://php-studio.vercel.app`. All three checks passed (exit code 0). The hint returned 200 with `fallback=false`, logging without consent returned 403, and the consented insert returned 201. The synthetic row has `anonymous_id=smoke_verify_1797151342670`.
