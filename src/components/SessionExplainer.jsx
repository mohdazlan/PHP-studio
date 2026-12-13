import React from 'react';

export default function SessionExplainer() {
  return (
    <section className="session-explainer" aria-labelledby="session-explainer-title">
      <div className="session-explainer-intro">
        <span className="session-explainer-label">NO TECHNICAL WORDS NEEDED</span>
        <h2 id="session-explainer-title">Think of a visit to the student office</h2>
        <p>Imagine a clerk helping Aina update her student record. The clerk needs a way to recognise her when she returns to the counter.</p>
      </div>

      <div className="session-analogy-cards">
        <article className="session-analogy-card">
          <span className="session-analogy-icon" aria-hidden="true">🎟️</span>
          <p className="session-analogy-tag">KEPT BY THE BROWSER</p>
          <h3>Cookie = a small claim ticket</h3>
          <p>A cookie is a small piece of information a website asks the browser to keep. One cookie can hold a session ID, like a ticket number. Another could remember a preference, such as a theme.</p>
        </article>
        <article className="session-analogy-card">
          <span className="session-analogy-icon" aria-hidden="true">🗂️</span>
          <p className="session-analogy-tag">KEPT ON THE SERVER</p>
          <h3>Session = the clerk’s temporary record</h3>
          <p>A session is temporary information the website keeps on its server for a visitor. For example, it can record that Aina has signed in to the student portal.</p>
        </article>
      </div>

      <div className="session-journey">
        <h3>How do they work together?</h3>
        <ol>
          <li><strong>Aina signs in.</strong> The portal creates or resumes a session and records that she is signed in.</li>
          <li><strong>Her browser keeps a ticket.</strong> Usually, PHP sends a session ID in a cookie. This ID points to her session; it is not the session’s contents.</li>
          <li><strong>She opens another page.</strong> The browser sends the matching cookie with the request, and the server uses its ID to find Aina’s session.</li>
          <li><strong>She signs out.</strong> A proper logout removes the login session data and expires the session cookie. Sessions can also expire after inactivity, depending on configuration.</li>
        </ol>
      </div>

      <figure className="session-video">
        <div className="session-video-heading">
          <span className="session-explainer-label">WATCH THE IDEA IN ACTION</span>
          <h3>A ticket on one side, a record on the other</h3>
          <p>Watch how the browser’s session ID connects to information on the server. The buttons shown inside the video are part of the recording.</p>
        </div>
        <video controls preload="metadata" playsInline aria-label="Video illustrating a browser cookie and a PHP session on the server">
          <source src={`${import.meta.env.BASE_URL}videos/php-session-explained.mp4`} type="video/mp4" />
          Your browser does not support embedded video. <a href={`${import.meta.env.BASE_URL}videos/php-session-explained.mp4`}>Download the video</a>.
        </video>
        <figcaption>In the example, <code>PHPSESSID</code> is the cookie name and <code>a1b2</code> is an illustrative session ID. The server looks up the matching session. Session IDs should be unpredictable and protected in real applications.</figcaption>
        <details className="session-video-summary">
          <summary>Read the explanation instead</summary>
          <p>A browser holds a cookie containing a session ID. The server keeps a separate record associated with that ID. When the browser sends the cookie on another request, the server can find the corresponding record and know which session to use. Signing out should clear the session data and expire the cookie.</p>
        </details>
      </figure>

      <div className="session-takeaway">
        <strong>The simple takeaway</strong>
        <p>The cookie can carry the <em>ticket number</em>. The session holds the <em>temporary information</em> on the server. Cookies can also be used independently for other small pieces of data.</p>
      </div>
      <p className="session-security-note"><strong>Keep the ticket safe:</strong> A session ID can give access to someone’s session. Use HTTPS and secure cookie settings, and never store passwords in cookies.</p>
    </section>
  );
}
