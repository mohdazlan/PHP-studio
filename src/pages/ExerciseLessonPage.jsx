import LessonText, { InlineText } from '../components/LessonText';
import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';
import NarratorVoice from '../components/NarratorVoice';
import Callout from '../components/Callout';
import { ClinicWorkshop, TeaOrder } from '../components/FunctionsWorkshop';
import ModularWarmup from '../components/ModularWarmup';
import SessionGame from '../components/SessionGame';
import SessionExplainer from '../components/SessionExplainer';
import { ArrayAnimations, ArrayPractice, LoopPractice } from '../components/ClassroomPractice';
import { SpotTheBug, FillInBlank, CodeMagnets, BeTheInterpreter } from '../exercises';

// Lazy-load exercise topic data
const topicData = {
  2: () => import('../data/topic2').then((m) => m.topic2),
  3: () => import('../data/topic3').then((m) => m.topic3),
  4: () => import('../data/topic4').then((m) => m.topic4),
};

const EXERCISE_COMPONENTS = {
  'spot-the-bug': SpotTheBug,
  'fill-in-blank': FillInBlank,
  'code-magnets': CodeMagnets,
  'be-the-interpreter': BeTheInterpreter,
};

/**
 * ExerciseLessonPage — used by T2, T3, T4 lessons.
 * Renders narrator intro → optional callouts → sequential exercise list.
 */
export default function ExerciseLessonPage() {
  const { topicId, lessonSlug } = useParams();
  const { markComplete, isComplete } = useProgress();

  const topic = curriculum.find((t) => t.id === topicId);
  if (!topic) return <Navigate to="/" replace />;

  const lessonIdx = topic.lessons.findIndex((l) => l.slug === lessonSlug);
  if (lessonIdx === -1) return <Navigate to={`/topic/${topicId}`} replace />;

  const lesson = topic.lessons[lessonIdx];
  const nextLesson = topic.lessons[lessonIdx + 1];

  const [lessonData, setLessonData] = React.useState(null);
  const [completedExercises, setCompletedExercises] = React.useState(new Set());

  React.useEffect(() => {
    const loader = topicData[topicId];
    if (loader) {
      loader().then((data) => setLessonData(data?.lessons?.[lessonSlug] || null));
    }
  }, [topicId, lessonSlug]);

  const complete = isComplete(topicId, lessonSlug);

  function handleExerciseComplete(exIdx) {
    const next = new Set(completedExercises).add(exIdx);
    setCompletedExercises(next);
    if (!lessonData.lab && next.size === lessonData.exercises.length) {
      markComplete(topicId, lessonSlug);
    }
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

      {topicId === '2' && lessonSlug === 'arrays' && <ArrayAnimations />}

      {/* Narrator intro */}
      {lessonData.narrator && (
        <NarratorVoice name={lessonData.narrator.name} emoji={lessonData.narrator.emoji}>
          <p><InlineText>{lessonData.narrator.text}</InlineText></p>
        </NarratorVoice>
      )}

      {topicId === '2' && lessonSlug === 'sessions-and-cookies' && <><SessionExplainer /><SessionGame /></>}

      {topicId === '2' && lessonSlug === 'modular-coding-and-reusability' && <ModularWarmup />}

      {lessonData.lab && (
        <section aria-labelledby="workshop-plan">
          <h2 id="workshop-plan">60-minute XAMPP repair lab</h2>
          <a className="button primary" href={lessonData.lab.download} download>Download the starter lab (.zip)</a>
          <ol>
            {lessonData.lab.phases.map(([heading, task]) => (
              <li key={heading}><strong>{heading}</strong><p>{task}</p></li>
            ))}
          </ol>
        </section>
      )}

      {topicId === '2' && lessonSlug === 'functions' && <TeaOrder />}

      {/* Optional concept callouts before exercises */}
      {lessonData.concepts?.map((concept, i) => (
        <Callout key={i} type={concept.calloutType}>
          {concept.heading && (
            <p style={{ fontWeight: 700, marginBottom: '6px' }}>{concept.heading}</p>
          )}
          <LessonText>{concept.body}</LessonText>
        </Callout>
      ))}

      {topicId === '2' && lessonSlug === 'control-flow-functions' && <LoopPractice />}
      {topicId === '2' && lessonSlug === 'arrays' && <ArrayPractice />}

      {topicId === '2' && lessonSlug === 'functions' && <ClinicWorkshop />}

      {/* Exercises */}
      {lessonData.exercises?.map((exercise, exIdx) => {
        const Component = EXERCISE_COMPONENTS[exercise.type];
        if (!Component) return null;
        const exerciseId = exercise.id || `${topicId}/${lessonSlug}/${exIdx}`;
        return (
          <Component
            key={exerciseId}
            exercise={exercise}
            exerciseId={exerciseId}
            lessonTopic={lessonData.title || lesson.title}
            onComplete={() => handleExerciseComplete(exIdx)}
          />
        );
      })}

      {/* Progress indicator */}
      {lessonData.exercises?.length > 0 && !(lessonData.lab && complete) && (
        <p style={{ fontSize: '13px', color: 'var(--text-faint)', marginTop: '8px' }}>
          {completedExercises.size}/{lessonData.exercises.length} exercises completed
          {complete && ' ✓'}
        </p>
      )}

      {lessonData.lab && (
        <section aria-labelledby="lab-check">
          <h2 id="lab-check">Record your lab check</h2>
          <p>After practice, confirm that you ran the boundary checks on both pages and demonstrated the repaired module and optional announcement. This records your own confirmation.</p>
          <button className="button primary"
            disabled={complete || completedExercises.size < lessonData.exercises.length}
            onClick={() => markComplete(topicId, lessonSlug)}>
            {complete ? 'Workshop completed' : 'I verified the repair in XAMPP'}
          </button>
        </section>
      )}

      {/* Nav */}
      <div style={{ display: 'flex', gap: '12px', marginTop: '32px', flexWrap: 'wrap' }}>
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
