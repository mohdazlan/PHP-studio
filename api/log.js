import { getSupabaseConfig, supabaseRequest } from './_lib/supabase.js';

const ANON_ID_PATTERN = /^[a-zA-Z0-9_-]{8,128}$/;
const FORBIDDEN_PII_KEYS = new Set([
  'name',
  'studentid',
  'student_id',
  'matric',
  'email',
  'phone',
  'ic',
]);

function readJsonBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return req.body;
}

function validateLogPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid JSON request body.' };
  }

  for (const key of Object.keys(body)) {
    if (FORBIDDEN_PII_KEYS.has(key.toLowerCase())) {
      return { error: 'Personally identifying fields are not permitted.' };
    }
  }

  if (body.consent !== true) {
    return { status: 403, error: 'Research logging consent has not been granted.' };
  }

  const {
    anonymousId,
    exerciseId,
    attemptNumber,
    correct,
    hintLevelUsed = 0,
    helpBeforeFirstAttempt = false,
    timestamp,
  } = body;

  if (typeof anonymousId !== 'string' || !ANON_ID_PATTERN.test(anonymousId)) {
    return { error: 'anonymousId must be an opaque alphanumeric ID (8-128 chars).' };
  }

  if (typeof exerciseId !== 'string' || !exerciseId.trim() || exerciseId.length > 120) {
    return { error: 'exerciseId must be a non-empty string.' };
  }

  const parsedAttempt = Number(attemptNumber);
  if (!Number.isInteger(parsedAttempt) || parsedAttempt < 1 || parsedAttempt > 1000) {
    return { error: 'attemptNumber must be a positive integer.' };
  }

  if (typeof correct !== 'boolean') {
    return { error: 'correct must be a boolean.' };
  }

  const parsedHintLevel = Number(hintLevelUsed);
  if (!Number.isInteger(parsedHintLevel) || parsedHintLevel < 0 || parsedHintLevel > 3) {
    return { error: 'hintLevelUsed must be an integer between 0 and 3.' };
  }

  if (typeof helpBeforeFirstAttempt !== 'boolean') {
    return { error: 'helpBeforeFirstAttempt must be a boolean.' };
  }

  let parsedTimestamp = new Date().toISOString();
  if (timestamp !== undefined) {
    const ms = Date.parse(String(timestamp));
    if (Number.isNaN(ms)) {
      return { error: 'timestamp must be a valid ISO-8601 date string.' };
    }
    parsedTimestamp = new Date(ms).toISOString();
  }

  return {
    data: {
      anonymous_id: anonymousId,
      exercise_id: exerciseId.trim(),
      attempt_number: parsedAttempt,
      correct,
      hint_level_used: parsedHintLevel,
      help_before_first_attempt: helpBeforeFirstAttempt,
      created_at: parsedTimestamp,
    },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  if (!getSupabaseConfig()) {
    return res.status(500).json({ error: 'Logging storage is not configured.' });
  }

  const rawBody = readJsonBody(req);
  const validated = validateLogPayload(rawBody);
  if (validated.error) {
    return res.status(validated.status || 400).json({ error: validated.error });
  }

  try {
    await supabaseRequest('/rest/v1/attempt_logs', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: validated.data,
    });
    return res.status(201).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Unable to record attempt log.' });
  }
}
