import React, { useState } from 'react';
import './modular-warmup.css';

const pages = [
  { file: 'index.php', heading: 'Class list' },
  { file: 'profile.php', heading: 'Aina’s profile' },
];

export default function ModularWarmup() {
  const [page, setPage] = useState(pages[0]);
  const [missing, setMissing] = useState('');
  const hasConfig = missing !== 'config.php';
  const hasNotice = missing !== 'notice.php';

  return (
    <section className="modular-warmup" aria-labelledby="warmup-title">
      <h2 id="warmup-title">How two pages share a file</h2>
      <p>Both pages in this mini portal show the pass mark. Keep the number 60 in one file and each page can read it. Pick a page to follow its code.</p>
      <div className="warmup-layout">
        <div className="warmup-tree">
          <strong>📂 mini_portal/</strong>
          <div className="warmup-branches" role="group" aria-label="Choose a PHP page">
            {pages.map(item => (
              <button key={item.file} type="button" aria-pressed={page === item}
                onClick={() => setPage(item)}>{item.file}</button>
            ))}
            <strong>📂 includes/</strong>
            <div className="warmup-branches">
              <code>config.php</code><small>Sets the pass mark</small>
              <code>notice.php</code><small>Prints today’s notice</small>
            </div>
          </div>
        </div>
        <div className="warmup-code">
          <strong>{page.file}</strong>
          <pre><code>{`<?php
require __DIR__ . '/includes/config.php';
echo "<h3>${page.heading}</h3>";
include __DIR__ . '/includes/notice.php';
echo "<p>Pass mark: $pass_mark</p>";`}</code></pre>
        </div>
      </div>
      <p><code>__DIR__</code> means the folder containing this page. Follow the path into <code>includes/</code> to see what PHP finds.</p>
      <div className="warmup-files">
        <div><strong>config.php</strong><code>{'<?php $pass_mark = 60;'}</code></div>
        <div><strong>notice.php</strong><code>{'<p>Marks are ready.</p>'}</code></div>
      </div>
      <h3>What if a file is missing?</h3>
      <p>Predict which parts of the page will appear. Then choose a case to see the result.</p>
      <div className="warmup-cases" role="group" aria-label="File availability">
        {[['', 'Both files present'], ['notice.php', 'Missing notice.php'], ['config.php', 'Missing config.php']].map(([file, label]) => (
          <button type="button" key={file} aria-pressed={missing === file} onClick={() => setMissing(file)}>{label}</button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="warmup-browser">
          <div className="warmup-address">Page preview · mini_portal/{page.file}</div>
          {hasConfig ? <div className="warmup-screen">
            <strong>{page.heading}</strong>
            {hasNotice && <p>Marks are ready.</p>}
            <p>Pass mark: 60</p>
          </div> : <p className="warmup-empty">No page content was printed.</p>}
        </div>
        <p className="warmup-caption">{!hasConfig
          ? 'Stop at require. PHP cannot load the pass mark. The heading, notice and mark come later, so none appear.'
          : !hasNotice
            ? 'Continue after include. PHP logs a warning about the missing notice and still prints the pass mark.'
            : 'PHP reads 60 from config.php, prints the heading, inserts the notice, then prints the mark.'}</p>
      </div>
      <small>The preview shows page content with PHP diagnostics sent to the log.</small>
      <p><strong>Take this into the lab.</strong> If the pass mark changes to 61, which single file would you edit? In the workshop, you’ll give two pages one shared grading rule in just the same way.</p>
    </section>
  );
}
