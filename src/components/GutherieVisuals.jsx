import React, { useState } from 'react';
import './gutherie-plantation.css';

/* ============================================================
   Visual 1: Folder-Tree Comparator (Anti-pattern vs PHP Norm)
   ============================================================ */

const TRACE_CASES = [
  {
    id: 'logo',
    label: 'Load logo inside header.php',
    badLines: ['pages/', 'about-us.html', 'images/'],
    goodLines: ['about-us.php', 'header.php', 'logo.png'],
    badText:
      'In a shared header, <img src="images/logo.png"> works on index.html at root, but returns 404 on pages/about-us.html because the browser looks for pages/images/logo.png.',
    goodText:
      'Every public page sits at the project root, so <img src="assets/images/logo.png"> inside includes/header.php works on index.php, about-us.php, our-products.php, join-us.php, and login.php with zero ../ hacks.',
  },
  {
    id: 'nav',
    label: 'Click "Our Products" in nav',
    badLines: ['index.html', 'pages/', 'our-products.html'],
    goodLines: ['index.php', 'our-products.php', 'header.php'],
    badText:
      'Home needs href="pages/our-products.html", while About Us needs href="our-products.html" and href="../index.html". You cannot reuse one header nav without broken links!',
    goodText:
      'One foreach loop in includes/header.php prints href="index.php", href="about-us.php", href="our-products.php", and href="join-us.php" — identical from every single page.',
  },
  {
    id: 'url',
    label: 'Check the browser URL',
    badLines: ['pages/', 'join-us.html'],
    goodLines: ['join-us.php', 'login.php'],
    badText:
      'Visitors see an awkward internal folder in the address bar: http://localhost/gutherie-plantation/pages/join-us.html.',
    goodText:
      'Clean, predictable URLs that match real PHP apps: http://localhost/gutherie-plantation/join-us.php and /login.php.',
  },
];

const BAD_TREE = [
  { text: 'gutherie-plantation/', note: 'project root' },
  { text: '├── index.html', key: 'index.html', note: 'at root (depth 0)' },
  { text: '├── pages/', key: 'pages/', note: '⚠️ extra depth breaks shared relative paths' },
  { text: '│   ├── about-us.html', key: 'about-us.html', note: 'depth 1 — needs ../' },
  { text: '│   ├── our-products.html', key: 'our-products.html', note: 'depth 1 — needs ../' },
  { text: '│   └── join-us.html', key: 'join-us.html', note: 'depth 1 — needs ../' },
  { text: '└── images/', key: 'images/', note: '⚠️ loose media folder outside assets/' },
  { text: '    ├── logo.png', note: '' },
  { text: '    └── sago-palm.jpg', note: '' },
];

const GOOD_TREE = [
  { text: 'gutherie-plantation/', note: 'in htdocs/ (lowercase-with-hyphens)' },
  { text: '├── index.php', key: 'index.php', note: 'Home (entry point)' },
  { text: '├── about-us.php', key: 'about-us.php', note: 'About + estates loop' },
  { text: '├── our-products.php', key: 'our-products.php', note: 'Products + staff badge' },
  { text: '├── join-us.php', key: 'join-us.php', note: 'Vacancies + $_POST form' },
  { text: '├── login.php', key: 'login.php', note: 'Staff login (abc123)' },
  { text: '├── logout.php', note: 'Clears $_SESSION' },
  { text: '├── includes/', note: 'reusable PHP partials only' },
  { text: '│   ├── header.php', key: 'header.php', note: 'session_start() + nav + greeting' },
  { text: '│   └── footer.php', note: 'shared copyright bar' },
  { text: '├── data/', note: 'shared PHP arrays' },
  { text: '│   └── plantation-data.php', note: '$nav_items, $estates, $products, $vacancies' },
  { text: '└── assets/', note: 'static browser files only' },
  { text: '    ├── css/style.css', note: 'optional clean CSS' },
  { text: '    └── images/', note: '' },
  { text: '        ├── logo.png', key: 'logo.png', note: 'company logo' },
  { text: '        └── sago-palm.jpg', note: 'Mukah estate photo' },
];

