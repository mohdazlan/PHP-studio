import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import ConceptLessonPage from './ConceptLessonPage';
import ExerciseLessonPage from './ExerciseLessonPage';
import LatihanWorkbookPage from './LatihanWorkbookPage';
import GutheriePlantationPage from './GutheriePlantationPage';
import { useProgress } from '../hooks/useProgress';

/**
 * LessonPage — smart router.
 * Delegates to ConceptLessonPage or ExerciseLessonPage based on lesson type.
 * Also enforces sequential unlock for exercise topics.
 */
export default function LessonPage() {
  const { topicId, lessonSlug } = useParams();
  const { isComplete } = useProgress();

  const topic = curriculum.find((t) => t.id === topicId);
  if (!topic) return <Navigate to="/" replace />;
  if (topicId === '2' && lessonSlug === 'latihan-workbook') return <LatihanWorkbookPage />;
  if (topicId === '2' && lessonSlug === 'gutherie-plantation') return <GutheriePlantationPage />;

  const lessonIdx = topic.lessons.findIndex((l) => l.slug === lessonSlug);
  if (lessonIdx === -1) return <Navigate to={`/topic/${topicId}`} replace />;

  const lesson = topic.lessons[lessonIdx];

  // Sequential unlock: exercise topics require previous lesson complete
  // AUDIT MODE — lock disabled so all lessons are accessible
  // if (
  //   topic.lessonType === 'exercise' &&
  //   lessonIdx > 0 &&
  //   !isComplete(topicId, topic.lessons[lessonIdx - 1].slug)
  // ) {
  //   return <Navigate to={`/topic/${topicId}`} replace />;
  // }

  if (lesson.lessonType === 'concept') {
    return <ConceptLessonPage />;
  }
  return <ExerciseLessonPage key={`${topicId}/${lessonSlug}`} />;
}
