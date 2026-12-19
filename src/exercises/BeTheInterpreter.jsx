import { InlineText } from '../components/LessonText';
import React, { useState } from 'react';
import ExerciseCard from '../components/ExerciseCard';
import CodePanel from '../components/CodePanel';
import { useExerciseAttempt } from '../hooks/useExerciseAttempt';
import { formatExercisePrompt } from '../utils/exercisePrompt';

/**
 * BeTheInterpreter
 *
 * exercise prop shape: see src/data/schema.md
 *
 * Student types what they think PHP will output.
 * Answer comparison: trimmed, whitespace-normalised, case-sensitive.
 */
function normalise(str) {
  return str.trim().replace(/\r\n/g, '\n').replace(/[ \t]+/g, ' ');
}

export default function BeTheInterpreter({ exercise, exerciseId, lessonTopic, onComplete }) {
  const { title, instructions, filename, lines, answer, hints, explanation } = exercise;
  const [value, setValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [correct, setCorrect] = useState(null);
  const { attemptCount, recordHintUsed, recordAttempt } = useExerciseAttempt({ exerciseId });

  function handleSubmit() {
    const isCorrect = normalise(value) === normalise(answer);
    setCorrect(isCorrect);
    setSubmitted(true);
    recordAttempt({ correct: isCorrect });
    if (isCorrect) onComplete?.();
  }

  function handleReset() {
    setValue('');
    setSubmitted(false);
    setCorrect(null);
  }

  return (
    <ExerciseCard
      type="be-the-interpreter"
      title={title}
      instructions={
        instructions ||
        'Read the PHP code below. What will it output? Type the exact output.'
      }
      hints={hints}
      solution={correct ? explanation : undefined}
      exerciseId={exerciseId}
      lessonTopic={lessonTopic}
      exercisePrompt={formatExercisePrompt(exercise)}
      latestAnswer={value}
      attemptCount={attemptCount}
      onAiHintUsed={recordHintUsed}
    >
      <CodePanel filename={filename || 'predict.php'} lines={lines} />

      <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: 600 }}>
        Your predicted output:
      </label>
      <textarea
        className="interpreter-output"
        value={value}
        onChange={(e) => { setValue(e.target.value); setSubmitted(false); setCorrect(null); }}
        placeholder="Type what PHP will print here…"
        rows={3}
        spellCheck={false}
        aria-label="Predicted PHP output"
      />

      <div className="exercise-actions">
        <button className="button primary" onClick={handleSubmit} disabled={!value.trim()}>
          Submit
        </button>
        {submitted && (
          <button className="button outline" onClick={handleReset}>
            Try again
          </button>
        )}
      </div>

      {submitted && (
        <div className={`interpreter-result ${correct ? 'correct' : 'incorrect'}`} role="status">
          {correct ? (
            <>✓ Correct!</>
          ) : (
            <>
              ✗ Not quite. Expected: <code style={{ marginLeft: 8, fontFamily: 'monospace' }}>{answer}</code>
            </>
          )}
        </div>
      )}

      {submitted && correct && explanation && (
        <div className="solution-box" style={{ marginTop: 12 }}>
          <InlineText>{explanation}</InlineText>
        </div>
      )}
    </ExerciseCard>
  );
}
