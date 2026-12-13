export const modularCoding = {
  slug: 'modular-coding-and-reusability',
  title: 'Modular Coding & Reusability',
  narrator: {
    name: 'Aina', emoji: '🛠️',
    text: 'My mark is 60. The student list says I passed, but my profile says I need a review. Which page should I trust? You have one hour to give both pages the same grading rule.',
  },
  lab: {
    download: '/labs/marks-workshop.zip',
    phases: [
      ['0–15 min · Reproduce and predict', 'Start Apache in XAMPP. Extract marks-workshop directly into htdocs, open http://localhost/marks-workshop/ and compare Aina’s result on the list and her profile. Record the disagreement and complete the three practice exercises below.'],
      ['15–35 min · Share the rule and template', 'Follow README.md in the starter. Move the pass rule into Portal\\Grading and the repeated result paragraph into views/result.php. Call the grading and attendance functions with the same input to see how namespaces distinguish them.'],
      ['35–50 min · Diagnose two failures', 'Break the required grading path. Record the file, line and path from the diagnostic, then repair it. Remove the optional announcement and add a fallback so marks still display without a warning. Restore the announcement.'],
      ['50–60 min · Prove the repair', 'Check marks 59, 60 and 61 on both pages. Raise the threshold from 60 to 61 in one place, verify both pages change, then restore it. Demonstrate the shared template, explain how PHP loads and selects the function, and name one duplicated rule in your own project.'],
    ],
  },
  concepts: [
    { heading: 'Which files does the page need?', calloutType: 'tip',
      body: 'Use require_once for a module that defines a function. A missing required file stops this request. Use require for a result template that must render for each student. A missing include raises a warning and execution continues. Guard an optional include with is_file() when absence is expected.' },
    { heading: 'A file path and a function name do different jobs', calloutType: 'tip',
      body: "In modules/grading.php, put namespace Portal\\Grading; immediately after <?php. In the calling page, require_once __DIR__ . '/modules/grading.php'; loads that file. At the top level, use function Portal\\Grading\\grade_status; lets you call its function as grade_status(60). An import can also give a second function a local alias." },
  ],
  exercises: [
    {
      type: 'be-the-interpreter', title: 'Will the marks still display?',
      filename: 'notice-test.php',
      instructions: 'The announcement file is missing. PHP sends warnings to the local log and hides them from the browser. Enter the exact text the student sees.',
      lines: ['<?php', 'echo "Portal open. ";', 'include __DIR__ . "/views/announcement.php";', 'echo "Marks ready.";'],
      answer: 'Portal open. Marks ready.',
      hints: ['Trace the two echo statements in order.', 'Consider what an include warning does to the next statement.'],
      explanation: 'The warning goes to the log. PHP continues past the failed include and prints the second message. An uncaught failure from require would stop the page before that message.',
    },
    {
      type: 'spot-the-bug', title: 'Trace the missing grading module',
      filename: 'profile.php',
      instructions: 'The log reports “Failed opening required …/module/grading.php” in profile.php. The project contains modules/grading.php. Select the line to repair.',
      lines: ['<?php', 'use function Portal\\Grading\\grade_status;', 'require_once __DIR__ . "/module/grading.php";', '$mark = 60;', 'echo grade_status($mark);'],
      bugLine: 3, hints: ['Compare the requested directory with the actual folder name.'],
      solution: 'Correct the loading path: require_once __DIR__ . "/modules/grading.php";',
    },
    {
      type: 'fill-in-blank', title: 'Call two helpers with the same name',
      filename: 'review.php',
      instructions: 'Both modules define grade_status(). Import the grading function and give the attendance function the alias used in the final call.',
      template: ['<?php', 'use function Portal\\Grading\\___;', 'use function Portal\\Attendance\\grade_status as ___;', 'require_once __DIR__ . "/modules/grading.php";', 'require_once __DIR__ . "/modules/attendance.php";', 'echo grade_status(60);', 'echo attendance_status(60);'],
      blanks: ['grade_status', 'attendance_status'],
      hints: ['Read the two calls at the bottom. The first uses the original name.', 'The word after as is the local name used for the second call.'],
      solution: 'Import Portal\\Grading\\grade_status and alias Portal\\Attendance\\grade_status as attendance_status.',
    },
  ],
};
