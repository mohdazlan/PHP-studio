import { InlineText } from '../components/LessonText';
import React, { useState } from 'react';

/**
 * MultipleChoiceQuiz
 *
 * Props:
 *   questions  — array of quiz question objects (see schema.md)
 *   onComplete — called when all questions are answered
 */
export default function MultipleChoiceQuiz({ questions = [], onComplete }) {
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null));
  const [revealed, setRevealed] = useState(() => Array(questions.length).fill(false));

  function handleAnswer(qIdx, cIdx) {
    if (revealed[qIdx]) return; // already answered
    const nextAnswers = [...answers];
    const nextRevealed = [...revealed];
    nextAnswers[qIdx] = cIdx;
    nextRevealed[qIdx] = true;
    setAnswers(nextAnswers);
    setRevealed(nextRevealed);
    if (nextRevealed.every(Boolean)) onComplete?.();
  }

  return (
    <div className="quiz-block">
      {questions.map((q, qIdx) => {
        const chosen = answers[qIdx];
        const done = revealed[qIdx];

        return (
          <div key={qIdx} className="quiz-question">
            <p className="quiz-question-text">
              <span style={{ color: 'var(--brand)', fontWeight: 700 }}>Q{qIdx + 1}. </span>
              <InlineText>{q.question}</InlineText>
            </p>
            <div className="quiz-choices" role="group" aria-label={`Question ${qIdx + 1} choices`}>
              {q.choices.map((choice, cIdx) => {
                let choiceClass = 'quiz-choice';
                if (done) {
                  if (cIdx === q.correct) choiceClass += ' correct';
                  else if (cIdx === chosen) choiceClass += ' incorrect';
                }
                return (
                  <button
                    key={cIdx}
                    className={choiceClass}
                    onClick={() => handleAnswer(qIdx, cIdx)}
                    disabled={done}
                    aria-pressed={chosen === cIdx}
                  >
                    <span style={{ fontWeight: 600, minWidth: '20px' }}>
                      {String.fromCharCode(65 + cIdx)}.
                    </span>
                    <InlineText>{choice}</InlineText>
                  </button>
                );
              })}
            </div>
            {done && q.explanation && (
              <div className="quiz-explanation"><InlineText>{q.explanation}</InlineText></div>
            )}
          </div>
        );
      })}
    </div>
  );
}
