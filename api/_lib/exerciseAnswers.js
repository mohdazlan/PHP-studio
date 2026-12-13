import { topic2 } from '../../src/data/topic2.js';
import { topic3 } from '../../src/data/topic3.js';
import { topic4 } from '../../src/data/topic4.js';

const TOPICS = [topic2, topic3, topic4];

const COMMON_WORDS = new Set([
  'after', 'before', 'check', 'close', 'code', 'column', 'echo', 'else',
  'error', 'every', 'file', 'first', 'from', 'function', 'into', 'line',
  'lines', 'look', 'missing', 'name', 'next', 'only', 'open', 'quote',
  'should', 'slot', 'statement', 'string', 'table', 'that', 'then', 'this',
  'true', 'false', 'value', 'values', 'variable', 'variables', 'where',
  'while', 'with', 'your',
]);

/**
 * Extract code-like tokens (identifiers, $variables, quoted literals, etc.)
 * from a solution or answer string for server-side leak checking.
 */
function extractCodeTokens(text) {
  if (!text || typeof text !== 'string') return [];
  const matches = text.match(/\$[a-zA-Z_]\w*(?:\[["']?[a-zA-Z_]\w*["']?\])?|[a-zA-Z_]\w*\s*\([^)]*\)|[A-Z_]{3,}|[a-z_]+_[a-z0-9_]+/g) || [];
  const tokens = new Set();

  for (const raw of matches) {
    const cleaned = raw.trim();
    if (cleaned.length < 4) continue;
    const lower = cleaned.toLowerCase();
    if (COMMON_WORDS.has(lower)) continue;
    tokens.add(cleaned);
  }

  return Array.from(tokens);
}

/**
 * Extract hidden answers and key tokens from a single exercise definition.
 */
function extractExerciseSecrets(exercise) {
  const hiddenStrings = new Set();
  const keyTokens = new Set();

  if (!exercise || typeof exercise !== 'object') {
    return { hiddenStrings: [], keyTokens: [] };
  }

  if (exercise.type === 'fill-in-blank') {
    for (const blank of exercise.blanks || []) {
      const trimmed = String(blank).trim();
      if (trimmed.length >= 3) {
        hiddenStrings.add(trimmed);
      }
      for (const tok of extractCodeTokens(trimmed)) {
        keyTokens.add(tok);
      }
    }

    // Reconstruct completed template lines so full answer lines are also blocked.
    let blankCursor = 0;
    const blanks = exercise.blanks || [];
    for (const line of exercise.template || []) {
      if (!line.includes('___')) continue;
      let filled = line;
      while (filled.includes('___') && blankCursor < blanks.length) {
        filled = filled.replace('___', blanks[blankCursor++]);
      }
      const trimmedLine = filled.trim();
      if (trimmedLine.length >= 6) {
        hiddenStrings.add(trimmedLine);
      }
    }
  }

  if (exercise.type === 'code-magnets') {
    for (const slot of exercise.slots || []) {
      const trimmed = String(slot).trim();
      if (trimmed.length >= 4) {
        hiddenStrings.add(trimmed);
      }
      for (const tok of extractCodeTokens(trimmed)) {
        keyTokens.add(tok);
      }
    }
  }

  if (exercise.type === 'be-the-interpreter') {
    if (exercise.answer !== undefined && exercise.answer !== null) {
      hiddenStrings.add(String(exercise.answer).trim());
    }
    if (exercise.explanation) {
      for (const tok of extractCodeTokens(exercise.explanation)) {
        keyTokens.add(tok);
      }
    }
  }

  if (exercise.type === 'spot-the-bug') {
    const buggyLine = (exercise.lines || [])[(exercise.bugLine || 1) - 1] || '';
    const sol = String(exercise.solution || '');

    // Capture fixed code snippet often placed after ':' in solution descriptions.
    const colonIdx = sol.indexOf(':');
    if (colonIdx !== -1) {
      const snippet = sol.slice(colonIdx + 1).trim();
      if (snippet.length >= 6 && snippet !== buggyLine.trim()) {
        hiddenStrings.add(snippet);
      }
    }

    for (const tok of extractCodeTokens(sol)) {
      if (!buggyLine.includes(tok)) {
        keyTokens.add(tok);
      }
    }
  }

  if (exercise.solution) {
    const sol = String(exercise.solution).trim();
    if (sol.length >= 10) {
      hiddenStrings.add(sol);
    }
  }

  return {
    hiddenStrings: Array.from(hiddenStrings),
    keyTokens: Array.from(keyTokens),
  };
}

function buildExerciseIndex() {
  const index = new Map();

  for (const topic of TOPICS) {
    const lessons = topic?.lessons || {};
    for (const [lessonSlug, lesson] of Object.entries(lessons)) {
      const exercises = lesson?.exercises || [];
      exercises.forEach((exercise, idx) => {
        const id = exercise.id || `${topic.id}/${lessonSlug}/${idx}`;
        const secrets = extractExerciseSecrets(exercise);
        index.set(id, {
          exerciseId: id,
          topicId: topic.id,
          lessonSlug,
          lessonTitle: lesson.title,
          exercise,
          ...secrets,
        });
      });
    }
  }

  return index;
}

const EXERCISE_INDEX = buildExerciseIndex();

/**
 * Look up an exercise and its server-side hidden answer tokens by exerciseId.
 * Returns null if the exerciseId is not in the curriculum index.
 */
export function getExerciseSecrets(exerciseId) {
  if (!exerciseId || typeof exerciseId !== 'string') return null;
  return EXERCISE_INDEX.get(exerciseId.trim()) || null;
}

export { extractExerciseSecrets };
