import LessonText, { InlineText } from '../components/LessonText';
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';
import NarratorVoice from '../components/NarratorVoice';
import Callout from '../components/Callout';
import MultipleChoiceQuiz from '../exercises/MultipleChoiceQuiz';

// Lazy-load topic data only when needed
const topicData = {
  1: () => import('../data/topic1').then((m) => m.topic1),
  5: () => import('../data/topic5').then((m) => m.topic5),
};

/**
 * ConceptLessonPage — used by T1 and T5 lessons.
 * Renders narrator intro → concept cards → quiz.
 */
export default function ConceptLessonPage() {
  const { topicId, lessonSlug } = useParams();
  const { markComplete, isComplete } = useProgress();

  const topic = curriculum.find((t) => t.id === topicId);
  if (!topic) return <Navigate to="/" replace />;

  const lessonIdx = topic.lessons.findIndex((l) => l.slug === lessonSlug);
  if (lessonIdx === -1) return <Navigate to={`/topic/${topicId}`} replace />;

  const lesson = topic.lessons[lessonIdx];
  const nextLesson = topic.lessons[lessonIdx + 1];

  // Load concept data from the topic data file
  const [lessonData, setLessonData] = React.useState(null);
  React.useEffect(() => {
    const loader = topicData[topicId];
    if (loader) {
      loader().then((data) => setLessonData(data?.lessons?.[lessonSlug] || null));
    }
  }, [topicId, lessonSlug]);

  const complete = isComplete(topicId, lessonSlug);

  function handleQuizComplete() {
    markComplete(topicId, lessonSlug);
  }

  if (!lessonData) {
    return (
      <div className="lesson-page">
        <div className="eyebrow"><span />{topic.number} · {String(lessonIdx + 1).padStart(2, '0')}</div>
        <h1>{lesson.title}</h1>
        <p className="lead" style={{ color: 'var(--text-faint)' }}>Loading…</p>
      </div>
    );
  }

  return (
    <div className="lesson-page">
      <div className="eyebrow">
        <span />
        TOPIC {topic.number} · LESSON {String(lessonIdx + 1).padStart(2, '0')}
      </div>
      <h1>{lessonData.title || lesson.title}</h1>

      {/* Narrator intro */}
      {lessonData.narrator && (
        <NarratorVoice name={lessonData.narrator.name} emoji={lessonData.narrator.emoji}>
          <p><InlineText>{lessonData.narrator.text}</InlineText></p>
        </NarratorVoice>
      )}

      {/* Concept cards */}
      {lessonData.concepts?.map((concept, i) => (
        <Callout key={i} type={concept.calloutType}>
          {concept.heading && (
            <p style={{ fontWeight: 700, marginBottom: '6px' }}>{concept.heading}</p>
          )}
          <LessonText>{concept.body}</LessonText>
        </Callout>
      ))}

      {/* Cross-link to practical PHP folder & naming lab */}
      {topicId === '1' && lessonSlug === 'file-and-folder-naming' && (
        <Callout type="do-this">
          <p style={{ fontWeight: 700, marginBottom: '6px' }}>See these conventions in action — Gutherie Plantation PHP Bootcamp Lab</p>
          <p style={{ marginBottom: '12px' }}>
            Compare a broken <code>pages/</code> folder against a standard PHP root architecture, pass the 8-item Naming Code-Review Gate, and build a full multi-page PHP project with arrays, loops, includes, and sessions.
          </p>
          <Link to="/topic/2/gutherie-plantation" className="button primary">
            Open Gutherie Plantation Lab →
          </Link>
        </Callout>
      )}

      {/* Quiz */}
      {lessonData.quiz?.length > 0 && (
        <section style={{ marginTop: '40px' }}>
          <div className="eyebrow"><span />Quick Check</div>
          <h2>Test your understanding</h2>
          <MultipleChoiceQuiz
            questions={lessonData.quiz}
            onComplete={handleQuizComplete}
          />
        </section>
      )}

      {/* Nav */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '40px', flexWrap: 'wrap' }}>
        <Link to={`/topic/${topicId}`} className="button outline">
          ← Back to topic
        </Link>
        {nextLesson && (
          <Link to={`/topic/${topicId}/${nextLesson.slug}`} className="button primary">
            Next: {nextLesson.title} →
          </Link>
        )}
        {complete && !nextLesson && (
          <Link to={`/topic/${String(Number(topicId) + 1)}`} className="button primary">
            Continue to next topic →
          </Link>
        )}
      </div>
    </div>
  );
}
