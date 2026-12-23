# Exercise Data Schema

All exercise data objects live in `src/data/topic*.js` and are passed as a single
`exercise` prop to their corresponding component.

---

## SpotTheBug

```js
{
  type: 'spot-the-bug',
  title: 'The Missing Semicolon',
  instructions: 'One line in this script has a syntax error. Click on it.',
  filename: 'workshop.php',
  lines: [
    '<?php',
    '$workshop = "Web Development 101"',   // ← bug on this line
    'echo $workshop;',
  ],
  bugLine: 2,          // 1-based line number that contains the bug
  hints: [
    'Look at how the assignment statement ends.',
    'PHP statements must end with a semicolon.',
  ],
  solution: 'Add a semicolon after the closing quote on line 2: $workshop = "Web Development 101";',
}
```

---

## FillInBlank

```js
{
  type: 'fill-in-blank',
  title: 'Complete the Function',
  instructions: 'Fill in the missing keywords to complete this PHP function.',
  filename: 'greet.php',
  // Use ___ as the blank marker in the template lines.
  // blanks[] must list correct answers in the order they appear left-to-right, top-to-bottom.
  template: [
    '<?php',
    '___ greet($name = "World") {',
    '    echo "Hello, " . ___ . "!";',
    '}',
    'greet("Student");',
  ],
  blanks: ['function', '$name'],
  hints: [
    'The first blank defines the kind of construct this is.',
    'The second blank is the variable you passed as a parameter.',
  ],
  solution: 'function greet($name = "World") { echo "Hello, " . $name . "!"; }',
}
```

---

## CodeMagnets

```js
{
  type: 'code-magnets',
  title: 'Build the If/Else Block',
  instructions: 'Drag each token into the correct slot to complete the conditional.',
  filename: 'check.php',
  // scaffold: array of line strings. Use null to mark a slot line.
  // slots: ordered list of correct answers for each null slot (top-to-bottom).
  // pool: all tokens available (correct + distractors), will be shuffled.
  scaffold: [
    '<?php',
    '$score = 75;',
    null,              // slot 0 — expects 'if ($score >= 50) {'
    '    echo "Pass";',
    null,              // slot 1 — expects '} else {'
    '    echo "Fail";',
    '}',
  ],
  slots: [
    'if ($score >= 50) {',
    '} else {',
  ],
  pool: [
    'if ($score >= 50) {',
    '} else {',
    'if ($score <= 50) {',   // distractor
    '} elseif {',            // distractor
  ],
  hints: [
    'The first slot is the opening condition.',
    'The second slot handles the alternative case.',
  ],
  solution: 'Slot 1: if ($score >= 50) {   Slot 2: } else {',
}
```

---

## BeTheInterpreter

```js
{
  type: 'be-the-interpreter',
  title: 'What Does PHP Print?',
  instructions: 'Read the code carefully. What will PHP output? Type your answer exactly as PHP would print it.',
  filename: 'predict.php',
  lines: [
    '<?php',
    '$a = 10;',
    '$b = 3;',
    'echo $a % $b;',
  ],
  answer: '1',          // exact expected output (trimmed, case-sensitive)
  hints: [
    'The % operator is modulus — it returns the remainder of division.',
  ],
  explanation: '10 divided by 3 is 3 remainder 1. So 10 % 3 = 1.',
}
```

---

## MultipleChoiceQuiz (used in concept lessons)

```js
{
  type: 'multiple-choice',
  question: 'What does MVC stand for?',
  choices: [
    'Model-View-Controller',
    'Module-View-Component',
    'Master-View-Core',
    'Model-Visual-Control',
  ],
  correct: 0,   // 0-based index of the correct choice
  explanation: 'MVC separates an application into Model (data), View (UI), and Controller (logic).',
}
```

## PHP examples in student-facing content

Display scripts in a dark monospace code block with indentation and line breaks preserved.
Use CodePanel for named files and interactive examples. In lesson bodies, use a
triple-backtick php fence for a script and single backticks for an inline PHP expression.
Keep explanations and expected output outside the script. Use InlineText for instructional
strings and semantic code elements when writing JSX. Keep runnable PHP downloads as plain source.

## Visual teaching supplements

Use CodePanel for the full runnable example and highlight its active line during a trace.
Identify arguments, parameters, returned values and browser output explicitly.
Use downward blue arrows for BMI calls and upward green arrows for returns.
Respect prefers-reduced-motion for animated movement and provide manual stepping,
replay and readable text for each state.

The array demonstrations are grouped in indexed, associative and multidimensional
order. Keep the index separate from the human-facing guest number. Nested-loop traces
show which record remains selected while the inner loop advances.

The BMI trace reads src/examples/klinik.php as raw source. Its line references must be
updated whenever that source changes. Verify displayed outputs against PHP execution.
The warung trace must preserve echo timing and the implicit null return.

Track additions and their verified behavior in [PROGRESS.md](../../PROGRESS.md).
