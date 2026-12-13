import React, { useState } from 'react';
import { forms } from '../forms';
import { useResearchConsent } from '../hooks/useResearchConsent';
import { useParticipantSession } from '../hooks/useParticipantSession';

const UNAVAILABLE = 'Form link is not available yet. Please ask your lecturer.';

function FormLink({ formKey, label }) {
  if (forms[formKey]) {
    return (
      <a className="button outline" href={forms[formKey]} target="_blank" rel="noreferrer">
        {label} ↗
      </a>
    );
  }
  return <p className="notice">{UNAVAILABLE}</p>;
}

export default function ResearchPage() {
  const [confirmed, setConfirmed] = useState(false);
  const { consent, setConsent, anonymousId } = useResearchConsent();
  const { session } = useParticipantSession();

  return (
    <div className="research-page">
      <div className="eyebrow">
        <span />
        RESEARCH PARTICIPATION
      </div>

      <h1>Voluntary Research Study</h1>
      <p className="lead">
        This learning tool is part of an optional research study. Your
        participation is completely voluntary and will not affect your course
        grade. You may use the same lessons whether or not you choose to take
        part.
      </p>

      <div className="card research-card">
        <div className="kicker">Consent — Anonymous Learning Logs</div>
        <h2>Anonymous Exercise &amp; Hint Logging</h2>
        <p>
          If you opt in, the portal records only anonymous interaction data to
          study how hints support learning: a random anonymous session ID,
          exercise ID, attempt number, whether the attempt was correct, hint
          level used, whether help was requested before the first attempt, and
          timestamp. Your name and student ID are never collected or logged.
        </p>
        <label className="consent-checkbox-row">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>
            I consent to anonymous logging of my exercise attempts and hint
            usage for this research study.
          </span>
        </label>
        {consent ? (
          <p className="hint" role="status">
            ✓ Consent active (anonymous ID: <code>{anonymousId}</code>
            {session ? ' — synced to your participant code' : ''}). You can
            untick this at any time to stop logging.
          </p>
        ) : (
          <p className="small" role="status">
            Logging is currently off. Nothing is recorded unless you tick the
            consent box above.
            {!session &&
              ' Use Participant Login in the top bar if you want to sync your participant code across devices.'}
          </p>
        )}
      </div>

      <div className="card research-card">
        <div className="kicker">Step 1 — Before the lesson</div>
        <h2>Pre-Test</h2>
        <p>
          Take the short pre-test to establish a baseline. Use a
          participant code that does not include your name or student ID.
        </p>
        <FormLink formKey="pre" label="Open Pre-Test" />
        <p className="small">
          Research participation is voluntary. You can use the same lesson even
          if you choose not to take part. Your course grade will not be
          affected.
        </p>
        <div className="button-row">
          <button
            className="button primary"
            onClick={() => setConfirmed(true)}
          >
            I've completed the pre-test
          </button>
        </div>
        {confirmed && (
          <p className="hint" role="status">
            ✓ Noted. Head to the lessons and complete the pre-test before
            starting.
          </p>
        )}
      </div>

      <div className="card research-card">
        <div className="kicker">Step 2 — After the lesson</div>
        <h2>Post-Test</h2>
        <p>
          Use the same participant code as your pre-test.
        </p>
        <FormLink formKey="post" label="Open Post-Test" />
      </div>

      <div className="card research-card">
        <div className="kicker">Step 3 — Anonymous feedback</div>
        <h2>Feedback Form</h2>
        <p>
          Share your experience with the tool. This form does not ask for your
          participant code or any identifying information.
        </p>
        <FormLink formKey="feedback" label="Open Feedback Form" />
      </div>
    </div>
  );
}
