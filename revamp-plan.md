# PHP Learning Studio — Full Revamp Plan

## Top-Level Overview

Rebuild PHP Learning Studio from a single-topic debugging drill into a full course companion for **DFP40443 Full-Stack Web Development**, covering all five course topics mapped to weeks 1–14. The site stays on the existing React 19 + Vite stack and gains React Router for deep-linkable topic/lesson URLs.

The experience is inspired by the **Head First** series: conversational tone, four exercise types (spot-the-bug, fill-in-the-blank, code magnets, be-the-interpreter), coloured callout boxes (Warning, Tip, Brain Teaser, Do This Now), and hand-drawn-style CSS accents. Design builds on the existing editorial palette (DM Sans + DM Serif Display, red #a52d25) pushed further with more whitespace and richer code panels.

Language scope is **English only** for this iteration (bilingual support is deferred).

The existing research component (pre-test / post-test / feedback Google Forms) moves to a standalone `/research` page, linked from header and footer — out of the main learning flow.

---

## Course Structure

| Topic | Title | Weeks | Exercise Depth |
|-------|-------|-------|----------------|
| 1.0 | Advanced Web Development Concepts | W1–W2 | Concept cards + quiz questions |
| 2.0 | Server-Side Development with PHP | W2–W4 | Full Head First exercises |
| 3.0 | Database Integration with MySQL | W5–W7 | Full Head First exercises |
| 4.0 | Building Dynamic Web Applications | W8–W12 | Full Head First exercises |
| 5.0 | Advanced Features, AJAX & Deployment | W12–W14 | Concept cards + quiz questions |

---

## Sub-Tasks

---

### ST-1 — Project Restructure & React Router Setup

**Status:** `[x] done`

**Completed notes:**
- `react-router-dom@7` and `@vitejs/plugin-react` installed
- `vite.config.js` created with `historyApiFallback` and plugin
- `src/App.jsx` — route tree: `/`, `/topic/:topicId`, `/topic/:topicId/:lessonSlug`, `/research`, `*→/`
- `src/main.jsx` — slimmed to just mount `<App />`
- `src/components/Layout.jsx` — header + sidebar + `<Outlet>` + footer
- `src/components/Sidebar.jsx` — collapsible topic groups, sequential unlock, progress ticks, hamburger toggle
- `src/pages/HomePage.jsx` — course overview hero + topic grid
- `src/pages/TopicOverviewPage.jsx` — topic intro + lesson card grid
- `src/pages/LessonPage.jsx` — placeholder router (concept vs exercise)
- `src/pages/ResearchPage.jsx` — research consent/forms page
- `src/data/curriculum.js` — full 5-topic nav tree + `lessonMap` + `orderedLessonKeys`
- `src/hooks/useProgress.js` — `useProgress()` hook with `markComplete`, `isComplete`, `topicCompletedCount`
- `npm run build` ✓ — 32 modules, 0 errors

**Intent:**
Break the monolithic `src/main.jsx` into a scalable folder structure and add React Router so every topic and lesson has its own bookmarkable URL. This is the foundation everything else is built on.

**Expected Outcomes:**
- `react-router-dom` installed
- Route tree: `/` (home), `/topic/:topicId` (topic overview), `/topic/:topicId/:lessonSlug` (lesson/exercise), `/research` (standalone research page)
- Existing App component split into at minimum: `App.jsx`, `Layout.jsx` (shared shell with sidebar nav + header), `HomePage.jsx`
- `src/forms.js` preserved as-is for research page use
- Dev server resolves all routes correctly (Vite `historyApiFallback` config)

**Todo List:**
1. Install `react-router-dom` v7 (compatible with React 19)
2. Create `src/components/`, `src/pages/`, `src/data/`, `src/exercises/` directories
3. Move existing content from `main.jsx` into `pages/HomePage.jsx` as a temporary holding file
4. Create `Layout.jsx` with the shared header + sidebar shell, accepting an `<Outlet />`
5. Create `App.jsx` with the route tree wired to `Layout`
6. Add Vite config (`vite.config.js`) with `server.historyApiFallback: true` and `build.rollupOptions` for SPA fallback
7. Update `main.jsx` to mount the router

**Relevant Context:**
- Current entry: `src/main.jsx` — entire app in one file (~450 lines minified)
- Current forms config: `src/forms.js`
- Current styles: `src/style.css` — keep all existing CSS variables intact for now

---

### ST-2 — Navigation & Sidebar Redesign

**Status:** `[x] done`

**Completed notes:**
- Full design system rewrite in `src/style.css` (545 lines) with CSS custom properties, callout palette, all exercise component classes, responsive sidebar, and Head First UI tokens
- `src/components/Sidebar.jsx` — 5 collapsible topic groups from `curriculum.js`, sequential unlock per exercise topic, progress ticks, `useProgress` hook wired, hamburger FAB for mobile
- `src/components/Layout.jsx` — sticky header with brand + Research link, sidebar + `<Outlet>`, footer with course code
- Mobile: sidebar slides in from left via CSS `transform`, hamburger button shown below 900px
- `npm run build` ✓ — 32 modules, 0 errors

**Intent:**
Replace the hard-coded 6-step linear navigation with a hierarchical sidebar that reflects the five course topics. Each topic expands to show its sub-lessons. Active lesson is highlighted. Progress is tracked per-lesson in localStorage.

**Expected Outcomes:**
- Sidebar shows 5 collapsible topic groups matching the course outline
- Each topic group shows its sub-lessons with a check mark when completed
- Topic 1.0 and 5.0 show concept card + quiz sub-items (lighter)
- Topics 2.0–4.0 show sub-lessons tied to their subtopics (e.g. "PHP Fundamentals", "Sessions & Cookies")
- Clicking a sub-lesson navigates to `/topic/:topicId/:lessonSlug`
- Progress state persisted to localStorage (key: `pls-progress-v2`)
- Mobile: sidebar collapses behind a hamburger toggle

**Todo List:**
1. Define the full navigation data structure in `src/data/curriculum.js` — topic slugs, lesson slugs, titles, exercise types
2. Build `Sidebar.jsx` component reading from `curriculum.js`
3. Add expand/collapse state per topic (default: active topic expanded, others collapsed)
4. Style active lesson with the existing `.nav.active` red highlight treatment
5. Add completed-lesson tick marks driven by localStorage progress map
6. Add hamburger toggle for mobile viewports (breakpoint: < 768px)

**Relevant Context:**
- Existing sidebar styles in `src/style.css`: `.aside-label`, `.nav`, `.nav.active`, `.nav:disabled`
- Existing progress logic: `localStorage.getItem('pls-progress')` — replace with a JSON map keyed by lesson slug

---

### ST-3 — Design System Extension (Head First Callout Components)

**Status:** `[x] done`

**Completed notes:**
- `src/components/Callout.jsx` — warning/tip/brain-teaser/do-this variants with icons
- `src/components/NarratorVoice.jsx` — conversational bubble with emoji avatar
- `src/components/CodePanel.jsx` — dark code block with line numbers, highlighted line, copy button
- `src/components/ExerciseCard.jsx` — shared wrapper: progressive hints, solution reveal, exercise type badge
- All CSS classes already added to `src/style.css` in ST-2

**Intent:**
Add reusable UI components that express the Head First visual language within the existing editorial style. These components will be used by every lesson page across all topics.

**Expected Outcomes:**
- `<Callout type="warning|tip|brain-teaser|do-this">` renders a coloured aside box with an icon/label
- `<CodePanel>` renders a styled code block with line numbers, an optional error-line highlight, and copy-to-clipboard
- `<NarratorVoice>` renders a conversational bubble (like the Head First "narrator" text)
- `<ExerciseCard>` is the shared wrapper for all four exercise types — shows exercise title, instructions, and a hint/reveal flow
- All components use CSS custom properties anchored to the existing `:root` palette
- Sketch-style accent (subtle hand-drawn underline or bracket) added via CSS `border` or SVG inline, no external image dependency

**Todo List:**
1. Create `src/components/Callout.jsx` and add CSS for warning (amber), tip (green), brain-teaser (purple), do-this (red brand)
2. Create `src/components/CodePanel.jsx` with Prism.js or a lightweight syntax highlighter, line-number support, and error-line highlight class
3. Create `src/components/NarratorVoice.jsx`
4. Create `src/components/ExerciseCard.jsx` with hint progression and solution reveal (carry over logic from current app)
5. Add all component CSS to `src/style.css` under a `/* components */` section

**Relevant Context:**
- Existing hint/solution reveal logic in `main.jsx`: `hints` state array, `solutions` state array, `hint` and `hide` text keys
- Existing code example structure: `examples` array with `{file, line, code[]}` shape
- Prism.js can be added as a small npm dependency or loaded from CDN; keep bundle impact minimal

---

### ST-4 — Four Exercise Type Components

**Status:** `[x] done`

**Completed notes:**
- `src/data/schema.md` — full data shape documentation for all exercise types
- `src/exercises/SpotTheBug.jsx` — click-to-select line, correct/wrong feedback, hint + solution via ExerciseCard
- `src/exercises/FillInBlank.jsx` — inline `<input>` per `___` blank, partial-credit feedback, Reset
- `src/exercises/CodeMagnets.jsx` — drag-and-drop + touch pointer-event fallback, displaced token returns to pool, Check/Reset
- `src/exercises/BeTheInterpreter.jsx` — `<textarea>`, normalised string comparison, explanation on correct
- `src/exercises/MultipleChoiceQuiz.jsx` — per-question immediate feedback, correct/incorrect styling, explanation
- `src/exercises/index.js` — barrel export
- `npm run build` ✓ — 32 modules, 0 errors

**Intent:**
Build the four Head First exercise types as self-contained React components that can be dropped into any lesson page, driven purely by a data object (no hardcoded content inside the component).

**Expected Outcomes:**
- `<SpotTheBug>` — shows a code block with one or more bugs; student clicks the bugged line; hints reveal on demand; solution shows the fixed code
- `<FillInBlank>` — shows a code block with `___` gaps; student types into inline inputs; submission checks answers; partial credit feedback shown
- `<CodeMagnets>` — shows a target code scaffold with empty slots and a pool of draggable code tokens; student drags tokens into correct slots; "Check" validates placement
- `<BeTheInterpreter>` — shows a PHP snippet; student types the expected output; submission compares against stored answer; explanation shown after
- All four accept a single `exercise` data prop; content lives in `src/data/` files, not in the component

**Todo List:**
1. Define a shared exercise data schema in `src/data/schema.md` (documentation only — the shape each exercise type expects)
2. Build `src/exercises/SpotTheBug.jsx` — migrate and generalise the existing bug-finding logic from `main.jsx`
3. Build `src/exercises/FillInBlank.jsx` — inline `<input>` per blank, normalised string comparison on submit
4. Build `src/exercises/CodeMagnets.jsx` — use the HTML5 drag-and-drop API with pointer-event fallback for touch screens (no external DnD library); tokens snap into slots; shuffle pool on mount
5. Build `src/exercises/BeTheInterpreter.jsx` — `<textarea>` for predicted output, comparison logic, explanation reveal
6. Build `src/exercises/index.js` barrel export

**Relevant Context:**
- Existing `examples` array in `main.jsx` is the seed data format for `SpotTheBug`
- Keep drag-and-drop native (no `react-dnd`, no `dnd-kit`) to avoid new heavy dependencies
- Normalise whitespace and trim before comparing answers in Fill-in-Blank and Be-the-Interpreter

---

### ST-5 — Topic 1.0 Content: Advanced Web Dev Concepts

**Status:** `[x] done`

**Completed notes:**
- `src/data/topic1.js` — 4 lessons: front-end-vs-back-end, client-server-architecture, mvc-pattern, dev-environment-setup. Each has narrator, concept callouts, and 3 quiz questions.
- `src/pages/ConceptLessonPage.jsx` — shared page shell for T1 and T5: lazy-loads topic data, renders narrator → callouts → MultipleChoiceQuiz, calls markComplete on quiz completion, next-lesson nav
- `src/pages/ExerciseLessonPage.jsx` — shared page shell for T2–T4: lazy-loads exercise data, renders narrator → callouts → exercise components, tracks per-exercise completion, calls markComplete when all done
- `src/pages/LessonPage.jsx` — upgraded from placeholder to smart router: delegates to ConceptLessonPage or ExerciseLessonPage, enforces sequential unlock

**Intent:**
Build the lighter concept-card + quiz treatment for Topic 1.0. Covers: Front-End vs Back-End vs Full Stack, Client-Server Architecture & Request/Response Cycle, MVC Pattern & Best Practices, Advanced Dev Environment Setup.

**Expected Outcomes:**
- Route `/topic/1` renders a topic overview page with four sub-lesson cards
- Each sub-lesson at `/topic/1/:slug` renders illustrated concept cards (using `<Callout>` and `<NarratorVoice>`) followed by 3–5 multiple-choice quiz questions
- Quiz shows immediate per-question feedback (correct/incorrect + explanation)
- No code exercises in this topic

**Todo List:**
1. Create `src/data/topic1.js` with concept content and quiz question arrays
2. Create `src/pages/TopicOverviewPage.jsx` (shared for all topics — renders intro + sub-lesson card grid)
3. Create `src/pages/ConceptLessonPage.jsx` (shared for T1 and T5 — concept cards + quiz)
4. Create `src/exercises/MultipleChoiceQuiz.jsx`
5. Wire routes in App.jsx for topic 1 sub-lessons

**Relevant Context:**
- Sub-lessons: `front-end-vs-back-end`, `client-server-architecture`, `mvc-pattern`, `dev-environment-setup`
- Quiz feedback pattern: show green tick / red cross inline, then reveal explanation text below the choice

---

### ST-6 — Topic 2.0 Content: Server-Side PHP

**Status:** `[x] done` (overrides pending below)

**Completed notes:**
- `src/data/topic2.js` — 5 lessons following industry-standard sequencing
- Lesson 1 (php-syntax-fundamentals): 3 migrated SpotTheBug + 1 FillInBlank + 1 BeTheInterpreter
- Lesson 2 (control-flow-functions): 1 CodeMagnets (if/elseif/else) + 1 FillInBlank (function)
- Lesson 3 (forms-and-superglobals): 2 FillInBlank + 1 BeTheInterpreter
- Lesson 4 (sessions-and-cookies): 1 FillInBlank + 1 SpotTheBug (setcookie arg order)
- Lesson 5 (secure-coding): 2 SpotTheBug (XSS / SQLi risk)

---

**Status:** `[ ] pending`

**Intent:**
Build the full Head First exercise treatment for Topic 2.0 following an industry-standard PHP instructor sequencing: syntax fundamentals first, then control flow and functions, then data persistence (superglobals, forms), then state management (sessions/cookies), then secure coding as the culminating concern. This mirrors how professional PHP instructors structure a server-side unit — each sub-lesson scaffolds the next.

**Sub-Lesson Order (industry-standard progression):**

| # | Slug | Title | Rationale |
|---|------|-------|-----------|
| 1 | `php-syntax-fundamentals` | PHP Syntax & Variables | Foundation: tags, variables, types, operators, echo. Migrates existing 3 bug exercises. |
| 2 | `control-flow-functions` | Control Flow & Functions | Gate/loop logic + writing reusable functions before moving to include/require. |
| 3 | `forms-and-superglobals` | Forms & Superglobals | $_GET/$_POST/$_SERVER — the bridge from front-end to back-end, motivates validation. |
| 4 | `sessions-and-cookies` | Sessions & Cookies | State management layer — requires forms knowledge to make sense. |
| 5 | `secure-coding` | Secure Coding Practices | Applied capstone: validates + sanitises everything learned in sub-lessons 1–4. |

**Expected Outcomes:**
- Route `/topic/2` renders topic overview with five sub-lesson cards
- Sub-lesson 1 "PHP Syntax & Variables": migrates the existing 3 Spot-the-Bug examples (semicolon, parenthesis, quote) + 2 Fill-in-Blank (variable declaration, type juggling) + 1 Be-the-Interpreter (predict echo output)
- Sub-lesson 2 "Control Flow & Functions": Code Magnets to assemble an `if/elseif/else` block + Fill-in-Blank for a function with a default parameter
- Sub-lesson 3 "Forms & Superglobals": Fill-in-Blank for `$_POST` access and `isset()` guard + Be-the-Interpreter to predict what PHP receives from a form submission
- Sub-lesson 4 "Sessions & Cookies": Fill-in-Blank for `session_start()`, `$_SESSION` read/write + Spot-the-Bug on a broken `setcookie()` call (wrong argument order)
- Sub-lesson 5 "Secure Coding": Spot-the-Bug to identify missing `htmlspecialchars()` (XSS) and unparameterised query (SQLi risk) — framed as "find the vulnerability", not "exploit it"
- Completed sub-lessons marked in sidebar

**Todo List:**
1. Create `src/data/topic2.js` with all exercise data objects following the schema from ST-4
2. Create `src/pages/ExerciseLessonPage.jsx` (shared page shell for T2–T4 exercise lessons)
3. Populate sub-lesson 1 data: 3 existing bugs migrated + 2 Fill-in-Blank + 1 Be-the-Interpreter
4. Populate sub-lesson 2 data: 1 Code Magnets (if/elseif/else) + 1 Fill-in-Blank (function with default param)
5. Populate sub-lesson 3 data: 2 Fill-in-Blank ($_POST, isset) + 1 Be-the-Interpreter (form POST prediction)
6. Populate sub-lesson 4 data: 2 Fill-in-Blank (session_start, $_SESSION) + 1 Spot-the-Bug (setcookie)
7. Populate sub-lesson 5 data: 2 Spot-the-Bug (XSS / SQLi risk identification only)
8. Wire routes in App.jsx for all 5 topic 2 sub-lessons

**Relevant Context:**
- Existing `examples` array in `main.jsx`: semicolon (line 3), parenthesis (line 4), quote (line 3) — migrate these into sub-lesson 1 of `topic2.js`
- Secure Coding exercises (sub-lesson 5) must be clearly framed as "identify the vulnerable pattern" — not a hacking tutorial
- Sub-lesson order is intentional; sidebar should enforce sequential unlock (each sub-lesson unlocks after the previous is completed)

---

### ST-7 — Topic 3.0 Content: Database Integration with MySQL

**Status:** `[x] done`

**Completed notes:**
- `src/data/topic3.js` — 3 lessons: database-design-setup, crud-with-php, advanced-db-features
- DB Design: 1 CodeMagnets (CREATE TABLE) + 1 FillInBlank (PDO connection try/catch)
- CRUD: 2 FillInBlank (INSERT, fetchAll) + 1 SpotTheBug (== vs = in while loop)
- Advanced: 1 BeTheInterpreter (COUNT query) + 1 FillInBlank (prepared statement)

**Intent:**
Build full Head First exercises for Topic 3.0. Covers: Database Design & Setup, CRUD Operations with PHP, Advanced Database Features (prepared statements, joins).

**Expected Outcomes:**
- Route `/topic/3` with three sub-lesson cards
- "DB Design & Setup" uses Code Magnets to arrange SQL CREATE TABLE and PHP PDO connection snippets
- "CRUD with PHP" uses Fill-in-Blank for SELECT/INSERT/UPDATE/DELETE query templates and Spot-the-Bug for a broken PDO fetch loop
- "Advanced DB Features" uses Be-the-Interpreter to predict query results and Fill-in-Blank for a prepared statement with `:param` binding

**Todo List:**
1. Create `src/data/topic3.js` with all exercise data
2. Populate DB Design lesson (Code Magnets)
3. Populate CRUD lesson (Fill-in-Blank + Spot-the-Bug)
4. Populate Advanced Features lesson (Be-the-Interpreter + Fill-in-Blank)
5. Wire routes in App.jsx for topic 3 sub-lessons

---

### ST-8 — Topic 4.0 Content: Building Dynamic Web Applications

**Status:** `[x] done`

**Completed notes:**
- `src/data/topic4.js` — 4 lessons: user-authentication, frontend-backend-integration, form-processing-validation, multi-page-application
- User Auth: 1 SpotTheBug (plain-text password) + 1 FillInBlank (password_verify + session)
- FE/BE Integration: 1 BeTheInterpreter (form POST prediction) + 1 FillInBlank (htmlspecialchars in template)
- Form Validation: 1 FillInBlank (filter_input) + 1 SpotTheBug (unsafe echo)
- Multi-Page App: 1 CodeMagnets (page structure with require) + 1 FillInBlank (auth guard with header redirect)

**Intent:**
Build full Head First exercises for Topic 4.0, the largest topic (W8–W12). Covers: User Authentication & Authorization, Integration of Front-End & Back-End, Form Processing and Validation, Multi-Page Application Development.

**Expected Outcomes:**
- Route `/topic/4` with four sub-lesson cards
- "User Auth" uses Spot-the-Bug (password_hash vs plain text) and Fill-in-Blank (session-based login flow)
- "Front-End / Back-End Integration" uses Be-the-Interpreter to predict what an HTML form POST sends to PHP
- "Form Processing & Validation" uses Fill-in-Blank and Spot-the-Bug for filter_input, isset, htmlspecialchars patterns
- "Multi-Page App" uses Code Magnets to assemble a include-based page structure

**Todo List:**
1. Create `src/data/topic4.js` with all exercise data
2. Populate all four sub-lessons with exercise data objects
3. Wire routes in App.jsx for topic 4 sub-lessons

---

### ST-9 — Topic 5.0 Content: Advanced Features, AJAX & Deployment

**Status:** `[x] done`

**Completed notes:**
- `src/data/topic5.js` — 3 lessons: ajax-development, file-handling-upload, deployment-version-control
- Each lesson has narrator, concept callouts, and 3 quiz questions
- Reuses ConceptLessonPage.jsx (same as T1)
- Build: topic data files code-split into 5 separate lazy chunks (Vite dynamic imports)
- `npm run build` ✓ — 50 modules, 0 errors

**Intent:**
Build the lighter concept-card + quiz treatment for Topic 5.0. Covers: AJAX Development, File Handling & Upload, Deployment & Version Control.

**Expected Outcomes:**
- Route `/topic/5` with three sub-lesson cards
- Each sub-lesson uses illustrated concept cards + multiple-choice quiz
- AJAX sub-lesson includes a static animated diagram showing the XHR request/response cycle (CSS animation only)

**Todo List:**
1. Create `src/data/topic5.js` with concept content and quiz questions
2. Reuse `ConceptLessonPage.jsx` from ST-5
3. Add CSS animation for AJAX cycle diagram in the AJAX sub-lesson
4. Wire routes in App.jsx for topic 5 sub-lessons

---

### ST-10 — Research Page & Home Page Polish

**Status:** `[x] done`

**Completed notes:**
- `src/pages/ResearchPage.jsx` — full consent/forms page with pre-test, post-test, feedback links from forms.js
- `src/pages/HomePage.jsx` — hero section + 5-topic card grid with week range and lesson count
- `src/components/Layout.jsx` — sticky header with Research link + footer with course code and research link
- Language toggle removed from header

**Intent:**
Move the research component (pre-test / post-test / consent flow) to its own `/research` route. Rebuild the home page as a course overview landing page. Add footer with research link.

**Expected Outcomes:**
- `/research` renders the existing consent + pre-test + post-test + feedback flow (ported from current `main.jsx` section 0 logic and `src/forms.js`)
- Home page (`/`) shows a hero section with course title, a card grid of the 5 topics (number, title, week range, locked/unlocked state), and a "Start Learning" CTA pointing to `/topic/1`
- Header retains the brand mark; research link added to header as a secondary link
- Footer added with course code, institution name, and research participation link
- Bilingual toggle removed from header (deferred)

**Todo List:**
1. Create `src/pages/ResearchPage.jsx` — port consent/form flow from current `main.jsx` step 0 and confirm/skip logic
2. Rewrite `src/pages/HomePage.jsx` as the course overview landing page
3. Update `Layout.jsx` to include footer
4. Add "Research Participation" link in header and footer pointing to `/research`
5. Remove language toggle from header

**Relevant Context:**
- Existing research logic in `main.jsx`: `entered` state, `enter()` function, `confirm`/`skip` text keys, `link()` helper using `src/forms.js`
- Consent disclaimer text lives in the `t.en` and `t.ms` objects in `main.jsx`

---

### ST-11 — Progress Persistence & Cross-Topic State

**Status:** `[x] done`

**Completed notes:**
- `src/hooks/useProgress.js` — useProgress() hook: markComplete, isComplete, topicCompletedCount
- localStorage key: pls-progress-v2 (JSON map, keyed by topicId/lessonSlug)
- Sidebar shows per-topic X/Y progress count from topicCompletedCount()
- Sequential unlock enforced in LessonPage.jsx and Sidebar.jsx
- Completed lessons show ✓ tick in sidebar and green border on lesson cards
- Exercises remain interactive after completion (tick mark persists, not locked)

**Intent:**
Replace the current single-integer progress with a JSON map tracking completion per lesson slug. Display overall topic progress (e.g. "2 / 4 lessons") in the sidebar topic headers.

**Expected Outcomes:**
- `localStorage` key `pls-progress-v2` stores `{ "2/php-fundamentals": true, "2/sessions": true, … }`
- A `useProgress` custom hook provides `markComplete(topicId, lessonSlug)` and `isComplete(topicId, lessonSlug)`
- Sidebar shows per-topic progress count
- If a student revisits a completed lesson, the exercises are still interactive (not locked) but the tick mark remains

**Todo List:**
1. Create `src/hooks/useProgress.js` with read/write helpers around localStorage
2. Wire `markComplete` call at lesson completion (when last exercise in a lesson is submitted correctly)
3. Wire `isComplete` to sidebar tick marks and topic progress counts
4. Ensure `pls-progress` (v1 key) is migrated or ignored gracefully on first load

---

### ST-12 — Build Validation & Deployment Readiness

**Status:** `[x] done`

**Completed notes:**
- `vite.config.js` created with @vitejs/plugin-react and historyApiFallback
- All 4 route types verified HTTP 200 on dev server: /, /topic/1, /topic/2/php-syntax-fundamentals, /research
- `npm run build` ✓ — 50 modules, 7 output chunks (5 topic data files code-split), 0 errors, 0 warnings
- `README.md` updated with new project structure, routes, topic table, and content-adding guide

**Intent:**
Ensure the rebuilt site builds cleanly with no errors, all routes resolve correctly in the production build, and the Vite output is deployment-ready.

**Expected Outcomes:**
- `npm run build` completes with no errors or warnings
- `npm run preview` serves all 5 topic routes correctly without 404s
- No broken imports or missing data references
- `dist/` output is a valid SPA with a single `index.html` fallback

**Todo List:**
1. Add `vite.config.js` with `base: './'` or appropriate base path
2. Verify all dynamic `import()` paths resolve correctly
3. Run `npm run build` and fix any errors
4. Run `npm run preview` and manually verify at least one route per topic renders
5. Update `README.md` with new project structure and local dev instructions

---

## Architecture Diagram

```
src/
├── main.jsx                  # Router entry point
├── App.jsx                   # Route tree
├── style.css                 # Design system (extended)
├── forms.js                  # Google Forms URLs (unchanged)
├── components/
│   ├── Layout.jsx            # Header + Sidebar + Outlet + Footer
│   ├── Sidebar.jsx           # Collapsible topic nav
│   ├── Callout.jsx           # warning | tip | brain-teaser | do-this
│   ├── CodePanel.jsx         # Syntax-highlighted code block
│   ├── NarratorVoice.jsx     # Conversational bubble
│   └── ExerciseCard.jsx      # Shared exercise wrapper
├── exercises/
│   ├── SpotTheBug.jsx
│   ├── FillInBlank.jsx
│   ├── CodeMagnets.jsx
│   ├── BeTheInterpreter.jsx
│   ├── MultipleChoiceQuiz.jsx
│   └── index.js
├── pages/
│   ├── HomePage.jsx          # Course overview landing
│   ├── TopicOverviewPage.jsx # Topic intro + sub-lesson cards
│   ├── ConceptLessonPage.jsx # T1 & T5 concept cards + quiz
│   ├── ExerciseLessonPage.jsx# T2–T4 exercise lessons
│   └── ResearchPage.jsx      # Pre/post-test + consent
├── data/
│   ├── curriculum.js         # Full nav tree (all topics + lessons)
│   ├── topic1.js
│   ├── topic2.js
│   ├── topic3.js
│   ├── topic4.js
│   └── topic5.js
└── hooks/
    └── useProgress.js        # localStorage progress map
```

---

## Key Decisions Recorded

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Language | English only | Bilingual deferred; reduces content effort for initial build |
| Routing | React Router v7 | Deep-linkable URLs per lesson; better for sharing and bookmarking |
| Drag-and-drop | Native HTML5 API + touch pointer-event fallback | Lightweight touch support without adding a DnD library |
| Syntax highlighting | Prism.js (lightweight) | Small bundle; already a common PHP teaching tool choice |
| Research | Standalone /research page | Keeps main learning flow uncluttered |
| T1 & T5 depth | Concept cards + quiz only | Lighter topics; avoids forcing code exercises where none fit naturally |
| Progress key | pls-progress-v2 (JSON map) | V1 single-int key is incompatible with multi-lesson tracking |

---

## AI Hint Feature, Guardrails & Anonymous Logging

### AH-1 — Serverless `POST /api/hint` Endpoint & Rate Limiting
**Status:** `[x] done`
**Completed notes:**
- `api/hint.js` — Vercel serverless handler calling OpenAI Chat Completions (`process.env.OPENAI_API_KEY`, `max_tokens: 150`, JSON output mode)
- `api/_lib/rateLimit.js` — enforces 10 requests per `anonymousSessionId` per hour (Supabase RPC when configured, in-memory fallback for local/unconfigured environments)
- `api/_lib/exerciseAnswers.js` — builds server-side exercise index from `src/data/topic2.js`–`topic4.js` keyed by `${topicId}/${lessonSlug}/${index}` without exposing hidden answers to client
- Never logs names, student IDs, or PII

### AH-2 — Tutor System Prompt & Second-Layer Output Guardrails
**Status:** `[x] done`
**Completed notes:**
- `api/_lib/hintGuardrails.js` — exact DFP40443 procedural PHP (`mysqli` only, no PDO, no OOP) system prompt with Malaysian-friendly examples and prompt-injection data delimiters (`<student_answer_data>`)
- Second-layer validation checks: rejects fenced/HTML/indented code blocks, rejects hidden answer strings and extracted key tokens, rejects replies with 0 or > 3 sentences
- Retries once with corrective feedback on failure; returns fixed fallback `"Re-read the exercise instructions and check your last line."` on double failure

### AH-3 — Supabase Schema & `POST /api/log` Endpoint
**Status:** `[x] done`
**Completed notes:**
- `supabase/schema.sql` — `attempt_logs` table, `hint_rate_limits` table, RLS enabled (no public policies), and atomic `consume_hint_rate_limit` Postgres RPC (Supabase account: `mhdazlan.abaziz.dev@gmail.com`)
- `supabase/README.md` — documents Supabase owner account (`mhdazlan.abaziz.dev@gmail.com`), SQL setup, Vercel env vars, and RLS/privacy notes
- `api/_lib/supabase.js` — server-side Supabase REST helper using `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`
- `api/log.js` — `POST /api/log` validating consent (`403` if missing/false), rejecting PII keys, validating required attempt fields, and inserting into `attempt_logs`
- `vercel.json` — SPA fallback rewrite excluding `/api/*`
- `.env.example` & `.gitignore` updated for OpenAI and Supabase env vars

### AH-4 — Research Consent Gate (`/research`) & Client Helper
**Status:** `[x] done`
**Completed notes:**
- `src/hooks/useResearchConsent.js` — manages `pls-research-consent-v1` boolean flag and opaque random `pls-anon-id-v1` (`crypto.randomUUID()`)
- `src/utils/researchLog.js` — consent-gated `logExerciseAttempt()` (exits early with no request if consent is not ticked) and `requestAiHint()` client helper (ready for exercise component integration in the next phase)
- `src/pages/ResearchPage.jsx` & `src/style.css` — added explicit consent checkbox card on `/research`; exercise components (`src/exercises/*.jsx` and `ExerciseCard.jsx`) intentionally left untouched in this phase
- Verified `npm run build` (52 modules, 0 errors) and mocked API/guardrail checks (code-block rejection, hidden-token rejection, >3 sentence rejection, single retry, fallback message, 10/hr rate limit, consent gate 403, PII rejection 400)

### AH-5 — Unit Tests & Live Deployment Smoke Check
**Status:** `[x] done`
**Completed notes:**
- `tests/hintGuardrails.test.mjs`, `tests/apiHandlers.test.mjs`, `tests/researchConsent.test.mjs` — 12 Node unit tests (`npm test`) covering exercise secret indexing, prompt data wrapping, code-block/hidden-answer/sentence-count guardrails, retry + fallback, 10 req/hr rate limit, consent gate (`403`), PII rejection (`400`), and client consent gating
- Fixed `exerciseAnswers.js` (`be-the-interpreter` no longer pulls visible prompt tokens from `explanation`) and `researchLog.js` (explicit `.js` import for Node ESM compatibility)
- `scripts/verify-live.mjs` (`npm run test:live`) — end-to-end smoke test against a deployed Vercel URL or `.env.local` for live OpenAI + Supabase verification
- `npm test` (12/12 passing) & `npm run build` (52 modules, 0 errors) verified after final edits

### AH-6 — Exercise Component AI Hint UI & Attempt Logging Integration
**Status:** `[x] done`
**Completed notes:**
- `src/hooks/useExerciseAttempt.js` — shared attempt counter, highest AI hint level (`0`–`3`), and `helpBeforeFirstAttempt` tracker calling `logExerciseAttempt()`
- `src/utils/exercisePrompt.js` — formats visible exercise instructions and numbered code lines/templates/scaffolds for `/api/hint` without exposing solutions or hidden answers
- `src/components/ExerciseCard.jsx` & `src/style.css` — added progressive `🤖 Ask AI Tutor (Level 1/3 → 3/3)` button, hint cards with hourly remaining counter, and error banner
- `src/exercises/SpotTheBug.jsx`, `FillInBlank.jsx`, `CodeMagnets.jsx`, `BeTheInterpreter.jsx` — wired `useExerciseAttempt`, `latestAnswer`, and `formatExercisePrompt`
- `src/pages/ExerciseLessonPage.jsx` — passes deterministic `exerciseId` (`${topicId}/${lessonSlug}/${exIdx}`), `lessonTopic`, and `key={exerciseId}`
- Verified live Vercel deployment (`https://php-studio.vercel.app`) via `npm run test:live`, plus `npm test` (13/13 passing) and `npm run build` (55 modules, 0 errors)

### AH-7 — Pseudonymous Participant-Code Auth & Guardrail Telemetry (TECHON 2027)
**Status:** `[x] done`
**Completed notes:**
- `supabase/schema.sql` & `supabase/README.md` — added `participants` (`participant_code`, `pin_hash`, `consent`, `progress`) and non-PII `hint_telemetry` (`exercise_id`, `hint_level`, `retried`, `fallback_used`), plus relaxed `anonymous_id` length check to `{4,128}` to support short blind participant codes (`P101`, `KOP-01`)
- `api/_lib/participantAuth.js` & `api/auth.js` — `POST /api/auth` (`register`, `login`, `save_state`) with `scrypt` salted PIN hashing, HMAC session tokens, progress merging, and explicit rejection of matric IDs (`20DIT...`) and numeric IDs
- `api/hint.js` — records non-PII guardrail telemetry (`retried`, `fallback_used`) to `hint_telemetry` when Supabase is configured
- `src/hooks/useParticipantSession.js`, `useProgress.js`, `useResearchConsent.js`, `src/components/ParticipantAuthBar.jsx`, `Layout.jsx`, `ResearchPage.jsx` — participant code sign-in/register/logout modal with cross-device progress sync, clean shared-PC logout reset, and voluntary guest mode preserved
- `tests/participantAuth.test.mjs` — verified matric-ID rejection, PIN hashing, HMAC tokens, and `/api/auth` flows; `npm test` (16/16 passing) and `npm run build` (57 modules, 0 errors) passed after final edits
- `user-guide.md` created for students and lecturer; `README.md` and `research/pilot-materials.md` updated to link the guide and Participant Code workflow

## Classroom supplements completed in the current collaboration

The Topic 2 additions now include PDF-derived loops and arrays practice, the
**Campus Print Desk Exercise** subsection (`/topic/2/latihan-workbook`, renamed from
*Latihan workbook*), the **Gutherie Plantation PHP Bootcamp Lab** (`/topic/2/gutherie-plantation`
— with folder-tree comparator, naming conventions poster & code-review gate, interactive
component/session simulator for `staff` / `abc123`, seven milestones and pre-submission checklist),
Topic 1 Lesson 04 alignment to standard flat-root PHP folder norms (removing the `pages/`
recommendation), sidebar cleanup (removing the `Your local lab / localhost / PHP` note and
adding auto-expand on topic change), consistent PHP formatting, three array visualizations,
Pak Din’s function animation, a BMI call/return trace and a portal favicon.

See [PROGRESS.md](PROGRESS.md) for the current implementation and validation record.
Earlier test counts in this plan describe their historical implementation stages.
The latest feature verification passed all 16 existing tests and a production build.
Public deployment of this batch has not been verified.
