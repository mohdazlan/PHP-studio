# PHP Learning Studio — pilot materials (draft for lecturer review)

Check institutional research approval, consent, data retention and the current ICTechEd submission requirements before recruiting or collecting data. Participation is voluntary and does not affect course grades. Students who decline may use the same lesson without completing research forms. Do not present this draft as approved consent wording.

## Google Forms setup

Create three separate forms. Disable email collection and sign-in requirements where institutional settings allow; check actual settings and test with a non-owner account. Use a participant-generated code in the pre- and post-test only. Explain a consistent code method that does not use names, student IDs or other directly identifying details; avoid collecting a key unless an approved protocol requires it. The feedback form must not ask for the participant code or collect account details. Forms opening in new tabs should be set to accept responses before their URLs are added to `src/forms.js`. The portal's completion button is a self-declaration, not evidence of submission. The lecturer should confirm how individual explanations will be marked; Google Forms automatic quiz feedback alone cannot assess reasoning.

## Pre-test / Praujian

Suggested introduction: Participation is voluntary. The questions are for research and are not graded for your course. You may stop at any time. / Penyertaan adalah sukarela. Soalan ini untuk kajian dan tidak mempengaruhi gred kursus anda. Anda boleh berhenti pada bila-bila masa.

1. Participant code / Kod peserta: short response.
2. Consider / Perhatikan: `<?php $event = "Tech Talk" echo $event;` Identify the syntax error and explain how you would fix it. / Kenal pasti ralat sintaks dan jelaskan cara anda membaikinya.
3. Consider / Perhatikan: `<?php if (true { echo "Open"; }` Identify the syntax error and explain the fix. / Kenal pasti ralat sintaks dan jelaskan pembaikannya.
4. Consider / Perhatikan: `<?php $place = "Lab 1; echo $place;` Identify the syntax error and explain the fix. / Kenal pasti ralat sintaks dan jelaskan pembaikannya.
5. PHP reports a syntax error on line 5. What would you inspect and how would you check your fix? / PHP melaporkan ralat sintaks pada baris 5. Apakah yang akan anda periksa dan bagaimana anda menyemak pembaikan anda?

General feedback: Review statement terminators, matching parentheses, quotation marks and the lines near an error. / Ulang kaji penamat pernyataan, kurungan yang sepadan, tanda petik dan baris berhampiran ralat.

## Post-test / Pascaujian

Use the same participant code. / Gunakan kod peserta yang sama.

1. Participant code / Kod peserta: short response.
2. Consider / Perhatikan: `<?php $topic = "PHP Basics" echo $topic;` Identify the syntax error and explain how you would fix it. / Kenal pasti ralat sintaks dan jelaskan cara anda membaikinya.
3. Consider / Perhatikan: `<?php if (false { echo "Closed"; }` Identify the syntax error and explain the fix. / Kenal pasti ralat sintaks dan jelaskan pembaikannya.
4. Consider / Perhatikan: `<?php $room = "Lab 2; echo $room;` Identify the syntax error and explain the fix. / Kenal pasti ralat sintaks dan jelaskan pembaikannya.
5. PHP reports a syntax error on line 6. What would you inspect and how would you check your fix? / PHP melaporkan ralat sintaks pada baris 6. Apakah yang akan anda periksa dan bagaimana anda menyemak pembaikan anda?

## Individual scoring guide

For each of items 2–4 award 0–2: one point for identifying the missing semicolon, closing parenthesis or closing quote respectively; one for a correct explanation or correction. Item 5: one point for inspecting the reported and nearby lines; one for saving, rerunning and checking expected output. Total 8. Score understanding, not English or Malay proficiency. Evaluate whether items are comparable and trial-mark examples before collecting data. Do not automatically equate a pre/post change with a causal effect of the portal.

## Separate feedback form / Borang maklum balas berasingan

Use a 1–5 agreement scale (strongly disagree to strongly agree / sangat tidak setuju hingga sangat setuju):

- The explanations were clear. / Penerangan mudah difahami.
- The language options helped me understand. / Pilihan bahasa membantu saya memahami pelajaran.
- The hints helped me investigate errors. / Petunjuk membantu saya menyiasat ralat.
- The lesson was easy to use on my device. / Pelajaran mudah digunakan pada peranti saya.
- I feel more confident approaching a PHP syntax error. / Saya lebih yakin menghadapi ralat sintaks PHP.
- Optional: What should we improve? / Pilihan: Apakah yang patut kami perbaiki?

Collect confidence as self-report, not proof of learning. Do not request participant codes or identifying free-text information in this form.

## Group demonstration rubric

Groups of 2–3 demonstrate and explain a correction. Rate each dimension 0 (not demonstrated), 1 (partial or prompted), 2 (clear and correct): interpret the message, locate the likely fault, explain the correction, and rerun/check expected output. Record group-level observations only. This is a learning/research activity, not a course grade; group scores do not measure every member's individual ability.

## Pilot procedure

See `user-guide.md` for step-by-step instructions on Participant Code login/logout (`Participant Login`), the `/research` logging consent gate, AI Tutor hints, and Supabase export queries.

1. Secure institutional approvals and review consent, participant code method, storage, access and retention. Keep research participation separate from grades.
2. Allow enough time for pre-test, lesson and local XAMPP work; timings are estimates until tested. Collect pre-test before lesson only from consenting participants. Other students use the equivalent access path.
3. Administer the different post-test under comparable conditions, then invite anonymous feedback separately. Hold group demonstrations and record group-level rubric notes for consenting participants according to the approved protocol.
4. Report participation and completion counts, paired individual scores only where codes match, group results separately, and qualitative feedback without identifying students. Note missing data and that one-group before/after findings cannot establish causation.
