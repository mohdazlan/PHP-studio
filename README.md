# PHP Learning Studio

A Head First-inspired interactive learning companion for **DFP40443 Full-Stack Web Development**.

Covers all five course topics (Weeks 1–14) with four exercise types: Spot the Bug, Fill in the Blank, Code Magnets, and Be the Interpreter.

> **Theme:** Core exercises follow a Student Management System portal. Supplementary classroom activities use familiar Malaysian settings including a kenduri, kedai runcit, warung and fictional clinic.

## Quick start

```bash
git clone https://github.com/mohdazlan/PHP-studio.git
cd PHP-studio
npm ci
```

From the repository root, run the unit tests and check the public production deployment:

```bash
npm test
npm run test:live -- https://php-studio.vercel.app
```

The unit tests run locally. The live test uses the deployment's credentials to request a hint, verify the consent gate, and insert one synthetic `smoke_verify_*` row into Supabase.

### Local development

```bash
npm run dev        # http://localhost:5173
npm run build      # Production build → dist/
npm run preview    # Preview production build
```

## Project structure

```
src/
├── App.jsx                    # Route tree (React Router v7)
├── main.jsx                   # Entry point
├── style.css                  # Design system (CSS custom properties)
├── forms.js                   # Google Forms URLs (research)
├── components/
│   ├── Layout.jsx             # Header + Sidebar + Outlet + Footer
│   ├── Sidebar.jsx            # Collapsible topic nav with progress
│   ├── Callout.jsx            # warning | tip | brain-teaser | do-this
│   ├── CodePanel.jsx          # Dark code block with line numbers
│   ├── NarratorVoice.jsx      # Head First narrator bubble
│   ├── ExerciseCard.jsx       # Shared exercise wrapper (static + AI hints)
│   ├── GutherieVisuals.jsx    # Folder comparator, naming gate & session simulator
│   └── ParticipantAuthBar.jsx # Anonymous participant code login/logout modal
├── exercises/
│   ├── SpotTheBug.jsx         # Click-the-buggy-line exercise
│   ├── FillInBlank.jsx        # Inline input blanks in code
│   ├── CodeMagnets.jsx        # Drag-and-drop tokens (touch-friendly)
│   ├── BeTheInterpreter.jsx   # Predict PHP output
│   ├── MultipleChoiceQuiz.jsx # Concept lesson quiz
│   └── index.js               # Barrel export
├── pages/
│   ├── HomePage.jsx           # Course overview landing
│   ├── TopicOverviewPage.jsx  # Topic intro + lesson cards
│   ├── ConceptLessonPage.jsx  # T1 & T5 (concept + quiz)
│   ├── ExerciseLessonPage.jsx # T2–T4 (Head First exercises)
│   ├── LessonPage.jsx         # Smart router (concept vs exercise)
│   ├── LatihanWorkbookPage.jsx # Campus Print Desk Exercise (10-step workbook)
│   ├── GutheriePlantationPage.jsx # Gutherie Plantation PHP Bootcamp Lab
│   └── ResearchPage.jsx       # Voluntary research participation
├── data/
│   ├── curriculum.js          # Full 5-topic navigation tree
│   ├── schema.md              # Exercise data shape documentation
│   ├── topic1.js              # T1 concept + quiz content
│   ├── topic2.js              # T2 PHP exercise content
│   ├── topic3.js              # T3 MySQL exercise content
│   ├── topic4.js              # T4 Dynamic app exercise content
│   └── topic5.js              # T5 concept + quiz content
├── hooks/
│   ├── useProgress.js         # localStorage + participant progress sync
│   ├── useResearchConsent.js  # Opt-in consent + participant/anonymous ID
│   ├── useParticipantSession.js # Participant code + PIN auth state
│   └── useExerciseAttempt.js  # Attempt count, hint level & logging hook
└── utils/
    ├── exercisePrompt.js      # Numbered visible prompt formatter for AI hints
    └── researchLog.js         # Consent-gated /api/log + /api/hint helpers

api/
├── auth.js                    # Vercel POST /api/auth (participant code + PIN)
├── hint.js                    # Vercel POST /api/hint (OpenAI + guardrails + telemetry)
├── log.js                     # Vercel POST /api/log (consent-gated Supabase insert)
└── _lib/
    ├── exerciseAnswers.js     # Server-side exercise secret token index
    ├── hintGuardrails.js      # System prompt + second-layer validator + fallback
    ├── participantAuth.js     # Participant code validation, scrypt PIN & HMAC tokens
    ├── rateLimit.js           # 10 req/hr per anonymous ID limiter
    └── supabase.js            # Server-side Supabase REST client

supabase/
├── README.md                  # Supabase project account & setup notes
└── schema.sql                 # attempt_logs, hint_rate_limits, participants & hint_telemetry
```

## AI Hint & Anonymous Research Logging (Vercel + OpenAI + Supabase)

See [user-guide.md](user-guide.md) for full student & lecturer instructions (Participant Code login/logout, AI Tutor usage, and Supabase analytics queries).

