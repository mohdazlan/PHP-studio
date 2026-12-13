import test from 'node:test';
import assert from 'node:assert/strict';

import hintHandler from '../api/hint.js';
import logHandler from '../api/log.js';
import { FALLBACK_MESSAGE } from '../api/_lib/hintGuardrails.js';

function createMockRes() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(key, value) {
      this.headers[key] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

function makeHintReq(overrides = {}) {
  return {
    method: 'POST',
    body: {
      exerciseId: '2/php-syntax-fundamentals/0',
      lessonTopic: 'PHP Syntax & Variables',
      exercisePrompt: 'Click on the line that contains the bug.',
      latestAnswer: 'Line 4',
      attemptCount: 1,
      hintLevel: 1,
      anonymousSessionId: 'unit_test_session_001',
      ...overrides,
    },
  };
}

test('POST /api/hint validates method and input parameters', async () => {
  process.env.OPENAI_API_KEY = 'test-openai-key';

  const resMethod = createMockRes();
  await hintHandler({ method: 'GET' }, resMethod);
  assert.equal(resMethod.statusCode, 405);

  const resLevel = createMockRes();
  await hintHandler(makeHintReq({ hintLevel: 5 }), resLevel);
  assert.equal(resLevel.statusCode, 400);

  const resPiiId = createMockRes();
  await hintHandler(makeHintReq({ anonymousSessionId: 'Ali bin Abu' }), resPiiId);
  assert.equal(resPiiId.statusCode, 400);
});

test('POST /api/hint enforces max_tokens=150, retries once, and falls back after 2 failures', async () => {
  process.env.OPENAI_API_KEY = 'test-openai-key';
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;

  const originalFetch = globalThis.fetch;
  try {
    // 1. Code block on first attempt -> valid hint on retry
    let attempt = 0;
    globalThis.fetch = async (_url, opts) => {
      const payload = JSON.parse(opts.body);
      assert.equal(payload.max_tokens, 150);
      attempt += 1;
      const content =
        attempt === 1
          ? JSON.stringify({ level: 1, message: '```php\necho $x;\n``` Check line 3.' })
          : JSON.stringify({ level: 1, message: 'Look at the end of line 3. What symbol finishes a PHP statement?' });
      return {
        ok: true,
        json: async () => ({ choices: [{ message: { content } }] }),
      };
    };

    const resRetry = createMockRes();
    await hintHandler(makeHintReq({ anonymousSessionId: 'unit_retry_user_001' }), resRetry);
    assert.equal(resRetry.statusCode, 200);
    assert.equal(attempt, 2);
    assert.equal(resRetry.body.fallback, undefined);
    assert.match(resRetry.body.message, /line 3/);

    // 2. Both attempts fail guardrails -> fixed fallback message
    let failAttempt = 0;
    globalThis.fetch = async () => {
      failAttempt += 1;
      return {
        ok: true,
        json: async () => ({
          choices: [{ message: { content: JSON.stringify({ level: 1, message: 'One. Two. Three. Four?' }) } }],
        }),
      };
    };

    const resFallback = createMockRes();
    await hintHandler(makeHintReq({ anonymousSessionId: 'unit_fallback_user_001' }), resFallback);
    assert.equal(resFallback.statusCode, 200);
    assert.equal(failAttempt, 2);
    assert.equal(resFallback.body.fallback, true);
    assert.equal(resFallback.body.message, FALLBACK_MESSAGE);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('POST /api/hint enforces 10 requests per anonymousSessionId per hour', async () => {
  process.env.OPENAI_API_KEY = 'test-openai-key';
  delete process.env.SUPABASE_URL;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;

  const originalFetch = globalThis.fetch;
  try {
    globalThis.fetch = async () => ({
      ok: true,
      json: async () => ({
        choices: [{ message: { content: JSON.stringify({ level: 1, message: 'Check line 3. What is missing?' }) } }],
      }),
    });

    const sessionId = 'unit_ratelimit_user_001';
    for (let i = 0; i < 10; i++) {
      const res = createMockRes();
      await hintHandler(makeHintReq({ anonymousSessionId: sessionId }), res);
      assert.equal(res.statusCode, 200);
      assert.equal(res.body.remaining, 9 - i);
    }

    const blocked = createMockRes();
    await hintHandler(makeHintReq({ anonymousSessionId: sessionId }), blocked);
    assert.equal(blocked.statusCode, 429);
    assert.ok(blocked.headers['Retry-After']);

    // Different anonymous user is not affected
    const otherUser = createMockRes();
    await hintHandler(makeHintReq({ anonymousSessionId: 'unit_ratelimit_user_002' }), otherUser);
    assert.equal(otherUser.statusCode, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('POST /api/log enforces consent gate, rejects PII, and writes consented rows', async () => {
  process.env.SUPABASE_URL = 'https://example.supabase.co';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-service-key';

  const originalFetch = globalThis.fetch;
  const insertedRows = [];
  try {
    globalThis.fetch = async (url, opts) => {
      if (String(url) === 'https://example.supabase.co/rest/v1/attempt_logs') {
        insertedRows.push(JSON.parse(opts.body));
        return { ok: true, text: async () => '' };
      }
      throw new Error(`Unexpected URL: ${url}`);
    };

    // Consent false -> 403, nothing logged
    const noConsent = createMockRes();
    await logHandler(
      {
        method: 'POST',
        body: {
          consent: false,
          anonymousId: 'unit_log_user_001',
          exerciseId: '2/php-syntax-fundamentals/0',
          attemptNumber: 1,
          correct: false,
          hintLevelUsed: 1,
          helpBeforeFirstAttempt: true,
        },
      },
      noConsent
    );
    assert.equal(noConsent.statusCode, 403);
    assert.equal(insertedRows.length, 0);

    // PII field -> 400, nothing logged
    const pii = createMockRes();
    await logHandler(
      {
        method: 'POST',
        body: {
          consent: true,
          studentId: '10DDT23F1001',
          anonymousId: 'unit_log_user_001',
          exerciseId: '2/php-syntax-fundamentals/0',
          attemptNumber: 1,
          correct: true,
          hintLevelUsed: 0,
          helpBeforeFirstAttempt: false,
        },
      },
      pii
    );
    assert.equal(pii.statusCode, 400);
    assert.equal(insertedRows.length, 0);

    // Valid consented row -> 201
    const ok = createMockRes();
    await logHandler(
      {
        method: 'POST',
        body: {
          consent: true,
          anonymousId: 'unit_log_user_001',
          exerciseId: '2/php-syntax-fundamentals/0',
          attemptNumber: 2,
          correct: true,
          hintLevelUsed: 2,
          helpBeforeFirstAttempt: false,
          timestamp: '2026-12-13T08:00:00.000Z',
        },
      },
      ok
    );
    assert.equal(ok.statusCode, 201);
    assert.equal(insertedRows.length, 1);
    assert.deepEqual(insertedRows[0], {
      anonymous_id: 'unit_log_user_001',
      exercise_id: '2/php-syntax-fundamentals/0',
      attempt_number: 2,
      correct: true,
      hint_level_used: 2,
      help_before_first_attempt: false,
      created_at: '2026-12-13T08:00:00.000Z',
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
