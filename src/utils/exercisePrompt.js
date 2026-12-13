/**
 * Format the visible exercise prompt (title, instructions, and numbered code)
 * for POST /api/hint. Never includes solutions, answers, or bugLine metadata.
 */
export function formatExercisePrompt(exercise) {
  if (!exercise || typeof exercise !== 'object') return '';

  const parts = [];
  if (exercise.title) parts.push(`Exercise: ${exercise.title}`);
  if (exercise.instructions) parts.push(`Instructions: ${exercise.instructions}`);

  let codeLines = null;
  if (Array.isArray(exercise.lines)) {
    codeLines = exercise.lines;
  } else if (Array.isArray(exercise.template)) {
    let blankNum = 0;
    codeLines = exercise.template.map((line) =>
      line.replace(/___/g, () => `[BLANK_${++blankNum}]`)
    );
  } else if (Array.isArray(exercise.scaffold)) {
    let slotNum = 0;
    codeLines = exercise.scaffold.map((line) =>
      line === null ? `[SLOT_${++slotNum}]` : line
    );
  }

  if (codeLines && codeLines.length > 0) {
    const numbered = codeLines
      .map((line, idx) => `${idx + 1}: ${line}`)
      .join('\n');
    const header = exercise.filename ? `Code (${exercise.filename}):` : 'Code:';
    parts.push(`${header}\n${numbered}`);
  }

  return parts.join('\n\n');
}
