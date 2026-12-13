/**
 * Live smoke test for Vercel + OpenAI + Supabase setup.
 *
 * Usage:
 *   1) Against deployed Vercel app:
 *      npm run test:live -- https://your-app.vercel.app
 *
 *   2) Locally using .env.local (or exported env vars):
 *      npm run test:live
 */

import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

function loadDotEnvIfPresent() {
  for (const filename of ['.env.local', '.env']) {
    const filePath = path.resolve(process.cwd(), filename);
    if (!fs.existsSync(filePath)) continue;
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) continue;
      const key = trimmed.slice(0, eqIdx).trim();
      let val = trimmed.slice(eqIdx + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      if (!process.env[key]) process.env[key] = val;
    }
  }
}

async function invokeRemote(baseUrl, route, body) {
  const headers = { 'Content-Type': 'application/json' };
  const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET || process.env.VERCEL_BYPASS_SECRET;
  if (bypassSecret) {
    headers['x-vercel-protection-bypass'] = bypassSecret;
  }

  const res = await fetch(`${baseUrl.replace(/\/+$/, '')}${route}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

async function invokeLocal(handler, body) {
  let statusCode = 200;
  let data = null;
  const res = {
    setHeader() {},
    status(code) { statusCode = code; return this; },
    json(payload) { data = payload; return this; },
  };
  await handler({ method: 'POST', body }, res);
  return { status: statusCode, data };
}

const targetUrl = process.argv[2];
const smokeId = `smoke_verify_${Date.now()}`;

const hintPayload = {
  exerciseId: '2/php-syntax-fundamentals/0',
  lessonTopic: 'PHP Syntax & Variables',
  exercisePrompt: 'Aina adds the workshop name to the page, but PHP throws a parse error. Click on the line that contains the bug.',
  latestAnswer: 'Line 4',
  attemptCount: 1,
  hintLevel: 1,
  anonymousSessionId: smokeId,
};

let call;
if (targetUrl) {
  console.log(`Testing deployed endpoints at ${targetUrl} ...`);
  call = (route, body) => invokeRemote(targetUrl, route, body);
} else {
  loadDotEnvIfPresent();
  const missing = ['OPENAI_API_KEY', 'SUPABASE_URL', 'SUPABASE_SERVICE_ROLE_KEY'].filter(
    (k) => !process.env[k]
  );
  if (missing.length > 0) {
    console.error(`Missing env vars for local live check: ${missing.join(', ')}`);
    console.error('Either pass your Vercel URL (npm run test:live -- https://your-app.vercel.app) or add .env.local.');
    process.exit(1);
  }
  console.log(`Testing handlers locally against live OpenAI (${process.env.OPENAI_MODEL || 'gpt-4o-mini'}) and Supabase ...`);
  const { default: hintHandler } = await import('../api/hint.js');
  const { default: logHandler } = await import('../api/log.js');
  call = (route, body) => invokeLocal(route === '/api/hint' ? hintHandler : logHandler, body);
}

// 1. Test POST /api/hint
const hintRes = await call('/api/hint', hintPayload);
if (hintRes.status === 401 && hintRes.data?.protection?.vercel_auth_enabled) {
  console.error('\n✗ Blocked by Vercel Deployment Protection (401) before reaching /api/hint.');
  console.error('  This happens on protected preview URLs (like *-mohdazlans-projects.vercel.app).');
  console.error('  Try one of:');
  console.error('  1) Test your public Production URL instead (e.g. https://php-studio.vercel.app), OR');
  console.error('  2) In Vercel → Project → Settings → Deployment Protection, turn off Vercel Authentication for Preview / All deployments, OR');
  console.error('  3) Set VERCEL_AUTOMATION_BYPASS_SECRET=<secret> when running npm run test:live.');
  process.exit(1);
}
assert.equal(hintRes.status, 200, `Expected 200 from /api/hint, got ${hintRes.status}: ${JSON.stringify(hintRes.data)}`);
assert.equal(typeof hintRes.data.message, 'string');
assert.ok(hintRes.data.message.length > 0);
console.log(`✓ POST /api/hint passed (level=${hintRes.data.level}, remaining=${hintRes.data.remaining}, fallback=${Boolean(hintRes.data.fallback)})`);
console.log(`  Hint message: "${hintRes.data.message}"`);

// 2. Test POST /api/log consent gate (consent=false -> 403)
const blockedLog = await call('/api/log', {
  consent: false,
  anonymousId: smokeId,
  exerciseId: '2/php-syntax-fundamentals/0',
  attemptNumber: 1,
  correct: false,
  hintLevelUsed: 1,
  helpBeforeFirstAttempt: false,
});
assert.equal(blockedLog.status, 403, `Expected 403 when consent=false, got ${blockedLog.status}`);
console.log('✓ POST /api/log consent gate passed (403 when consent=false)');

// 3. Test POST /api/log consented write (consent=true -> 201)
const okLog = await call('/api/log', {
  consent: true,
  anonymousId: smokeId,
  exerciseId: '2/php-syntax-fundamentals/0',
  attemptNumber: 1,
  correct: true,
  hintLevelUsed: 1,
  helpBeforeFirstAttempt: false,
  timestamp: new Date().toISOString(),
});
assert.equal(okLog.status, 201, `Expected 201 when consent=true, got ${okLog.status}: ${JSON.stringify(okLog.data)}`);
console.log(`✓ POST /api/log Supabase insert passed (anonymous_id=${smokeId})`);
console.log('\nAll live checks passed! Remember you can delete the smoke_verify_* row in Supabase attempt_logs if desired.');
