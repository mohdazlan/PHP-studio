# PHP Learning Studio — User & Lecturer Guide

This guide explains how **students** and **lecturers** use **PHP Learning Studio** (`DFP40443 Full-Stack Web Development`), including the **AI Tutor hints**, **anonymous Participant Code login/logout**, and **TECHON 2027 research workflow**.

---

## Part 1 — Student Guide

### 1. Opening the App
- Open the portal link shared by your lecturer (for example `https://php-studio.vercel.app`).
- You can use every topic and exercise immediately as a **guest**, or sign in with an anonymous **Participant Code** so your lesson progress follows you across lab PCs and your personal laptop.

### 2. Optional: Participant Code Login & Logout
Using a Participant Code lets you keep your progress across devices without sharing your name or student ID.

**First time (registering your code):**
1. Click **Participant Login** in the top-right header.
2. Select the **New Code** tab.
3. Enter the blind **Participant Code** given by your lecturer (e.g., `P101` or `KOP-01`) and a **4–8 digit PIN** you can remember.
   - **Never enter your name or student matric ID** (codes like `20DIT24F2003` are automatically rejected).
4. Click **Save & Continue**.

**Returning on another device (or after logging out):**
1. Click **Participant Login** → **Sign In**.
2. Enter the same **Participant Code** and **PIN**.
3. Your completed lesson ticks and research consent setting will sync automatically.

**Important on shared lab PCs:**
- Click **Log out** in the top-right header before leaving the PC. Logging out clears local browser state on that machine while keeping your progress safely stored under your Participant Code.

### 3. Voluntary Research Participation (`/research`)
- Click **Research Participation** in the header or footer.
- Participation is **100% voluntary** and does **not** affect your DFP40443 course grade.
- If you agree to participate:
  1. Tick **"I consent to anonymous logging of my exercise attempts and hint usage for this research study."**
     - Nothing is logged to the research database unless this box is ticked.
     - Logged data contains only: your anonymous ID / Participant Code, exercise ID, attempt number, correct/incorrect, hint level used, whether help was requested before the first attempt, and timestamp.
  2. Complete the **Pre-Test** before starting the exercises, using the **same Participant Code** (not your name or matric ID).
  3. After finishing the lessons, complete the **Post-Test** using that same Participant Code.
  4. Complete the **Feedback Form** separately (this form does not ask for your Participant Code).

### 4. Working Through Lessons & Exercises
- **Topics 1.0 & 5.0** contain concept cards and a **Multiple-Choice Quiz**.
- **Topics 2.0, 3.0, and 4.0** contain hands-on **Head First exercises** (all lessons are currently accessible):
  - **Spot the Bug:** Click the line of PHP code that contains the error.
  - **Fill in the Blank:** Type the missing PHP keywords, variables, or `mysqli_*` function names, then click **Check answers**.
  - **Code Magnets:** Drag tokens from the pool into the empty slots, then click **Check**.
  - **Be the Interpreter:** Predict the exact output PHP will print, then click **Submit**.

**Topic 2 practical workshop:** Open **Modular Coding & Reusability** between Forms & Superglobals and Sessions & Cookies. Download the starter ZIP and follow the 60-minute plan and its README in XAMPP. Complete the three in-app exercises, demonstrate the repair on both pages, then select **I verified the repair in XAMPP** to record workshop completion.

### 5. Using Hints & the AI Tutor
Each exercise gives you two kinds of help:
- **Static hints (`💡 Show hint`):** Built-in progressive tips for the exercise.
- **AI Tutor (`🤖 Ask AI Tutor (Level 1/3)` → `Level 3/3`):**
  - **Level 1:** Points to where the issue is in your code or answer.
  - **Level 2:** Names the PHP concept or procedural `mysqli_*` function involved.
  - **Level 3:** Shows a short Malaysian-context example (`kedai`, `koperasi`, student club) on a *different* task so you can apply the idea yourself.
