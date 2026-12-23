# PHP Learning Studio progress

This records the classroom-content work completed in the current collaboration.
The existing application covers five course topics, interactive exercises, participant
sessions, voluntary research logging and AI hints. Earlier implementation history is in
[revamp-plan.md](revamp-plan.md).

## Completed work

| Area | Result | Main files |
|---|---|---|
| PDF analysis and module placement | Loop and array activities integrated into Topic 2 | src/components/ClassroomPractice.jsx |
| Campus Print Desk Exercise | Ten Campus Print Desk exercises (renamed from Latihan workbook, route `/topic/2/latihan-workbook` preserved), PDF page links and lesson review links | src/pages/LatihanWorkbookPage.jsx, Sidebar.jsx, TopicOverviewPage.jsx |
| Student workbook | Source pages 1–24 distributed separately from the original lecturer key | public/workbooks/latihan-v2-student.pdf |
| PHP formatting rule | Dark monospace blocks, formatted inline expressions, shared lesson renderer | src/components/LessonText.jsx, src/data/schema.md |
| Indexed-array animation | Eight kenduri guests, index 0 versus guest number 1, stepping and playback | src/components/KenduriTrace.jsx |
| Associative-array animation | Supplied stock shelf animation embedded with instructions and a local Three.js bundle | public/visuals/foreach-stok.html |
| Multidimensional animation | Outer student loop and inner subject loop with code and nine output lines | public/visuals/foreach-results.html, foreach-results.js |
| Animation placement | Three visible array demonstrations below the lesson title, with jump links | src/components/ArrayVisual.jsx, ClassroomPractice.jsx |
| Functions teaching guide | Tea orders, argument/parameter distinction, return/echo comparison and function chaining | src/components/FunctionsWorkshop.jsx |
| Warung animation | Two calls, moving arguments, cup returned to caller, echo output and implicit null | src/components/WarungTrace.jsx, warung-trace.css |
| BMI animation | Calls and returns linked by animated arrows, four sample weights and active PHP lines | src/components/BmiTrace.jsx, bmi-trace.css |
| Runnable BMI example | Validation, calculation, classification and neutral category message | src/examples/klinik.php |
| Favicon | Original angular ivory P on black with a red accent | public/favicon.svg, index.html |
| Gutherie Plantation PHP Bootcamp Lab | Extrapolated Mukah sago plantation brief into a procedural PHP bootcamp lab at `/topic/2/gutherie-plantation` with folder-tree comparator (ditching `pages/`), naming rules poster & 8-item code-review gate, interactive Visitor vs. Staff (`abc123`) component/session simulator, 7 build milestones and self-check rubric | src/pages/GutheriePlantationPage.jsx, src/components/GutherieVisuals.jsx, src/components/gutherie-plantation.css |
| Topic 1 naming norm & sidebar cleanup | Updated Topic 1 Lesson 04 to standard flat-root PHP structure (no `pages/`), added cross-link to Gutherie Plantation Lab, removed `Your local lab / localhost / PHP` footer note from sidebar, and added auto-expand on topic navigation | src/data/topic1.js, src/pages/ConceptLessonPage.jsx, src/components/Sidebar.jsx |
| Documentation | Updated overview, classroom instructions, authoring rules and this record | README.md, user-guide.md, src/data/schema.md, revamp-plan.md, PROGRESS.md |

## Source materials

- DFP40443_Classroom_Activity_PHP_Arrays_in_Real-World_Problems.pdf,
  in /Volumes/HIKSEMI/Teaching/DFP4403 - notes/.
- DFP40443_Understanding_Loops_in_PHP.pdf, in the same teaching folder.
- latihan_v2_php_workbook.pdf, in the same teaching folder.
- foreach_stok_animation.html, in the same teaching folder.
- PHP_Functions_Front_of_Class_Guide.pdf, on /Users/azlan/Desktop/.
- DFK20013 Web Design Technology — Practical Exercise: Gutherie Plantation Website (Set B), adapted and extrapolated into a procedural PHP bootcamp lab (includes, arrays, loops, control flow, POST validation, and hardcoded `staff` / `abc123` sessions).

The original files were preserved. The embedded stock copy uses the bundled Three.js
library and revised wording to explain that foreach variables retain their values until
the next assignment. The Functions guide’s advice output was adapted into a neutral
category message. Its classification thresholds remain part of the programming example.

## Verification completed

- Production builds passed after the feature additions.
- The existing 16 tests passed after the latest Gutherie Plantation PHP Bootcamp Lab, Campus Print Desk Exercise rename, and sidebar updates.
- Browser checks covered mobile layouts, workbook links, animation controls and section order.
- Both array WebGL scenes rendered in Chrome with software rendering enabled.
- All nine nested-loop output lines matched execution by PHP.
- Warung return and echo traces matched execution by PHP.
- BMI output for 50, 70, 85 and 100 kg matched PHP. Invalid-height handling was checked
  in the earlier source exercise.
- The student workbook’s 24 pages matched the original extracted page content.
  A rendered sample also matched the original.
- The favicon rendered at browser-tab size.

## Current delivery state

The additions were built and checked locally. The preview used port 4817 during this
collaboration. These checks do not establish that the new additions are deployed to
the public Vercel site. Deployment of this batch has not been verified.

Animations are teaching demonstrations. Exercise completion continues through the
existing exercise and lab controls.

## Continuing work

Maintain this file when further lessons or visualizations are added. Record the
affected lesson, source material, implementation files and actual verification results.