export function FolderStructureComparator() {
  const [traceId, setTraceId] = useState('logo');
  const activeTrace = TRACE_CASES.find((c) => c.id === traceId) || TRACE_CASES[0];

  return (
    <section className="gp-card" aria-labelledby="gp-folder-heading">
      <h2 id="gp-folder-heading">1. Folder Architecture: Ditch the pages/ Folder</h2>
      <p className="gp-card-lead">
        The original HTML brief hides three pages inside a <code>pages/</code> subfolder. The moment you upgrade to PHP with a shared <code>includes/header.php</code>, that extra folder breaks relative paths and pollutes your URLs. Keep public entry pages flat at the root, and give every subfolder a clear technical job.
      </p>

      <div className="gp-tree-grid">
        <div className="gp-tree-box bad">
          <div className="gp-tree-head">
            <span>❌ Old HTML Brief (Avoid in PHP)</span>
            <span>Mixed depth</span>
          </div>
          <div className="gp-tree-code" role="region" aria-label="Old folder structure with pages subfolder">
            {BAD_TREE.map((row, idx) => {
              const highlighted = row.key && activeTrace.badLines.includes(row.key);
              return (
                <div key={idx} className={`gp-tree-line ${highlighted ? 'hl-bad' : ''}`}>
                  <span>{row.text}</span>
                  {row.note && <span className="gp-tree-note">{row.note}</span>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="gp-tree-box good">
          <div className="gp-tree-head">
            <span>✅ Bootcamp PHP Standard</span>
            <span>Flat root + role folders</span>
          </div>
          <div className="gp-tree-code" role="region" aria-label="Recommended PHP folder structure">
            {GOOD_TREE.map((row, idx) => {
              const highlighted = row.key && activeTrace.goodLines.includes(row.key);
              return (
                <div key={idx} className={`gp-tree-line ${highlighted ? 'hl-good' : ''}`}>
                  <span>{row.text}</span>
                  {row.note && <span className="gp-tree-note">{row.note}</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="gp-trace-bar">
        <div className="gp-trace-label">Test why flat root beats pages/ — click a scenario:</div>
        <div className="gp-btn-row" role="group" aria-label="Path comparison scenarios">
          {TRACE_CASES.map((item) => (
            <button
              key={item.id}
              type="button"
              className="gp-chip-btn"
              aria-pressed={traceId === item.id}
              onClick={() => setTraceId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="gp-trace-compare" aria-live="polite">
          <div className="gp-trace-result bad">
            <strong>With pages/ subfolder:</strong>
            {activeTrace.badText}
          </div>
          <div className="gp-trace-result good">
            <strong>With standard PHP root:</strong>
            {activeTrace.goodText}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   Visual 2: Naming Rules Poster + Interactive Code Review Gate
   ============================================================ */

const GATE_ITEMS = [
  {
    id: 'n1',
    kind: 'PHP File',
    sample: 'Our Products.php',
    valid: false,
    reason: 'Uppercase letters and a space turn the URL into Our%20Products.php and break on Linux servers.',
    fix: 'our-products.php',
  },
  {
    id: 'n2',
    kind: 'PHP File',
    sample: 'data/plantation-data.php',
    valid: true,
    reason: 'All lowercase, hyphenated, descriptive, and placed in the dedicated data/ folder.',
    fix: null,
  },
  {
    id: 'n3',
    kind: 'PHP Variable',
    sample: '$sago-price = 4.50;',
    valid: false,
    reason: 'PHP Parse Error! Hyphens are illegal in variable names — PHP reads it as $sago minus price.',
    fix: '$sago_price = 4.50;',
  },
  {
    id: 'n4',
    kind: 'Folder Path',
    sample: 'pages/about-us.php',
    valid: false,
    reason: 'Public PHP entry pages belong at the project root so shared header.php links and image paths stay consistent.',
    fix: 'about-us.php',
  },
  {
    id: 'n5',
    kind: 'PHP Variable',
    sample: '$staff_name = "Encik Farhan";',
    valid: true,
    reason: 'Clean $snake_case variable name following procedural PHP convention.',
    fix: null,
  },
  {
    id: 'n6',
    kind: 'Include Path',
    sample: 'require_once "Includes/Header.php";',
    valid: false,
    reason: 'Works by accident on Windows XAMPP, then crashes with a Fatal Error on case-sensitive Linux hosting.',
    fix: 'require_once __DIR__ . "/includes/header.php";',
  },
  {
    id: 'n7',
    kind: 'Image Asset',
    sample: 'assets/images/sago-palm.jpg',
    valid: true,
    reason: 'Lowercase-with-hyphens filename stored cleanly inside assets/images/.',
    fix: null,
  },
  {
    id: 'n8',
    kind: 'PHP Function',
    sample: 'function Format-RM($amount) {}',
    valid: false,
    reason: 'Hyphens cause a syntax error in function names, and PHP convention uses lowercase snake_case().',
    fix: 'function format_rm($amount) {}',
  },
];

export function NamingRulesPoster() {
  const [answers, setAnswers] = useState({});

  function handleGuess(id, guessValid) {
    setAnswers((prev) => ({ ...prev, [id]: guessValid }));
  }

  const reviewedCount = Object.keys(answers).length;
  const correctCount = GATE_ITEMS.filter(
    (item) => answers[item.id] !== undefined && answers[item.id] === item.valid
  ).length;

  return (
    <section className="gp-card" aria-labelledby="gp-naming-heading">
      <h2 id="gp-naming-heading">2. Naming Conventions Poster: Two Worlds, Two Rules</h2>
      <p className="gp-card-lead">
        Before creating a single file in VS Code, lock in the two naming systems every PHP bootcamp developer lives by. Mix them up and you either break URLs on Linux or trigger PHP parse errors.
      </p>

      <div className="gp-poster-grid">
        <div className="gp-poster-card files">
          <div className="gp-poster-kicker">World A · Operating System &amp; URLs</div>
          <h3>Files &amp; Folders</h3>
          <div className="gp-poster-pattern">lowercase-with-hyphens</div>
          <ul className="gp-poster-examples">
            <li><span>✅</span> <code>our-products.php</code> <span>(clean URL slug)</span></li>
            <li><span>✅</span> <code>data/plantation-data.php</code> <span>(role-based folder)</span></li>
            <li><span>✅</span> <code>assets/images/sago-palm.jpg</code> <span>(static media)</span></li>
            <li><span>❌</span> <code>About Us.php</code> / <code>JoinUs.php</code> <span>(spaces &amp; mixed case)</span></li>
          </ul>
        </div>

        <div className="gp-poster-card php">
          <div className="gp-poster-kicker">World B · PHP Parser</div>
          <h3>Variables &amp; Functions</h3>
          <div className="gp-poster-pattern">$snake_case &amp; snake_case()</div>
          <ul className="gp-poster-examples">
            <li><span>✅</span> <code>$staff_name</code> / <code>$yearly_output</code></li>
            <li><span>✅</span> <code>$_SESSION['staff_name']</code></li>
            <li><span>✅</span> <code>estate_tier($tonnes)</code></li>
            <li><span>❌</span> <code>$sago-price</code> <span>(PHP reads <code>-</code> as minus!)</span></li>
          </ul>
        </div>
      </div>

      <div className="gp-gate-header">
        <div>
          <h3 style={{ margin: 0 }}>Bootcamp Code-Review Gate</h3>
          <p style={{ margin: '2px 0 0', fontSize: '14px', color: 'var(--text-muted)' }}>
            Act as the lead developer: would you <strong>Pass</strong> or <strong>Reject</strong> each student submission?
          </p>
        </div>
        <span className="gp-gate-score" aria-live="polite">
          {correctCount} / {GATE_ITEMS.length} correct ({reviewedCount} checked)
        </span>
      </div>

      <div className="gp-gate-grid">
        {GATE_ITEMS.map((item) => {
          const userGuess = answers[item.id];
          const answered = userGuess !== undefined;
          const isCorrect = answered && userGuess === item.valid;

          return (
            <div
              key={item.id}
              className={`gp-gate-item ${
                answered ? (isCorrect ? 'answered-correct' : 'answered-wrong') : ''
              }`}
            >
              <span className="gp-gate-kind">{item.kind}</span>
              <div className="gp-gate-sample">{item.sample}</div>
              <div className="gp-gate-actions">
                <button
                  type="button"
                  className={`gp-gate-btn ${userGuess === true ? 'chosen-pass' : ''}`}
                  onClick={() => handleGuess(item.id, true)}
                >
                  ✅ Pass
                </button>
                <button
                  type="button"
                  className={`gp-gate-btn ${userGuess === false ? 'chosen-reject' : ''}`}
                  onClick={() => handleGuess(item.id, false)}
                >
                  ❌ Reject
                </button>
              </div>
              {answered && (
                <div className="gp-gate-feedback" aria-live="polite">
                  <strong>{isCorrect ? 'Spot on! ' : 'Watch out — '}</strong>
                  {item.reason}
                  {item.fix && (
                    <div>
                      <span className="gp-gate-fix">Use: {item.fix}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ============================================================
   Visual 3: Component & Session Flow Diagram + Live Simulator
   ============================================================ */

const SIM_PAGES = [
  { file: 'index.php', label: 'Home', concept: 'includes + foreach' },
  { file: 'about-us.php', label: 'About Us', concept: 'arrays + if/elseif' },
  { file: 'our-products.php', label: 'Products', concept: 'foreach + staff if' },
  { file: 'join-us.php', label: 'Join Us', concept: 'vacancies + $_POST' },
  { file: 'login.php', label: 'Staff Login', concept: 'abc123 → $_SESSION' },
];

export function ComponentSessionDiagram() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [activeFile, setActiveFile] = useState('our-products.php');

  return (
    <section className="gp-card" aria-labelledby="gp-flow-heading">
      <h2 id="gp-flow-heading">3. Component &amp; Session Flow: How One Login Echoes Everywhere</h2>
      <p className="gp-card-lead">
        Because every public page loads <code>includes/header.php</code> at the top, calling <code>session_start()</code> and checking <code>$_SESSION['staff_name']</code> in that single file automatically updates the header across all 5 pages. Toggle between Visitor and Staff mode below to watch <code>echo</code> and <code>if/else</code> react.
      </p>

      {/* Architecture map */}
      <div className="gp-arch-strip" aria-label="PHP include and data architecture diagram">
        <div className="gp-arch-col">
          <div className="gp-arch-node shared">
            <strong>includes/header.php</strong>
            <span>session_start(), logo, active nav foreach, $_SESSION greeting</span>
          </div>
          <div className="gp-arch-node data">
            <strong>data/plantation-data.php</strong>
            <span>$nav_items, $estates, $products, $vacancies arrays</span>
          </div>
          <div className="gp-arch-node shared">
            <strong>includes/footer.php</strong>
            <span>© 2027 Gutherie Plantation Sdn. Bhd. | Mukah, Sarawak</span>
          </div>
        </div>

        <div className="gp-arch-arrow" aria-hidden="true">→</div>

        <div className="gp-arch-pages" role="group" aria-label="Select a page to inspect">
          {SIM_PAGES.map((p) => (
            <button
              key={p.file}
              type="button"
              className="gp-arch-page-btn"
              aria-pressed={activeFile === p.file}
              onClick={() => setActiveFile(p.file)}
            >
              <strong>{p.file}</strong>
              <span>{p.concept}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Session Mode Toggle */}
      <div className="gp-session-controls">
        <div className="gp-btn-row" style={{ marginBottom: 0 }} role="group" aria-label="Simulate session state">
          <button
            type="button"
            className="gp-chip-btn"
            aria-pressed={!loggedIn}
            onClick={() => setLoggedIn(false)}
          >
            👤 Public Visitor ($_SESSION empty)
          </button>
          <button
            type="button"
            className="gp-chip-btn"
            aria-pressed={loggedIn}
            onClick={() => setLoggedIn(true)}
          >
            🪪 Staff Logged In (staff / abc123)
          </button>
        </div>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
          Active page: <code>$current_page = "{activeFile}";</code>
        </span>
      </div>

      {/* Live Mini Browser + $_SESSION Inspector */}
      <div className="gp-sim-grid" aria-live="polite">
        <div className="gp-browser">
          <div className="gp-browser-bar">
            <span className="gp-browser-dots" aria-hidden="true"><i /><i /><i /></span>
            <span>http://localhost/gutherie-plantation/{activeFile}</span>
          </div>

          {/* Mock shared includes/header.php */}
          <div className="gp-mock-header">
            <span className="gp-mock-brand">🌴 Gutherie Plantation Sdn. Bhd.</span>
            {loggedIn ? (
              <span className="gp-mock-session staff">
                Welcome, Encik Farhan · Logout
              </span>
            ) : (
              <span className="gp-mock-session">Staff Login →</span>
            )}
          </div>
          <div className="gp-mock-nav">
            {SIM_PAGES.slice(0, 4).map((item) => (
              <span key={item.file} className={activeFile === item.file ? 'active' : ''}>
                {item.label}
              </span>
            ))}
          </div>

          {/* Mock Page Body */}
          <div className="gp-mock-body">
            {activeFile === 'index.php' && (
              <>
                <h4>Welcome to Gutherie Plantation</h4>
                <p style={{ margin: '0 0 8px' }}>
                  Loops <code>$why_sago</code> with <code>foreach</code> to print all 3 bullet reasons.
                </p>
                {loggedIn ? (
                  <p style={{ margin: 0, color: '#1e40af', fontWeight: 600 }}>
                    🪪 Staff Notice (if logged in): Welcome back, Encik Farhan — check Products for live staff pricing &amp; warehouse stock.
                  </p>
                ) : (
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>
                    Public view: displaying Mukah estate photo + welcome story.
                  </p>
                )}
              </>
            )}

            {activeFile === 'about-us.php' && (
              <>
                <h4>About Us — Our Estates</h4>
                <p style={{ margin: '0 0 8px' }}>
                  <code>foreach ($estates as $estate)</code> renders 4 rows + <code>if/elseif</code> tier badge:
                </p>
                <div style={{ fontSize: '12.5px', lineHeight: 1.8 }}>
                  <div>Ladang Igan — 14,000 t <span className="gp-mock-badge high">High Output</span></div>
                  <div>Ladang Oya — 9,000 t <span className="gp-mock-badge med">Medium Output</span></div>
                  {loggedIn && (
                    <div style={{ marginTop: '6px', color: '#1e40af', fontWeight: 600 }}>
                      🪪 Staff Summary Row: Total Annual Output = 31,700 tonnes across 5,400 ha
                    </div>
                  )}
                </div>
              </>
            )}

            {activeFile === 'our-products.php' && (
              <>
                <h4>Our Products</h4>
                <p style={{ margin: '0 0 8px' }}>
                  <code>foreach ($products as $product)</code> prints the catalogue table:
                </p>
                <div style={{ fontSize: '12.5px', lineHeight: 1.8 }}>
                  <div>
                    Sago Flour (1 kg) — RM 4.50
                    {loggedIn && <span className="gp-mock-badge staff">Staff RM 3.83 · 120 packs</span>}
                  </div>
                  <div>
                    Tebaloi (200 g) — RM 8.00
                    {loggedIn && <span className="gp-mock-badge med">Low Stock: 14 packs</span>}
                  </div>
                </div>
              </>
            )}

            {activeFile === 'join-us.php' && (
              <>
                <h4>Join Us — Vacancies &amp; Application</h4>
                <p style={{ margin: '0 0 8px' }}>
                  <code>foreach ($vacancies as $job)</code> renders the 4 openings. Submitting the <code>POST</code> form validates IC (12 digits) and echoes a safe summary card using <code>htmlspecialchars()</code>.
                </p>
                {loggedIn && (
                  <p style={{ margin: 0, color: '#1e40af', fontWeight: 600 }}>
                    🪪 HR Staff View: You are logged in as Encik Farhan (Mukah HQ).
                  </p>
                )}
              </>
            )}

            {activeFile === 'login.php' && (
              <>
                <h4>Staff Portal Login</h4>
                {loggedIn ? (
                  <p style={{ margin: 0, color: '#166534', fontWeight: 600 }}>
                    ✅ Credentials matched (<code>staff</code> / <code>abc123</code>)! Session saved and redirected to <code>index.php</code>.
                  </p>
                ) : (
                  <p style={{ margin: 0 }}>
                    Form submits via <code>POST</code>. Checks hardcoded credentials: username <code>staff</code> and password <code>abc123</code>. On failure, echoes an inline error alert.
                  </p>
                )}
              </>
            )}
          </div>

          <div className="gp-mock-footer">
            © 2027 Gutherie Plantation Sdn. Bhd. | Mukah, Sarawak | info@gutherieplantation.example
          </div>
        </div>

        {/* Live $_SESSION Inspector */}
        <div className="gp-session-inspector">
          <div className="gp-session-inspector-title">Server Memory · $_SESSION</div>
          <pre>
            {loggedIn
              ? `$_SESSION = [\n  'staff_name' => 'Encik Farhan',\n  'staff_role' => 'Estate Coordinator'\n];`
              : `$_SESSION = [];\n// Not logged in yet`}
          </pre>
          <div className="gp-session-inspector-title" style={{ marginTop: '4px' }}>
            What includes/header.php runs
          </div>
          <pre style={{ color: '#82aaff' }}>
            {loggedIn
              ? `if (isset($_SESSION['staff_name'])) {\n  echo "Welcome, " . htmlspecialchars($_SESSION['staff_name']);\n  // + Logout link\n}`
              : `if (isset($_SESSION['staff_name'])) {\n  // skipped (false)\n} else {\n  // shows "Staff Login"\n}`}
          </pre>
          <div className="gp-session-note">
            {loggedIn
              ? 'Click any other page button above — notice the header greeting stays alive automatically without passing anything in the URL!'
              : 'Click "Staff Logged In" to simulate submitting staff / abc123 on login.php.'}
          </div>
        </div>
      </div>
    </section>
  );
}
