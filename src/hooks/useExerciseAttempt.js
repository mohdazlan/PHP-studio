import { useState, useRef, useCallback } from 'react';
import { logExerciseAttempt } from '../utils/researchLog.js';

/**
 * useExerciseAttempt({ exerciseId })
 * Shared attempt & hint telemetry tracker for exercise components.
 * Logging stays a no-op unless the student ticked consent on /research.
 */
export function useExerciseAttempt({ exerciseId }) {
  const [attemptCount, setAttemptCount] = useState(0);
  const attemptCountRef = useRef(0);
  const hintLevelRef = useRef(0);
  const helpBeforeFirstRef = useRef(false);

  const recordHintUsed = useCallback((level) => {
    const parsed = Number(level);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 3) return;
    if (attemptCountRef.current === 0) {
      helpBeforeFirstRef.current = true;
    }
    if (parsed > hintLevelRef.current) {
      hintLevelRef.current = parsed;
    }
  }, []);

  const recordAttempt = useCallback(
    ({ correct }) => {
      const nextAttempt = attemptCountRef.current + 1;
      attemptCountRef.current = nextAttempt;
      setAttemptCount(nextAttempt);

      if (!exerciseId) return;
      logExerciseAttempt({
        exerciseId,
        attemptNumber: nextAttempt,
        correct: Boolean(correct),
        hintLevelUsed: hintLevelRef.current,
        helpBeforeFirstAttempt: helpBeforeFirstRef.current,
      });
    },
    [exerciseId]
  );

  return { attemptCount, recordHintUsed, recordAttempt };
}
