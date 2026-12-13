import { getExerciseSecrets } from './_lib/exerciseAnswers.js';
import {
  TUTOR_SYSTEM_PROMPT,
  FALLBACK_MESSAGE,
  buildHintUserPrompt,
  parseModelJson,
  validateHintOutput,
} from './_lib/hintGuardrails.js';
import { checkHintRateLimit } from './_lib/rateLimit.js';
import { getSupabaseConfig, supabaseRequest } from './_lib/supabase.js';

const OPENAI_ENDPOINT = 'https://api.openai.com/v1/chat/completions';
const DEFAULT_MODEL = 'gpt-4o-mini';
const MAX_OUTPUT_TOKENS = 150;
const ANON_ID_PATTERN = /^[a-zA-Z0-9_-]{4,128}$/;

async function recordHintTelemetry({ exerciseId, hintLevel, retried, fallbackUsed }) {
  if (!getSupabaseConfig()) return;
  try {
    await supabaseRequest('/rest/v1/hint_telemetry', {
      method: 'POST',
      headers: { Prefer: 'return=minimal' },
      body: {
        exercise_id: exerciseId,
        hint_level: hintLevel,
        retried,
        fallback_used: fallbackUsed,
      },
    });
  } catch {
    // Never fail a hint request if telemetry storage errors
  }
}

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

function validateInput(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid JSON request body.' };
  }

  const {
    exerciseId,
    lessonTopic,
    exercisePrompt,
    latestAnswer = '',
    attemptCount = 0,
    hintLevel,
    anonymousSessionId,
  } = body;

  if (typeof exerciseId !== 'string' || !exerciseId.trim() || exerciseId.length > 120) {
    return { error: 'exerciseId must be a non-empty string.' };
  }
  if (typeof lessonTopic !== 'string' || !lessonTopic.trim() || lessonTopic.length > 160) {
    return { error: 'lessonTopic must be a non-empty string.' };
  }
  if (typeof exercisePrompt !== 'string' || !exercisePrompt.trim() || exercisePrompt.length > 4000) {
    return { error: 'exercisePrompt must be a non-empty string.' };
  }

  const parsedLevel = Number(hintLevel);
  if (!Number.isInteger(parsedLevel) || parsedLevel < 1 || parsedLevel > 3) {
    return { error: 'hintLevel must be an integer between 1 and 3.' };
  }

  const parsedAttempts = Number(attemptCount);
  if (!Number.isInteger(parsedAttempts) || parsedAttempts < 0 || parsedAttempts > 500) {
    return { error: 'attemptCount must be a non-negative integer.' };
  }

  if (typeof anonymousSessionId !== 'string' || !ANON_ID_PATTERN.test(anonymousSessionId)) {
    return { error: 'anonymousSessionId must be an opaque alphanumeric ID (4-128 chars).' };
  }

  const normalizedAnswer =
    typeof latestAnswer === 'string'
      ? latestAnswer.slice(0, 2000)
      : JSON.stringify(latestAnswer ?? '').slice(0, 2000);

  return {
    data: {
      exerciseId: exerciseId.trim(),
      lessonTopic: lessonTopic.trim(),
      exercisePrompt: exercisePrompt.trim(),
      latestAnswer: normalizedAnswer,
      attemptCount: parsedAttempts,
      hintLevel: parsedLevel,
      anonymousSessionId,
    },
  };
}

