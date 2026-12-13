# Repair the student marks portal

## 0–15 minutes · Reproduce and predict

Start Apache in XAMPP. Extract the marks-workshop folder directly into htdocs. Open http://localhost/marks-workshop/ (use your Apache port if different). Only Apache and PHP are needed. Click Aina’s profile and record both labels for her mark of 60. The registrar’s rule is “60 or higher passes.” Complete the three prediction, debugging and namespace exercises in the app.

## 15–35 minutes · Give the rule and markup one home

1. Compare index.php and profile.php. Find the two comparisons that disagree at exactly 60.
2. Open modules/grading.php. Under its existing namespace, write grade_status(int $mark): string to return Pass or Review. Both pages should call this function. Use require_once with __DIR__ to load the module and use function to import its name at the top of each page.
3. The attendance team already has a grade_status function. Load modules/attendance.php as well. Temporarily call each function with 60 on the profile, using fully qualified names or importing one with an alias. Expect Pass for grading and Review attendance for attendance. Remove the temporary output.
4. Move the repeated result paragraph into views/result.php. At each former paragraph, require that template after setting $student and $status. Check that each list entry and its profile show the same name, mark and result.

## 35–50 minutes · Break, diagnose and recover

1. In index.php deliberately change the grading module path to modules/grades.php. Reload. In the local PHP diagnostic or Apache error log, record the requested path, calling filename and line number. Explain why the page stops. Correct that one path and reload.
2. Rename views/announcement.php to announcement.off. Reload the list. Record the include warning in the page or log and check whether marks still render. For this optional content, store its expected path in a variable and guard the include with is_file(). Show “No announcements” when absent. Try both names again and finish with announcement.php restored.

## 50–60 minutes · Demonstrate the repair

Show the list and all three profiles with the initial threshold. Ben (59) should show Review, Aina (60) Pass, and Mei (61) Pass. Change only the grading helper’s threshold to 61. Expect Review, Review, Pass respectively on both pages. Restore 60. Change the shared template’s separator and check that both pages pick it up.

Show your lecturer the two pages, the single rule and template, and the diagnostic you repaired. Explain which statement loaded the helper and which selected its function name. Identify one duplicated rule in your own semester project that you could extract next. Return to the workshop page to record the lab check.
