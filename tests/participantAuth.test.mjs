import test from 'node:test';
import assert from 'node:assert/strict';

import {
  validateParticipantCode,
  validatePin,
  hashPin,
  verifyPin,
  signSessionToken,
  verifySessionToken,
  sanitizeProgressMap,
} from '../api/_lib/participantAuth.js';
import authHandler from '../api/auth.js';

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(payload) { this.body = payload; return this; },
  };
}

test('validateParticipantCode rejects matric IDs and numeric IDs while accepting blind codes', () => {
  assert.deepEqual(validateParticipantCode(' p101 '), { code: 'P101' });
  assert.deepEqual(validateParticipantCode('kop-03'), { code: 'KOP-03' });

  const matric = validateParticipantCode('20DIT24F2003');
  assert.ok(matric.error);

  const numeric = validateParticipantCode('040101130555');
  assert.ok(numeric.error);

  const short = validateParticipantCode('P1');
  assert.ok(short.error);
});

test('hashPin/verifyPin and session tokens verify securely', () => {
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-secret-key';

  const hash = hashPin('2468');
  assert.equal(verifyPin('2468', hash), true);
  assert.equal(verifyPin('0000', hash), false);
  assert.deepEqual(validatePin('123'), { error: 'PIN must be 4 to 8 digits.' });

  const token = signSessionToken('P101');
  assert.equal(verifySessionToken(token), 'P101');
  assert.equal(verifySessionToken(`${token}tampered`), null);

  assert.deepEqual(
    sanitizeProgressMap({
      '2/php-syntax-fundamentals': true,
      'evil/../../key': true,
      '2/arrays': 'not-bool',
    }),
    { '2/php-syntax-fundamentals': true }
  );
});

test('POST /api/auth handles register, login, and save_state with Supabase REST mock', async () => {
  process.env.SUPABASE_URL = 'https://example.supabase.co';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key';

  const db = new Map();
  const originalFetch = globalThis.fetch;

  try {
    globalThis.fetch = async (url, opts = {}) => {
      const urlStr = String(url);
      if (urlStr.startsWith('https://example.supabase.co/rest/v1/participants?participant_code=eq.')) {
        const match = urlStr.match(/participant_code=eq\.([^&]+)/);
        const code = decodeURIComponent(match[1]);
        if (opts.method === 'PATCH') {
          const patch = JSON.parse(opts.body);
          const existing = db.get(code);
          if (existing) {
            db.set(code, { ...existing, ...patch });
          }
          return { ok: true, text: async () => '' };
        }
        const row = db.get(code);
        return { ok: true, text: async () => JSON.stringify(row ? [row] : []) };
      }
      if (urlStr === 'https://example.supabase.co/rest/v1/participants' && opts.method === 'POST') {
        const row = JSON.parse(opts.body);
        db.set(row.participant_code, row);
        return { ok: true, text: async () => '' };
      }
      throw new Error(`Unexpected fetch URL: ${urlStr}`);
    };

    // 1. Register rejects matric ID
    const badReg = createMockRes();
    await authHandler({
      method: 'POST',
      body: { action: 'register', participantCode: '20DIT24F2003', pin: '2468' },
    }, badReg);
    assert.equal(badReg.statusCode, 400);

    // 2. Register blind participant code
    const okReg = createMockRes();
    await authHandler({
      method: 'POST',
      body: {
        action: 'register',
        participantCode: 'P101',
        pin: '2468',
        consent: true,
        progress: { '2/php-syntax-fundamentals': true },
      },
    }, okReg);
    assert.equal(okReg.statusCode, 201);
    assert.equal(okReg.body.participantCode, 'P101');
    assert.ok(okReg.body.token);

    // 3. Login with wrong PIN fails 401
    const badLogin = createMockRes();
    await authHandler({
      method: 'POST',
      body: { action: 'login', participantCode: 'P101', pin: '9999' },
    }, badLogin);
    assert.equal(badLogin.statusCode, 401);

    // 4. Login with correct PIN returns synced progress + token
    const okLogin = createMockRes();
    await authHandler({
      method: 'POST',
      body: { action: 'login', participantCode: 'P101', pin: '2468' },
    }, okLogin);
    assert.equal(okLogin.statusCode, 200);
    assert.equal(okLogin.body.consent, true);
    assert.deepEqual(okLogin.body.progress, { '2/php-syntax-fundamentals': true });

    // 5. save_state merges progress with valid token
    const saved = createMockRes();
    await authHandler({
      method: 'POST',
      body: {
        action: 'save_state',
        token: okLogin.body.token,
        progress: { '2/control-flow-functions': true },
      },
    }, saved);
    assert.equal(saved.statusCode, 200);
    assert.deepEqual(saved.body.progress, {
      '2/php-syntax-fundamentals': true,
      '2/control-flow-functions': true,
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
