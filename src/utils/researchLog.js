import { getAnonymousSessionId, hasResearchConsent } from '../hooks/useResearchConsent.js';

/**
 * Send an anonymous exercise attempt record to POST /api/log.
 * Consent-gated: returns immediately and sends nothing unless the student
 * has ticked research logging consent on /research.
 */
export async function logExerciseAttempt({
  exerciseId,
  attemptNumber,
  correct,
  hintLevelUsed = 0,
  helpBeforeFirstAttempt = false,
  timestamp,
}) {
  if (!hasResearchConsent()) {
    return { logged: false, reason: 'consent_required' };
  }

  const payload = {
    consent: true,
    anonymousId: getAnonymousSessionId(),
    exerciseId,
    attemptNumber,
    correct: Boolean(correct),
    hintLevelUsed,
    helpBeforeFirstAttempt: Boolean(helpBeforeFirstAttempt),
    timestamp: timestamp || new Date().toISOString(),
  };

  try {
    const res = await fetch('/api/log', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    });
    return { logged: res.ok };
  } catch {
    return { logged: false, reason: 'network_error' };
  }
}

/**
 * Request a guarded AI hint from POST /api/hint using an opaque anonymous session ID.
 */
export async function requestAiHint({
  exerciseId,
  lessonTopic,
  exercisePrompt,
  latestAnswer = '',
  attemptCount = 0,
  hintLevel = 1,
}) {
  const res = await fetch('/api/hint', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      exerciseId,
      lessonTopic,
      exercisePrompt,
      latestAnswer,
      attemptCount,
      hintLevel,
      anonymousSessionId: getAnonymousSessionId(),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Unable to get AI hint.');
    err.status = res.status;
    throw err;
  }
  return data;
}