- **Rules & Limits:**
  - The AI Tutor will never write the corrected line or reveal the hidden answer.
  - You can request up to **10 AI hints per hour** per participant/anonymous session.
  - Wait until you've tried (or thought through) the exercise before clicking **Reveal solution** after solving it.

---

## Part 2 — Lecturer Guide (Classroom & TECHON 2027)

### 1. Pre-Class / Deployment Checklist
1. **Supabase Setup (`mhdazlan.abaziz.dev@gmail.com`):**
   - Run [supabase/schema.sql](supabase/schema.sql) in the Supabase SQL Editor (creates `attempt_logs`, `hint_rate_limits`, `participants`, `hint_telemetry`, and `consume_hint_rate_limit`).
   - **7-day Free Tier pause check:** If the Supabase project has had no traffic for 7 days, open the Supabase dashboard before class and click **Restore** if it is paused.
2. **Vercel Environment Variables:**
   - Confirm `OPENAI_API_KEY`, `OPENAI_MODEL` (recommended: `gpt-4.1-mini`), `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY` are configured in Vercel.
3. **Live Smoke Test:**
   - Run `npm run test:live -- https://php-studio.vercel.app` from the repo root to verify `/api/hint`, `/api/log` consent gate (`403`), and Supabase writes (`201`).
   - Delete any `smoke_verify_*` test rows from `attempt_logs` in Supabase Table Editor before recruiting students.
4. **Google Forms (`src/forms.js`):**
   - Add your Pre-Test, Post-Test, and Feedback Form links in [src/forms.js](src/forms.js). Ensure email/sign-in collection is disabled and follow [research/pilot-materials.md](research/pilot-materials.md).
5. **OpenAI Spend Guardrail:**
   - Keep Auto-recharge off and set a small monthly budget cap (e.g., \$5) in OpenAI Billing settings.

### 2. Running a Lab Session (e.g., DIT5A)
1. Prepare blind participant code slips (e.g., `P101`–`P106`) and let each student draw one without keeping a name-to-code mapping table.
2. Ask consenting students to:
   - Open `/research` and tick the **Anonymous Exercise & Hint Logging** consent checkbox.
   - Click **Participant Login → New Code** to register their Participant Code + a 4-digit PIN.
   - Complete the **Pre-Test** using that same Participant Code.
3. Students who decline research use the exact same lessons as **guest** (no login and no consent tick required).
4. Remind students on shared lab PCs to click **Log out** at the end of class.
5. After the lesson, administer the **Post-Test** (same Participant Code) and the separate **Feedback Form** (no Participant Code).

### 3. Exporting Analytics from Supabase (for TECHON 2027)
Run these read-only queries in the **Supabase SQL Editor** when exporting results for analysis:

**A. Per-participant learning process summary (`attempt_logs`):**
```sql
select
  anonymous_id as participant_code,
  count(*) as total_attempts,
  count(*) filter (where correct) as correct_attempts,
  count(distinct exercise_id) filter (where correct) as exercises_solved,
  max(hint_level_used) as max_hint_level_used,
  count(*) filter (where help_before_first_attempt) as attempts_with_help_before_first
from public.attempt_logs
group by anonymous_id
order by anonymous_id;
```

**B. Per-exercise difficulty & hint usage:**
```sql
select
  exercise_id,
  count(*) as total_attempts,
  round(100.0 * count(*) filter (where correct) / count(*), 1) as pass_rate_pct,
  round(avg(hint_level_used)::numeric, 2) as avg_hint_level
from public.attempt_logs
group by exercise_id
order by exercise_id;
```

**C. Two-layer AI guardrail evaluation (`hint_telemetry`):**
```sql
select
  count(*) as total_hint_requests,
  count(*) filter (where not retried and not fallback_used) as passed_first_try,
  count(*) filter (where retried and not fallback_used) as passed_after_retry,
  count(*) filter (where fallback_used) as used_safe_fallback
from public.hint_telemetry;
```

