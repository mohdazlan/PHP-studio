import React, { useState, useEffect } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import { useProgress } from '../hooks/useProgress';

export default function Sidebar() {
  const { topicId } = useParams();
  const { isComplete, topicCompletedCount } = useProgress();

  // Default: expand the active topic, collapse the rest
  const [expanded, setExpanded] = useState(() => {
    const map = {};
    curriculum.forEach((t) => {
      map[t.id] = t.id === topicId;
    });
    return map;
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (topicId) {
      setExpanded((prev) => ({ ...prev, [topicId]: true }));
    }
  }, [topicId]);

  function toggleTopic(id) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <>
      <button
        className="sidebar-hamburger"
        aria-label="Toggle navigation"
        onClick={() => setMobileOpen((o) => !o)}
      >
        ☰
      </button>

      <aside className={mobileOpen ? 'sidebar sidebar-open' : 'sidebar'}>
        <div className="aside-label">Your Learning Journey</div>

        <nav aria-label="Course navigation">
          {curriculum.map((topic) => {
            const done = topicCompletedCount(topic.id, topic.lessons);
            const total = topic.lessons.length;
            const isActiveTopic = topic.id === topicId;

            return (
              <div key={topic.id} className="topic-group">
                <button
                  className={`topic-header ${isActiveTopic ? 'topic-active' : ''}`}
                  onClick={() => toggleTopic(topic.id)}
                  aria-expanded={!!expanded[topic.id]}
                >
                  <span className="topic-number">{topic.number}</span>
                  <span className="topic-title">{topic.title}</span>
                  <span className="topic-progress">
                    {done}/{total}
                  </span>
                  <span className="topic-chevron">
                    {expanded[topic.id] ? '▾' : '▸'}
                  </span>
                </button>

                {expanded[topic.id] && (
                  <ul className="lesson-list">
                    {topic.lessons.map((lesson, idx) => {
                      const complete = isComplete(topic.id, lesson.slug);
                      // Sequential unlock within exercise topics
                      // AUDIT MODE — all lessons unlocked
                      const locked = false;

                      return (
                        <li key={lesson.slug}>
                          {locked ? (
                            <span className="nav nav-locked" aria-disabled="true">
                              <span className="lesson-index">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {lesson.title}
                              <span className="lesson-lock">🔒</span>
                            </span>
                          ) : (
                            <NavLink
                              to={`/topic/${topic.id}/${lesson.slug}`}
                              className={({ isActive }) =>
                                isActive ? 'nav active' : 'nav'
                              }
                              onClick={() => setMobileOpen(false)}
                            >
                              <span className="lesson-index">
                                {String(idx + 1).padStart(2, '0')}
                              </span>
                              {lesson.title}
                              {complete && <b className="lesson-tick">✓</b>}
                            </NavLink>
                          )}
                        </li>
                      );
                    })}
                    {topic.id === '2' && (
                      <>
                        <li>
                          <NavLink
                            className={({ isActive }) => (isActive ? 'nav active' : 'nav')}
                            to="/topic/2/latihan-workbook"
                            onClick={() => setMobileOpen(false)}
                          >
                            Campus Print Desk Exercise
                          </NavLink>
                        </li>
                        <li>
                          <NavLink
                            className={({ isActive }) => (isActive ? 'nav active' : 'nav')}
                            to="/topic/2/gutherie-plantation"
                            onClick={() => setMobileOpen(false)}
                          >
                            Gutherie Plantation Lab
                          </NavLink>
                        </li>
                      </>
                    )}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
