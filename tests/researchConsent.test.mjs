import test from 'node:test';
import assert from 'node:assert/strict';

import { getAnonymousSessionId, hasResearchConsent } from '../src/hooks/useResearchConsent.js';
import { logExerciseAttempt } from '../src/utils/researchLog.js';
import { formatExercisePrompt } from '../src/utils/exercisePrompt.js';

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem(k) {
      return store.has(k) ? store.get(k) : null;
    },
    setItem(k, v) {
      store.set(k, String(v));
    },
    clear() {
      store.clear();
    },
  };
}

test('logExerciseAttempt sends nothing until research consent is ticked', async () => {
  const originalStorage = globalThis.localStorage;
  const originalFetch = globalThis.fetch;

  const storage = createMemoryStorage();
  globalThis.localStorage = storage;

  const requests = [];
  globalThis.fetch = async (url, opts) => {
    requests.push({ url, body: JSON.parse(opts.body) });
    return { ok: true, json: async () => ({ ok: true }) };
  };

  try {
    // 1. No consent yet
    assert.equal(hasResearchConsent(), false);
    const skipped = await logExerciseAttempt({
      exerciseId: '2/php-syntax-fundamentals/0',
      attemptNumber: 1,
      correct: false,
      hintLevelUsed: 1,
      helpBeforeFirstAttempt: true,
    });
    assert.deepEqual(skipped, { logged: false, reason: 'consent_required' });
    assert.equal(requests.length, 0);

    // 2. Consent ticked on /research
    storage.setItem('pls-research-consent-v1', 'true');
    assert.equal(hasResearchConsent(), true);

    const logged = await logExerciseAttempt({
      exerciseId: '2/php-syntax-fundamentals/0',
      attemptNumber: 1,
      correct: true,
      hintLevelUsed: 0,
      helpBeforeFirstAttempt: false,
      timestamp: '2026-12-13T08:15:00.000Z',
    });

    assert.deepEqual(logged, { logged: true });
    assert.equal(requests.length, 1);
    assert.equal(requests[0].url, '/api/log');
    assert.equal(requests[0].body.consent, true);
    assert.equal(requests[0].body.anonymousId, getAnonymousSessionId());
    assert.equal(requests[0].body.exerciseId, '2/php-syntax-fundamentals/0');
  } finally {
    globalThis.localStorage = originalStorage;
    globalThis.fetch = originalFetch;
  }
});

test('formatExercisePrompt includes numbered code without leaking hidden answers', () => {
  const stb = formatExercisePrompt({
    type: 'spot-the-bug',
    title: 'The Missing Semicolon',
    instructions: 'Click the buggy line.',
    filename: 'workshop.php',
    lines: ['<?php', '$workshop = "Web Development 101"', 'echo $workshop;'],
    bugLine: 2,
    solution: 'SECRET_SOLUTION_TEXT',
  });
  assert.match(stb, /2: \$workshop = "Web Development 101"/);
  assert.doesNotMatch(stb, /SECRET_SOLUTION_TEXT/);

  const fib = formatExercisePrompt({
    type: 'fill-in-blank',
    title: 'Connect DB',
    instructions: 'Fill blanks.',
    template: ['$conn = ___("localhost");'],
    blanks: ['mysqli_connect'],
    solution: 'SECRET_FIB_SOLUTION',
  });
  assert.match(fib, /1: \$conn = \[BLANK_1\]\("localhost"\);/);
  assert.doesNotMatch(fib, /mysqli_connect/);
  assert.doesNotMatch(fib, /SECRET_FIB_SOLUTION/);
});
