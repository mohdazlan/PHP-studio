import React, { useState } from 'react';

/**
 * ExerciseCard — shared wrapper for all four exercise types.
 *
 * Props:
 *   type        string    — 'spot-the-bug' | 'fill-in-blank' | 'code-magnets' | 'be-the-interpreter'
 *   title       string    — exercise heading
 *   instructions string  — task description shown to the student
 *   hints       string[] — progressive hint strings (revealed one at a time)
 *   solution    string   — full solution explanation text
 *   children    node     — the actual interactive exercise component
 *   onComplete  fn       — called when the student finishes the exercise
 */
export default function ExerciseCard({
  type,
  title,
  instructions,
  hints = [],
  solution,
  children,
  onComplete,
}) {
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const TYPE_LABELS = {
    'spot-the-bug': '🐛 Spot the Bug',
    'fill-in-blank': '✏️ Fill in the Blank',
    'code-magnets': '🧲 Code Magnets',
    'be-the-interpreter': '🖥 Be the Interpreter',
  };

  function revealNextHint() {
    setHintsShown((n) => Math.min(n + 1, hints.length));
  }

  return (
    <article className="exercise-card">
      {type && (
        <div className="exercise-card-type">
          {TYPE_LABELS[type] || type}
        </div>
      )}
      {title && <h2>{title}</h2>}
      {instructions && (
        <p className="exercise-instructions">{instructions}</p>
      )}

      {/* The interactive exercise content */}
      {children}

      {/* Hint + solution controls */}
      <div className="exercise-actions">
        {hints.length > 0 && hintsShown < hints.length && (
          <button className="button outline" onClick={revealNextHint}>
            💡 Show hint {hints.length > 1 ? `(${hintsShown + 1}/${hints.length})` : ''}
          </button>
        )}
        {solution && (
          <button
            className="button text"
            onClick={() => setShowSolution((v) => !v)}
          >
            {showSolution ? 'Hide solution' : 'Reveal solution'}
          </button>
        )}
      </div>

      {/* Progressive hints */}
      {hintsShown > 0 && (
        <div className="hint-box">
          {hints[hintsShown - 1]}
        </div>
      )}

      {/* Solution */}
      {showSolution && solution && (
        <div className="solution-box">
          <strong>Solution:</strong> {solution}
        </div>
      )}
    </article>
  );
}