1. Sign in to Supabase (`mhdazlan.abaziz.dev@gmail.com`) and run `supabase/schema.sql` in the SQL Editor (see `supabase/README.md`).
2. Copy `.env.example` values into Vercel Environment Variables (`OPENAI_API_KEY`, `OPENAI_MODEL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`).
3. Nothing is logged to `attempt_logs` unless the student explicitly ticks the consent checkbox on `/research`. Names and student IDs are never collected or logged.
4. Run unit tests (`npm test`) or verify your live Vercel + OpenAI + Supabase deployment (`npm run test:live -- https://your-app.vercel.app`).

## Routes

| Path | Page |
|------|------|
| `/` | Course overview home |
| `/topic/:topicId` | Topic overview |
| `/topic/:topicId/:lessonSlug` | Lesson (concept or exercise) |
| `/research` | Research participation (pre/post-test) |

## Course topics

| # | Topic | Weeks | Type |
|---|-------|-------|------|
| 1.0 | Advanced Web Development Concepts | W1–W2 | Concept + Quiz |
| 2.0 | Server-Side Development with PHP | W2–W4 | Head First Exercises |
| 3.0 | Database Integration with MySQL | W5–W7 | Head First Exercises |
| 4.0 | Building Dynamic Web Applications | W8–W12 | Head First Exercises |
| 5.0 | Advanced Features, AJAX & Deployment | W12–W14 | Concept + Quiz |

## Topic 2.0 — Lessons

| # | Slug | Title |
|---|------|-------|
| 1 | `php-syntax-fundamentals` | PHP Syntax & Variables |
| 2 | `control-flow-functions` | Control Flow & Loops |
| 3 | `functions` | Functions, Arguments & Return Values |
| 4 | `arrays` | Arrays — Numeric, Associative & Multidimensional |
| 5 | `forms-and-superglobals` | Forms & Superglobals |
| 6 | `modular-coding-and-reusability` | Modular Coding & Reusability (60-minute XAMPP workshop) |
| 7 | `sessions-and-cookies` | Sessions & Cookies |
| 8 | `secure-coding` | Secure Coding Practices |

> Lessons 3 & 4 (`functions`, `arrays`) were added 2026-12-11 with full SMS-themed exercises. Classroom supplements also use everyday Malaysian settings.

## Adding content

Exercise data lives in `src/data/topic*.js`. See `src/data/schema.md` for the data shape each exercise type expects. No changes to exercise components are needed to add new exercises — just add objects to the `exercises` array in the lesson.

## Code conventions

- All PHP in exercises uses **procedural style** — no PDO, no OOP
- Database exercises use `mysqli_*` functions only
- Variable names: `$snake_case`; function names: `snake_case()`; file/folder names: `lowercase-with-hyphens`
- Core exercises use the Student Management System portal. Classroom supplements may use familiar local settings.
- Display PHP scripts in dark monospace code blocks and inline expressions in semantic code elements. Follow [the authoring schema](src/data/schema.md).

The modular coding workshop starter lives in `labs/marks-workshop/`. After editing its files, rebuild the student download from the repository root with `(cd labs && zip -FS -X -r ../public/labs/marks-workshop.zip marks-workshop -x "*/.*")`.

## Teaching approach

Design new PHP lessons for students with average prior experience who learn best through pictures. Start with a labelled diagram, a small hard-coded example and its visible output. Introduce one change at a time before asking students to apply the idea in a practical lab.

## Classroom supplements and animations

| Lesson | Added content |
|---|---|
| Control Flow & Loops | Predict–run–explain practice for for, while and foreach, plus class marks |
| Arrays | Kenduri indexed trace, associative stock animation, multidimensional student-results trace, four scenarios and three extensions |
| Functions | Pak Din argument/return/echo animation and BMI call/return arrows linked to active PHP lines |
| Campus Print Desk Exercise | Separate ten-exercise Campus Print Desk subsection at `/topic/2/latihan-workbook` |
| Gutherie Plantation PHP Bootcamp Lab | Multi-page procedural PHP lab at `/topic/2/gutherie-plantation` with folder-tree comparator (no `pages/`), naming rules poster & code-review gate, interactive component/session simulator (`staff` / `abc123`), 7 milestones and pre-submission checklist (also cross-linked from Topic 1 Lesson 04) |

The Arrays animations appear below the lesson title in indexed, associative and
multidimensional order. Their anchors are `#indexed-array`, `#associative-array` and
`#multidimensional-array`. Both **Campus Print Desk Exercise** and **Gutherie Plantation PHP Bootcamp Lab** are available from the Topic 2 overview and sidebar (and the Gutherie Plantation lab is cross-linked from Topic 1 Lesson 04, which enforces flat-root PHP pages + `includes/` + `data/` + `assets/` without a `pages/` subfolder).
The Campus Print Desk student PDF contains source pages 1–24, with the lecturer key retained in the original.

Teaching components live in `src/components/ClassroomPractice.jsx`, `KenduriTrace.jsx`,
`ArrayVisual.jsx`, `FunctionsWorkshop.jsx`, `WarungTrace.jsx`, `BmiTrace.jsx` and `GutherieVisuals.jsx`.
Standalone Three.js scenes and the locally bundled library/license live in public/visuals/.
The runnable BMI source lives in src/examples/klinik.php. The favicon is public/favicon.svg.

See [PROGRESS.md](PROGRESS.md) for the completed-work record, source materials and
verification status, and [user-guide.md](user-guide.md) for classroom instructions.
