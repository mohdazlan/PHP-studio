import { InlineText } from '../components/LessonText';
import React, { useState } from 'react';
import { requestAiHint } from '../utils/researchLog';

/**
 * ExerciseCard — shared wrapper for all four exercise types.
 *
 * Props:
 *   type           string    — 'spot-the-bug' | 'fill-in-blank' | 'code-magnets' | 'be-the-interpreter'
 *   title          string    — exercise heading
 *   instructions   string    — task description shown to the student
 *   hints          string[]  — progressive hint strings (revealed one at a time)
 *   solution       string    — full solution explanation text
 *   exerciseId     string    — deterministic ID (`${topicId}/${lessonSlug}/${idx}`) for AI hints
 *   lessonTopic    string    — lesson title passed to AI tutor
 *   exercisePrompt string    — visible prompt + numbered code passed to AI tutor
 *   latestAnswer   string    — student's latest answer (treated as data by server)
 *   attemptCount   number    — number of attempts made so far
 *   onAiHintUsed   fn        — called with hint level (1-3) when an AI hint is retrieved
 *   children       node      — the actual interactive exercise component
 *   onComplete     fn        — called when the student finishes the exercise
 */
export default function ExerciseCard({
  type,
  title,
  instructions,
  hints = [],
  solution,
  exerciseId,
  lessonTopic,
  exercisePrompt,
  latestAnswer = '',
  attemptCount = 0,
  onAiHintUsed,
  children,
  onComplete,
}) {
  const [hintsShown, setHintsShown] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [aiHints, setAiHints] = useState([]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiRemaining, setAiRemaining] = useState(null);

  const TYPE_LABELS = {
    'spot-the-bug': '🐛 Spot the Bug',
    'fill-in-blank': '✏️ Fill in the Blank',
    'code-magnets': '🧲 Code Magnets',
    'be-the-interpreter': '🖥 Be the Interpreter',
  };

  function revealNextHint() {
    setHintsShown((n) => Math.min(n + 1, hints.length));
  }

  const nextAiLevel = Math.min(aiHints.length + 1, 3);
  const canRequestAiHint = Boolean(exerciseId && exercisePrompt) && aiHints.length < 3;

  async function handleAskAiTutor() {
    if (!canRequestAiHint || aiLoading) return;
    setAiLoading(true);
    setAiError('');
    try {
      const data = await requestAiHint({
        exerciseId,
        lessonTopic: lessonTopic || title || 'Procedural PHP',
        exercisePrompt,
        latestAnswer,
        attemptCount,
        hintLevel: nextAiLevel,
      });
      const usedLevel = data.level || nextAiLevel;
      setAiHints((prev) => [...prev, { level: usedLevel, message: data.message }]);
      if (typeof data.remaining === 'number') {
        setAiRemaining(data.remaining);
      }
      onAiHintUsed?.(usedLevel);
    } catch (err) {
      setAiError(err.message || 'Unable to reach AI Tutor right now.');
    } finally {
      setAiLoading(false);
    }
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
        <p className="exercise-instructions"><InlineText>{instructions}</InlineText></p>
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
        {canRequestAiHint && (
          <button
            className="button outline"
            onClick={handleAskAiTutor}
            disabled={aiLoading}
          >
            {aiLoading
              ? 'Asking AI Tutor…'
              : `🤖 Ask AI Tutor (Level ${nextAiLevel}/3)`}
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

      {/* Progressive static hints */}
      {hintsShown > 0 && (
        <div className="hint-box">
          <InlineText>{hints[hintsShown - 1]}</InlineText>
        </div>
      )}

      {/* AI Tutor hints */}
      {aiHints.map((item, idx) => (
        <div key={idx} className="ai-hint-box" role="status">
          <div className="ai-hint-meta">
            <span>🤖 AI Tutor · Level {item.level}</span>
            {idx === aiHints.length - 1 && aiRemaining !== null && (
              <span>{aiRemaining}/10 hourly hints left</span>
            )}
          </div>
          <p>{item.message}</p>
        </div>
      ))}

      {aiError && (
        <div className="ai-hint-error" role="alert">
          {aiError}
        </div>
      )}

      {/* Solution */}
      {showSolution && solution && (
        <div className="solution-box">
          <strong>Solution:</strong> <InlineText>{solution}</InlineText>
        </div>
      )}
    </article>
  );
}
