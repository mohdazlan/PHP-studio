import React, { useState } from 'react';
import ExerciseCard from '../components/ExerciseCard';
import { useExerciseAttempt } from '../hooks/useExerciseAttempt';
import { formatExercisePrompt } from '../utils/exercisePrompt';

/**
 * SpotTheBug
 *
 * exercise prop shape: see src/data/schema.md
 *
 * Student clicks on the line they think contains the bug.
 * - Correct → green flash, solution hint shown, onComplete fired
 * - Wrong   → red flash (shake), try again
 */
export default function SpotTheBug({ exercise, exerciseId, lessonTopic, onComplete }) {
  const { title, instructions, filename, lines, bugLine, hints, solution } = exercise;
  const [selected, setSelected] = useState(null);
  const [resolved, setResolved] = useState(false);
  const { attemptCount, recordHintUsed, recordAttempt } = useExerciseAttempt({ exerciseId });

  function handleLineClick(lineNum) {
    if (resolved) return;
    const isCorrect = lineNum === bugLine;
    setSelected(lineNum);
    recordAttempt({ correct: isCorrect });
    if (isCorrect) {
      setResolved(true);
      onComplete?.();
    }
  }

  function lineClass(lineNum) {
    if (!selected) return 'code-line stb-line';
    if (lineNum === bugLine && resolved) return 'code-line stb-line stb-correct';
    if (lineNum === selected && !resolved) return 'code-line stb-line stb-wrong';
    return 'code-line stb-line';
  }

  const latestAnswer = selected
    ? `Selected line ${selected}: ${lines[selected - 1] || ''}`
    : '';

  return (
    <ExerciseCard
      type="spot-the-bug"
      title={title}
      instructions={instructions || 'Click on the line that contains the bug.'}
      hints={hints}
      solution={resolved ? solution : undefined}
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
        <pre aria-label="PHP code — click the buggy line">
          <code>
            {lines.map((line, idx) => {
              const lineNum = idx + 1;
              return (
                <span
                  key={idx}
                  className={lineClass(lineNum)}
                  onClick={() => handleLineClick(lineNum)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Line ${lineNum}: ${line}`}
                  onKeyDown={(e) => e.key === 'Enter' && handleLineClick(lineNum)}
                >
                  <span className="line-number">{lineNum}</span>
                  <span className="line-code">{line}</span>
                </span>
              );
            })}
          </code>
        </pre>
      </div>

      {resolved && (
        <div className="solution-box" role="status">
          ✓ Correct — line {bugLine} contains the bug.
        </div>
      )}
      {selected && !resolved && (
        <div className="hint-box" role="alert">
          Not quite — that line looks fine. Try another line.
        </div>
      )}
    </ExerciseCard>
  );
}
