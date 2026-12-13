import { useState, useCallback } from 'react';

const STORAGE_KEY = 'pls-progress-v2';

function readMap() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function writeMap(map) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // storage full or private mode — silently ignore
  }
}

/**
 * useProgress()
 * Returns helpers to track per-lesson completion.
 *
 * Keys are `${topicId}/${lessonSlug}` e.g. "2/php-syntax-fundamentals"
 */
export function useProgress() {
  const [progress, setProgress] = useState(readMap);

  const markComplete = useCallback((topicId, lessonSlug) => {
    setProgress((prev) => {
      const next = { ...prev, [`${topicId}/${lessonSlug}`]: true };
      writeMap(next);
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
