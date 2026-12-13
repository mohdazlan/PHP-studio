import React from 'react';
import { Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="eyebrow">
        <span />A LEARNING COMPANION FOR DFP40443
      </div>

      <div className="hero">
        <div>
          <div className="pill">✦ &nbsp; Full-Stack Web Development</div>
          <h1>Master PHP,<br />one exercise at a time.</h1>
          <p className="lead">
            Work through five topics of procedural PHP — from syntax
            fundamentals to dynamic web applications — using Head First-style
            exercises: spot the bug, fill in the blank, drag the right snippet,
            predict the output.
          </p>
          <Link className="button primary" to="/topic/1">
            Start Learning →
          </Link>
        </div>

        <div className="visual" aria-hidden="true">
          <div className="windowbar">
            <i /><i /><i />
            <span>index.php</span>
          </div>
          <div className="codeart">
            <span>&lt;?php</span>
            <p>$course = <em>"DFP40443"</em>;</p>
            <p>echo <em>"Let's build the web!"</em>;</p>
            <div className="bug">✳</div>
            <div className="note">your turn</div>
          </div>
        </div>
      </div>

      <section className="topic-grid-section">
        <h2 className="section-heading">Course Topics</h2>
        <div className="topic-grid">
          {curriculum.map((topic) => (
            <Link
              key={topic.id}
              to={`/topic/${topic.id}`}
              className="topic-card"
            >
              <div className="topic-card-number">{topic.number}</div>
              <div className="topic-card-body">
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </div>
              <div className="topic-card-meta">
                <span className="pill-week">{topic.weeks}</span>
                <span className="lesson-count">
                  {topic.lessons.length} lessons
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
