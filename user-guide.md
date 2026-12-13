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
- **Topics 2.0, 3.0, and 4.0** contain hands-on **Head First exercises** (lessons unlock sequentially as you finish each one):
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
