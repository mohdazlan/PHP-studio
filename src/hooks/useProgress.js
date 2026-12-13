import { useState, useEffect, useCallback } from 'react';
import {
  PROGRESS_KEY,
  SESSION_EVENT,
  syncParticipantState,
} from './useParticipantSession.js';

function readMap() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function writeMap(map) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // storage full or private mode — silently ignore
  }
}

/**
 * useProgress()
 * Returns helpers to track per-lesson completion.
 * Syncs to Supabase when a participant code session is active.
 */
export function useProgress() {
  const [progress, setProgress] = useState(readMap);

  useEffect(() => {
    function handleSync() {
      setProgress(readMap());
    }
    window.addEventListener(SESSION_EVENT, handleSync);
    window.addEventListener('storage', handleSync);
    return () => {
      window.removeEventListener(SESSION_EVENT, handleSync);
      window.removeEventListener('storage', handleSync);
    };
  }, []);

  const markComplete = useCallback((topicId, lessonSlug) => {
    setProgress((prev) => {
      const next = { ...prev, [`${topicId}/${lessonSlug}`]: true };
      writeMap(next);
      syncParticipantState({ progress: next });
      return next;
    });
  }, []);

  const isComplete = useCallback(
    (topicId, lessonSlug) => !!progress[`${topicId}/${lessonSlug}`],
    [progress]
  );

  /** Count completed lessons for a given topicId */
  const topicCompletedCount = useCallback(
    (topicId, lessons) =>
      lessons.filter((l) => progress[`${topicId}/${l.slug}`]).length,
    [progress]
  );

  return { progress, markComplete, isComplete, topicCompletedCount };
}