## Topic 2 classroom activities

### Loops and arrays

In Control Flow & Loops, predict the output before running each local PHP example.
Trace the counter, condition and output, then explain the stopping rule.

In Arrays, the three animations appear immediately below the title. Use the jump links
to move between them.

1. Indexed array — step through eight kenduri guests. Ali has index 0 and prints as
   Guest 1. Each step shows guestNumber = index + 1. Play, Previous guest and Restart
   let you revisit the sequence.
2. Associative array — use Langkah to advance the stock animation, Main to play,
   Jeda to pause and Ulang to reset. Follow the key into $barang and the value into $baki.
3. Multidimensional array — select Next step to follow one student row, then each
   subject and mark. Previous and Restart allow students to review the nine output lines.

After the demonstrations, students sketch a structure for each classroom scenario,
write their PHP locally and compare the result with the revealable checks.

### Functions

The warung demonstration appears under Two orders at Pak Din’s warung. Select return
or echo, then Play or Next step. Watch the arguments enter the parameter slots and
compare the caller’s cup variables with the browser output. Returning allows the caller
to store a tea description. Echo prints it during the call, and the function ends with
an implicit null value.

Under Pass a result to the next function, the BMI trace shows the caller and the active
function line connected by arrows. Downward blue arrows carry arguments. Upward green
arrows carry return values. Choose 50, 70, 85 or 100 kg, with height fixed at 1.70 m.
Use Play, Pause, Previous, Next step and Restart to follow calculation, classification,
message composition and printing. The full PHP listing follows the animation and
highlights the active line. Use these fictional records as programming exercises.

### Campus Print Desk Exercise

Open **Campus Print Desk Exercise** from the Topic 2 overview or sidebar (`/topic/2/latihan-workbook`). Download the student PDF
and work through all ten exercises in one local `htdocs/print-practice` folder. Each task
links to its PDF page and the relevant lesson. The sequence covers a catalogue, functions,
shared layout, POST, validation, sessions, cookies and five final workflow checks.

The PDF’s KEEP/ADD/REPLACE/DELETE directions describe students’ evolving practice code.
The portal’s source materials and original PDFs have been preserved. The distributed
student edition contains pages 1–24. The original contains the lecturer key on page 25.

### Gutherie Plantation PHP Bootcamp Lab

Open **Gutherie Plantation Lab** from the Topic 2 overview, Topic 2 sidebar, or the cross-link inside Topic 1 Lesson 04 (`File & Folder Naming Conventions`) at `/topic/2/gutherie-plantation`.

This bootcamp lab adapts a static Mukah sago plantation brief into a multi-page procedural PHP project in `htdocs/gutherie-plantation/`:

1. **Folder-Tree Comparator:** Contrast the old HTML `pages/` subfolder against standard flat-root PHP architecture (`index.php`, `about-us.php`, `our-products.php`, `join-us.php`, `login.php`, `logout.php`, plus `includes/`, `data/`, and `assets/`) and trace why `pages/` breaks shared relative paths.
2. **Naming Conventions Poster & Code-Review Gate:** Review the two naming rules (`lowercase-with-hyphens` for files/folders vs. `$snake_case` / `snake_case()` for PHP variables and functions) and complete the 8-item Pass/Reject review drill.
3. **Component & Session Flow Simulator:** Toggle between **Public Visitor** and **Staff Logged In (`staff` / `abc123`)** to see how `includes/header.php` echoes `$_SESSION['staff_name']` across all pages and unlocks `if/else` staff pricing, stock badges, and estate totals.
4. **Seven Build Milestones & Pre-Submission Checklist:** Work through Milestone 0 (`data/plantation-data.php`) to Milestone 6 (`login.php` & `logout.php`), then verify every item in XAMPP using the interactive checklist before zipping `gutherie-plantation`.

These demonstrations support practice. Their playback controls do not record graded
exercise completion.
