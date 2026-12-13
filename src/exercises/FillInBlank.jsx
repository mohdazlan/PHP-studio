import React, { useState, useRef } from 'react';
import ExerciseCard from '../components/ExerciseCard';
import { useExerciseAttempt } from '../hooks/useExerciseAttempt';
import { formatExercisePrompt } from '../utils/exercisePrompt';

/**
 * FillInBlank
 *
 * exercise prop shape: see src/data/schema.md
 *
 * Renders a code block where ___ placeholders become <input> fields.
 * On submit, each blank is compared (trimmed, case-sensitive) to its answer.
 */
export default function FillInBlank({ exercise, exerciseId, lessonTopic, onComplete }) {
  const { title, instructions, filename, template, blanks, hints, solution } = exercise;

  // Count how many blanks appear across all template lines
  const totalBlanks = blanks.length;
  const [values, setValues] = useState(() => Array(totalBlanks).fill(''));
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState(null); // null | bool[]
  const inputRefs = useRef([]);
  const { attemptCount, recordHintUsed, recordAttempt } = useExerciseAttempt({ exerciseId });

  // Split a template line into segments: strings and blank markers
  function parseLine(line, blankOffset) {
    const parts = line.split('___');
    const segments = [];
    let blankIdx = blankOffset;
    parts.forEach((part, i) => {
      if (part) segments.push({ type: 'text', value: part });
      if (i < parts.length - 1) {
        segments.push({ type: 'blank', index: blankIdx++ });
      }
    });
    return { segments, blankCount: parts.length - 1 };
  }

  function handleChange(idx, val) {
    setValues((prev) => {
      const next = [...prev];
      next[idx] = val;
      return next;
    });
    setResults(null); // reset feedback on edit
    setSubmitted(false);
  }

  function handleSubmit() {
    const res = blanks.map((answer, i) =>
      values[i].trim() === answer.trim()
    );
    const allOk = res.every(Boolean);
    setResults(res);
    setSubmitted(true);
    recordAttempt({ correct: allOk });
    if (allOk) onComplete?.();
  }

  function renderTemplate() {
    let blankOffset = 0;
    return template.map((line, lineIdx) => {
      const { segments, blankCount } = parseLine(line, blankOffset);
      blankOffset += blankCount;
      const lineNum = lineIdx + 1;

      return (
        <span key={lineIdx} className="code-line">
          <span className="line-number">{lineNum}</span>
          <span className="line-code">
            {segments.map((seg, si) => {
              if (seg.type === 'text') return <span key={si}>{seg.value}</span>;
              const idx = seg.index;
              const state =
                results === null ? '' : results[idx] ? ' correct' : ' incorrect';
              return (
                <input
                  key={si}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  className={`blank-input${state}`}
                  type="text"
                  value={values[idx]}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      // move to next blank or submit
                      const next = inputRefs.current[idx + 1];
                      if (next) next.focus();
                      else handleSubmit();
                    }
                  }}
                  aria-label={`Blank ${idx + 1}`}
                  placeholder="type here"
                  autoComplete="off"
                  spellCheck={false}
                  size={Math.max(blanks[idx]?.length + 2 || 8, 6)}
                />
              );
            })}
          </span>
        </span>
      );
    });
  }

  const allCorrect = results && results.every(Boolean);
  const latestAnswer = values.some((v) => v.trim())
    ? values.map((v, i) => `Blank ${i + 1}: ${v.trim() || '(empty)'}`).join('; ')
    : '';

  return (
    <ExerciseCard
      type="fill-in-blank"
      title={title}
      instructions={instructions || 'Complete the missing parts of the code.'}
      hints={hints}
      solution={allCorrect ? solution : undefined}
      exerciseId={exerciseId}
      lessonTopic={lessonTopic}
      exercisePrompt={formatExercisePrompt(exercise)}
      latestAnswer={latestAnswer}
      attemptCount={attemptCount}
      onAiHintUsed={recordHintUsed}
    >
      <div className="code-panel">
        <div className="code-panel-header">
          <div className="code-panel-dots" aria-hidden="true">
            <i /><i /><i />
          </div>
          <span className="code-panel-filename">{filename || 'example.php'}</span>
        </div>
        <pre aria-label="PHP code with blanks">
          <code>{renderTemplate()}</code>
        </pre>
      </div>

      <div className="exercise-actions">
        <button className="button primary" onClick={handleSubmit}>
          Check answers
        </button>
        {submitted && !allCorrect && (
          <button
            className="button outline"
            onClick={() => { setValues(Array(totalBlanks).fill('')); setResults(null); setSubmitted(false); }}
          >
            Reset
          </button>
        )}
      </div>

      {submitted && allCorrect && (
        <div className="solution-box" role="status">✓ All correct!</div>
      )}
      {submitted && !allCorrect && (
        <div className="hint-box" role="alert">
          {results.filter(Boolean).length}/{totalBlanks} correct — check the highlighted blanks.
        </div>
      )}
    </ExerciseCard>
  );
}