async function callOpenAI(messages, apiKey) {
  const model = process.env.OPENAI_MODEL || DEFAULT_MODEL;
  const response = await fetch(OPENAI_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      max_tokens: MAX_OUTPUT_TOKENS,
      temperature: 0.4,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const err = new Error(`OpenAI API error (${response.status})`);
    err.status = response.status;
    throw err;
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content || '';
}

function buildRetryInstruction(reasons, hintLevel) {
  const notes = [];
  if (reasons.includes('contains_code_block')) {
    notes.push('Do not include any code blocks, ``` fences, or <pre>/<code> tags.');
  }
  if (reasons.includes('contains_hidden_answer')) {
    notes.push('Do not include the exercise answer, corrected line, or hidden solution tokens.');
  }
  if (reasons.some((r) => r.startsWith('sentence_count_'))) {
    notes.push('Keep the entire message to at most 3 sentences total (including the guiding question).');
  }
  if (notes.length === 0) {
    notes.push('Return valid JSON matching {"level": n, "message": "..."} following all rules.');
  }

  return `Your previous draft failed validation: ${notes.join(' ')} Rewrite your hint for level ${hintLevel} as JSON: {"level": ${hintLevel}, "message": "..."}.`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'AI hint service is not configured.' });
  }

  const rawBody = readJsonBody(req);
  const validated = validateInput(rawBody);
  if (validated.error) {
    return res.status(400).json({ error: validated.error });
  }

  const {
    exerciseId,
    lessonTopic,
    exercisePrompt,
    latestAnswer,
    attemptCount,
    hintLevel,
    anonymousSessionId,
  } = validated.data;

  const rate = await checkHintRateLimit(anonymousSessionId);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSeconds));
    return res.status(429).json({
      error: 'Hourly hint limit reached (10 requests per hour). Please try again later.',
      retryAfterSeconds: rate.retryAfterSeconds,
    });
  }

  const exerciseRecord = getExerciseSecrets(exerciseId);
  const secrets = {
    hiddenStrings: exerciseRecord?.hiddenStrings || [],
    keyTokens: exerciseRecord?.keyTokens || [],
    exerciseType: exerciseRecord?.exercise?.type || '',
  };

  const userPrompt = buildHintUserPrompt({
    lessonTopic,
    exercisePrompt,
    latestAnswer,
    attemptCount,
    hintLevel,
  });

  const messages = [
    { role: 'system', content: TUTOR_SYSTEM_PROMPT },
    { role: 'user', content: userPrompt },
  ];

  try {
    // Attempt 1
    const firstRaw = await callOpenAI(messages, apiKey);
    const firstParsed = parseModelJson(firstRaw, hintLevel);
    const firstCheck = firstParsed
      ? validateHintOutput({ message: firstParsed.message, ...secrets })
      : { ok: false, reasons: ['invalid_json'] };

    if (firstCheck.ok) {
      await recordHintTelemetry({
        exerciseId,
        hintLevel: firstParsed.level,
        retried: false,
        fallbackUsed: false,
      });
      return res.status(200).json({
        level: firstParsed.level,
        message: firstParsed.message,
        remaining: rate.remaining,
      });
    }

    // Attempt 2 (single retry on guardrail failure)
    const retryMessages = [
      ...messages,
      { role: 'assistant', content: firstRaw || '{}' },
      { role: 'user', content: buildRetryInstruction(firstCheck.reasons, hintLevel) },
    ];

    const secondRaw = await callOpenAI(retryMessages, apiKey);
    const secondParsed = parseModelJson(secondRaw, hintLevel);
    const secondCheck = secondParsed
      ? validateHintOutput({ message: secondParsed.message, ...secrets })
      : { ok: false, reasons: ['invalid_json'] };

    if (secondCheck.ok) {
      await recordHintTelemetry({
        exerciseId,
        hintLevel: secondParsed.level,
        retried: true,
        fallbackUsed: false,
      });
      return res.status(200).json({
        level: secondParsed.level,
        message: secondParsed.message,
        remaining: rate.remaining,
      });
    }

    // Both attempts failed guardrails — return fixed safe fallback
    await recordHintTelemetry({
      exerciseId,
      hintLevel,
      retried: true,
      fallbackUsed: true,
    });
    return res.status(200).json({
      level: hintLevel,
      message: FALLBACK_MESSAGE,
      fallback: true,
      remaining: rate.remaining,
    });
  } catch {
    return res.status(502).json({
      error: 'Unable to generate a hint right now. Please try again shortly.',
    });
  }
}
