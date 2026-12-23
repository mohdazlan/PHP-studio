import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';

export default function TopicOverviewPage() {
  const { topicId } = useParams();
  const topic = curriculum.find((t) => t.id === topicId);
  const { isComplete } = useProgress();

  if (!topic) return <Navigate to="/" replace />;

  return (
    <div className="topic-overview-page">
      <div className="eyebrow">
        <span />
        TOPIC {topic.number}
      </div>

      <h1>{topic.title}</h1>
      <p className="lead">{topic.description}</p>
      <div className="pill-week" style={{ marginBottom: '2rem' }}>
        {topic.weeks}
      </div>

      <div className="lesson-card-grid">
        {topic.lessons.map((lesson, idx) => {
          const complete = isComplete(topic.id, lesson.slug);
          // AUDIT MODE — all lessons unlocked
          const locked = false;

          return (
            <div
              key={lesson.slug}
              className={`lesson-card ${complete ? 'lesson-card-done' : ''} ${locked ? 'lesson-card-locked' : ''}`}
            >
              <div className="lesson-card-index">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="lesson-card-body">
                <h3>{lesson.title}</h3>
                <div className="lesson-card-type">
                  {lesson.lessonType === 'concept' ? '📖 Concept + Quiz' : '⚡ Exercises'}
                </div>
              </div>
              <div className="lesson-card-action">
                {locked ? (
                  <span className="button outline disabled">🔒 Locked</span>
                ) : (
                  <Link
                    to={`/topic/${topic.id}/${lesson.slug}`}
                    className="button primary"
                  >
                    {complete ? 'Review' : 'Start'} →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {topic.id === '2' && (
        <>
          <section className="practice-section">
            <h2>Campus Print Desk Exercise</h2>
            <p>Apply the Topic 2 lessons to a Campus Print Desk app. Work through ten linked exercises in XAMPP, from your first PHP page to a saved order.</p>
            <Link className="button outline" to="/topic/2/latihan-workbook">Open Campus Print Desk Exercise →</Link>
          </section>
          <section className="practice-section" style={{ marginTop: '20px' }}>
            <h2>Gutherie Plantation PHP Bootcamp Lab</h2>
            <p>Refactor a Mukah sago plantation brief into a real multi-page PHP project — enforcing standard root folder architecture (no <code>pages/</code> subfolder), shared <code>includes/</code>, arrays, loops, control flow, form processing, and a hardcoded <code>$_SESSION</code> staff login.</p>
            <Link className="button primary" to="/topic/2/gutherie-plantation">Open Bootcamp Lab →</Link>
          </section>
        </>
      )}
    </div>
  );
}
