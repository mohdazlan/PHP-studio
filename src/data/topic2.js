/**
 * topic2.js — Server-Side Development with PHP
 * Lesson type: Head First exercises
 *
 * Industry-standard sequencing:
 *  1. php-syntax-fundamentals   — tags, variables, types, operators
 *  2. control-flow-functions    — if/else, loops, functions
 *  3. forms-and-superglobals    — $_GET/$_POST/$_SERVER, isset()
 *  4. sessions-and-cookies      — session_start(), $_SESSION, setcookie()
 *  5. secure-coding             — XSS (htmlspecialchars), SQLi risk identification
 */

import { modularCoding } from './modularCoding.js';

export const topic2 = {
  id: '2',
  lessons: {

    // ── Lesson 1 ──────────────────────────────────────────
    'php-syntax-fundamentals': {
      slug: 'php-syntax-fundamentals',
      title: 'PHP Syntax & Variables',
      narrator: {
        name: 'Aina',
        emoji: '👩‍💻',
        text: 'The IT Club event page won\'t load. PHP is showing errors. Let\'s start from the very beginning: the rules PHP uses to understand your code.',
      },
      concepts: [
        {
          heading: 'PHP always starts with <?php',
          calloutType: 'tip',
          body: 'Every PHP file starts with <?php. Everything before it is sent to the browser as-is. Everything after it is PHP code.',
        },
        {
          heading: 'Every statement ends with a semicolon',
          calloutType: 'warning',
          body: 'Forgetting a semicolon is the #1 PHP syntax error. PHP cannot finish reading a statement without it.',
        },
      ],
      exercises: [
        // Migrated from original app
        {
          type: 'spot-the-bug',
          title: 'The Missing Semicolon',
          instructions: 'Aina adds the workshop name to the page, but PHP throws a parse error. Click on the line that contains the bug.',
          filename: 'workshop.php',
          lines: [
            '<?php',
            '// Find the missing statement terminator.',
            '$workshop = "Web Development 101"',
            'echo $workshop;',
          ],
          bugLine: 3,
          hints: [
            'Look at how the assignment statement ends on line 3.',
            'PHP statements must end with a semicolon (;).',
          ],
          solution: 'Add a semicolon after the closing quote on line 3: $workshop = "Web Development 101";',
        },
        {
          type: 'spot-the-bug',
          title: 'The Missing Parenthesis',
          instructions: 'The club checks whether registration is open. PHP complains about an unexpected token. Find the line.',
          filename: 'check.php',
          lines: [
            '<?php',
            '// Check the condition\'s parentheses.',
            '$open = true;',
            'if ($open {',
            '    echo "Registration is open";',
            '}',
          ],
          bugLine: 4,
          hints: [
            'Look at the if condition on line 4.',
            'Every opening parenthesis needs a matching closing parenthesis.',
          ],
          solution: 'Add a closing parenthesis: if ($open) {',
        },
        {
          type: 'spot-the-bug',
          title: 'The Unclosed Quote',
          instructions: 'The venue string is broken. PHP cannot find the end of the string. Click the buggy line.',
          filename: 'venue.php',
          lines: [
            '<?php',
            '// Check whether the text is enclosed in quotation marks.',
            '$venue = "Computer Lab;',
            'echo $venue;',
          ],
          bugLine: 3,
          hints: [
            'Look at the string assigned to $venue.',
            'A string opened with " must be closed with " before the semicolon.',
          ],
          solution: 'Close the quote: $venue = "Computer Lab";',
        },
        {
          type: 'fill-in-blank',
          title: 'Declare and Echo',
          instructions: 'Complete the PHP script. Fill in the missing parts to declare a variable and print it.',
          filename: 'hello.php',
          template: [
            '<?php',
            '___ = "Student";',
            '___ "Hello, " . $name . "!";',
          ],
          blanks: ['$name', 'echo'],
          hints: [
            'PHP variables always start with a dollar sign.',
            'The keyword that prints output in PHP is echo.',
          ],
          solution: '$name = "Student"; echo "Hello, " . $name . "!";',
        },
        {
          type: 'be-the-interpreter',
          title: 'What Does PHP Print?',
          instructions: 'Read the script below. What will PHP output? Type the exact output.',
          filename: 'predict.php',
          lines: [
            '<?php',
            '$a = 5;',
            '$b = 3;',
            'echo $a + $b;',
          ],
          answer: '8',
          hints: ['The + operator adds two numbers.'],
          explanation: '5 + 3 = 8. PHP evaluates the expression before echoing the result.',
        },
      ],
    },

    // ── Lesson 2 ──────────────────────────────────────────
    'control-flow-functions': {
      slug: 'control-flow-functions',
      title: 'Control Flow & Loops',
      narrator: {
        name: 'Aina',
        emoji: '🔀',
        text: 'The Student Management System needs to make decisions. Is a student\'s grade a pass or fail? Should we show an enrolment warning? PHP\'s conditionals and loops let the portal think and repeat.',
      },
      concepts: [
        {
          heading: 'if / elseif / else',
          calloutType: 'tip',
          body: 'if (condition) { ... } elseif (condition) { ... } else { ... }\nPHP evaluates each condition top to bottom and runs only the FIRST matching block.\n\nExample:\nif ($grade >= 80) {\n    echo "Distinction";\n} elseif ($grade >= 60) {\n    echo "Pass";\n} else {\n    echo "Fail";\n}',
        },
        {
          heading: 'for loop — when you know how many times',
          calloutType: 'tip',
          body: 'for ($i = 1; $i <= 5; $i++) {\n    echo "Student " . $i . "<br>";\n}\nThree parts: initialise ; condition ; increment.',
        },
        {
          heading: 'while loop — when you don\'t know how many times',
          calloutType: 'tip',
          body: 'while ($marks < 50) {\n    $marks += 5;\n}\nKeeps looping as long as the condition is true. Make sure the condition eventually becomes false or you get an infinite loop.',
        },
        {
          heading: 'Watch Out! — Infinite loops',
          calloutType: 'warning',
          body: 'while (true) { } will freeze the browser tab.\nAlways ensure the loop variable changes inside the loop body so the condition can eventually become false.',
        },
      ],
      exercises: [
        {
          type: 'code-magnets',
          title: 'Grade the Student',
          instructions: 'Drag the tokens into the correct slots to complete the grade check for the SMS portal.',
          filename: 'grade.php',
          scaffold: [
            '<?php',
            '$marks = 72;',
            null,
            '    echo "Distinction";',
            null,
            '    echo "Pass";',
            '} else {',
            '    echo "Fail";',
            '}',
          ],
          slots: ['if ($marks >= 80) {', '} elseif ($marks >= 60) {'],
          pool: [
            'if ($marks >= 80) {',
            '} elseif ($marks >= 60) {',
            'if ($marks > 80) {',
            '} elseif ($marks >= 50) {',
          ],
          hints: [
            'Distinction requires 80 or above — use >= 80.',
            'Pass requires 60 or above — use elseif >= 60.',
          ],
          solution: 'Slot 1: if ($marks >= 80) {   Slot 2: } elseif ($marks >= 60) {',
        },
        {
          type: 'fill-in-blank',
          title: 'Loop Through Students',
          instructions: 'Complete the for loop that prints student numbers 1 to 3 for a class list.',
          filename: 'class-list.php',
          template: [
            '<?php',
            '___ ($i = 1; $i <= 3; ___++) {',
            '    echo "Student " . $i . "<br>";',
            '}',
          ],
          blanks: ['for', '$i'],
          hints: [
            'The keyword for a counted loop.',
            'The loop counter variable must be incremented to avoid an infinite loop.',
          ],
          solution: 'for ($i = 1; $i <= 3; $i++) { echo "Student " . $i; }',
        },
        {
          type: 'be-the-interpreter',
          title: 'What Does the Loop Print?',
          instructions: 'A student has 55 marks. What does PHP output?',
          filename: 'result.php',
          lines: [
            '<?php',
            '$marks = 55;',
            'if ($marks >= 80) {',
            '    echo "Distinction";',
            '} elseif ($marks >= 60) {',
            '    echo "Pass";',
            '} else {',
            '    echo "Fail";',
            '}',
          ],
          answer: 'Fail',
          hints: ['55 is not >= 80, and not >= 60. Which block runs?'],
          explanation: '55 is less than 60, so neither the Distinction nor Pass condition is true. The else block runs and outputs "Fail".',
        },
      ],
    },

    // ── Lesson 3 ──────────────────────────────────────────
    'functions': {
      slug: 'functions',
      title: 'Functions, Arguments & Return Values',
      narrator: {
        name: 'Aina',
        emoji: '🔧',
        text: 'The SMS portal calculates grades on five different pages. Copy-pasting the same grade logic five times is a maintenance nightmare. A function writes the logic once and lets you call it anywhere.',
      },
      concepts: [
        {
          heading: 'What is a function?',
          calloutType: 'tip',
          body: 'A named, reusable block of code.\nYou define it once with the function keyword, then call it by name as many times as you need.\n\nfunction say_hello() {\n    echo "Hello!";\n}\nsay_hello();   // Hello!\nsay_hello();   // Hello again — same function, called twice',
        },
        {
          heading: 'Arguments — data going IN',
          calloutType: 'tip',
          body: 'Pass data to a function through its parameters.\n\nfunction greet_student($name) {\n    echo "Welcome, " . $name . "!";\n}\ngreet_student("Aina");   // Welcome, Aina!\ngreet_student("Zara");   // Welcome, Zara!\n\n$name inside the function is a local copy — it does not affect variables outside.',
        },
        {
          heading: 'Default argument values',
          calloutType: 'tip',
          body: 'Give a parameter a default so the function still works when no argument is passed.\n\nfunction greet_student($name = "Student") {\n    echo "Welcome, " . $name . "!";\n}\ngreet_student();         // Welcome, Student!\ngreet_student("Aina");   // Welcome, Aina!',
        },
        {
          heading: 'Return values — data coming OUT',
          calloutType: 'do-this',
          body: 'return sends a value back to the caller. After return, the function stops.\n\nfunction calculate_grade($marks) {\n    if ($marks >= 80) return "Distinction";\n    if ($marks >= 60) return "Pass";\n    return "Fail";\n}\n$result = calculate_grade(72);\necho $result;   // Pass\n\nNotice: the function does NOT echo. It returns. The caller decides what to do with the value.',
        },
        {
          heading: 'Watch Out! — echo vs return',
          calloutType: 'warning',
          body: 'echo inside a function prints immediately and cannot be reused.\nreturn sends the value back so you can store it, compare it, or pass it to another function.\n\nRule: if you might want to use the value elsewhere, return it. If you just want to print it once, echo is fine.',
        },
      ],
      exercises: [
        {
          type: 'fill-in-blank',
          title: 'Define the Grade Function',
          instructions: 'Complete the function that returns a grade label for the SMS portal.',
          filename: 'grade.php',
          template: [
            '<?php',
            '___ calculate_grade($marks) {',
            '    if ($marks >= 80) ___ "Distinction";',
            '    if ($marks >= 60) return "Pass";',
            '    return "Fail";',
            '}',
            'echo calculate_grade(85);',
          ],
          blanks: ['function', 'return'],
          hints: [
            'The keyword that defines a reusable block of code.',
            'The keyword that sends a value back to the caller.',
          ],
          solution: 'function calculate_grade($marks) { return "Distinction/Pass/Fail"; }',
        },
        {
          type: 'spot-the-bug',
          title: 'The Function That Never Returns',
          instructions: 'The SMS portal calls get_student_status() but always gets nothing back. Find the bug.',
          filename: 'status.php',
          lines: [
            '<?php',
            'function get_student_status($gpa) {',
            '    if ($gpa >= 3.5) {',
            '        echo "Dean\'s List";',
            '    }',
            '    return "Active";',
            '}',
            '$status = get_student_status(3.8);',
            'echo $status;',
          ],
          bugLine: 4,
          hints: [
            'The function echoes on line 4 instead of returning.',
            'The caller stores the result in $status — but echo does not give anything back to store.',
          ],
          solution: 'Change echo "Dean\'s List"; to return "Dean\'s List"; so the value is passed back to the caller.',
        },
        {
          type: 'be-the-interpreter',
          title: 'Predict the Return Value',
          instructions: 'What does PHP print on the last line?',
          filename: 'fee.php',
          lines: [
            '<?php',
            'function calculate_fee($credits) {',
            '    return $credits * 120;',
            '}',
            '$total = calculate_fee(18);',
            'echo $total;',
          ],
          answer: '2160',
          hints: ['The function multiplies $credits by 120. What is 18 × 120?'],
          explanation: '18 × 120 = 2160. The function returns 2160, which is stored in $total and then echoed.',
        },
      ],
    },

    // ── Lesson 4 ──────────────────────────────────────────
    'arrays': {
      slug: 'arrays',
      title: 'Arrays — Numeric, Associative & Multidimensional',
      narrator: {
        name: 'Aina',
        emoji: '📦',
        text: 'The SMS portal needs to store a list of subjects, a student\'s full profile, and eventually a whole class of students. Storing each value in a separate variable would be chaos. Arrays let you hold many values in one place.',
      },
      concepts: [
        {
          heading: 'Numeric array — a numbered list',
          calloutType: 'tip',
          body: 'Items are accessed by their position (index), starting at 0.\n\n$subjects = ["Mathematics", "English", "PHP Programming"];\necho $subjects[0];   // Mathematics\necho $subjects[2];   // PHP Programming\n\ncount($subjects) gives you the number of items.',
        },
        {
          heading: 'Associative array — a labelled record',
          calloutType: 'tip',
          body: 'Items are accessed by a named key — perfect for a student record.\n\n$student = [\n    "name"    => "Aina",\n    "id"      => "S001",\n    "gpa"     => 3.8,\n    "status"  => "Active"\n];\necho $student["name"];   // Aina\necho $student["gpa"];    // 3.8',
        },
        {
          heading: 'Multidimensional array — arrays inside arrays',
          calloutType: 'tip',
          body: 'A list of student records — each record is itself an associative array.\n\n$class = [\n    ["name" => "Aina", "marks" => 85],\n    ["name" => "Zara", "marks" => 72],\n    ["name" => "Hafiz", "marks" => 59],\n];\necho $class[0]["name"];    // Aina\necho $class[1]["marks"];   // 72',
        },
        {
          heading: 'Looping through an array',
          calloutType: 'do-this',
          body: 'foreach is the cleanest way to loop through any array.\n\nforeach ($subjects as $subject) {\n    echo $subject . "<br>";\n}\n\nFor associative arrays:\nforeach ($student as $key => $value) {\n    echo $key . ": " . $value . "<br>";\n}',
        },
        {
          heading: 'Common array functions',
          calloutType: 'tip',
          body: 'count($arr)           — number of items\narray_push($arr, $x)  — add to end\nin_array($x, $arr)    — check if value exists (returns true/false)\narray_keys($arr)      — get all keys\nsort($arr)            — sort numerically/alphabetically',
        },
      ],
      exercises: [
        {
          type: 'fill-in-blank',
          title: 'Build a Student Record',
          instructions: 'Complete the associative array that stores a student profile for the SMS portal.',
          filename: 'student.php',
          template: [
            '<?php',
            '$student = [',
            '    ___ => "S001",',
            '    "name"   => "Aina Razali",',
            '    "course" => "FSWD",',
            '    "gpa"    => ___,',
            '];',
            'echo $student["id"];',
          ],
          blanks: ['"id"', '3.8'],
          hints: [
            'Array keys in an associative array are strings wrapped in quotes.',
            'GPA is a decimal number — no quotes needed.',
          ],
          solution: '$student = ["id" => "S001", "name" => "Aina Razali", "course" => "FSWD", "gpa" => 3.8];',
        },
        {
          type: 'spot-the-bug',
          title: 'The Wrong Index',
          instructions: 'The portal tries to display the first subject but shows nothing. Find the bug.',
          filename: 'subjects.php',
          lines: [
            '<?php',
            '$subjects = ["Mathematics", "English", "PHP Programming"];',
            'echo $subjects[3];',
          ],
          bugLine: 3,
          hints: [
            'PHP arrays start at index 0, not 1.',
            'The array has 3 items. What is the valid index range?',
          ],
          solution: 'Change $subjects[3] to $subjects[0] for the first item. Valid indexes are 0, 1, and 2.',
        },
        {
          type: 'fill-in-blank',
          title: 'Loop Through the Class List',
          instructions: 'Complete the foreach loop that prints every student name from the class array.',
          filename: 'class-list.php',
          template: [
            '<?php',
            '$class = [',
            '    ["name" => "Aina",  "marks" => 85],',
            '    ["name" => "Zara",  "marks" => 72],',
            '    ["name" => "Hafiz", "marks" => 59],',
            '];',
            '___ ($class ___ $student) {',
            '    echo $student["name"] . "<br>";',
            '}',
          ],
          blanks: ['foreach', 'as'],
          hints: [
            'The PHP loop designed for iterating arrays.',
            'The keyword that separates the array from the loop variable.',
          ],
          solution: 'foreach ($class as $student) { echo $student["name"]; }',
        },
        {
          type: 'be-the-interpreter',
          title: 'Read the Multidimensional Array',
          instructions: 'What does the last line print?',
          filename: 'roster.php',
          lines: [
            '<?php',
            '$class = [',
            '    ["name" => "Aina",  "marks" => 85],',
            '    ["name" => "Zara",  "marks" => 72],',
            '    ["name" => "Hafiz", "marks" => 59],',
            '];',
            'echo $class[1]["name"];',
          ],
          answer: 'Zara',
          hints: ['Index 1 is the second item. Which student is at position 1?'],
          explanation: 'Arrays are zero-indexed. $class[0] is Aina, $class[1] is Zara. ["name"] gives us the name key. Output: Zara.',
        },
      ],
    },

    // ── Lesson 6 ──────────────────────────────────────────
    'forms-and-superglobals': {
      slug: 'forms-and-superglobals',
      title: 'Forms & Superglobals',
      narrator: {
        name: 'Aina',
        emoji: '📝',
        text: 'The SMS portal has a student registration form. Now PHP needs to actually receive what the student typed. This is how the HTML front-end and PHP back-end shake hands.',
      },
      concepts: [
        {
          heading: 'Superglobals',
          calloutType: 'tip',
          body: '$_POST — data from a POST form submission\n$_GET — data from the URL query string\n$_SERVER — information about the HTTP request\nAll available everywhere in your script without declaring them.',
        },
        {
          heading: 'Always check isset() first',
          calloutType: 'warning',
          body: 'Accessing $_POST["name"] when the form hasn\'t been submitted causes an Undefined index notice. Always check isset($_POST["name"]) before reading it.',
        },
      ],
      exercises: [
        {
          type: 'fill-in-blank',
          title: 'Read the Registration Form',
          instructions: 'Complete the PHP that safely reads the student name from a POST form.',
          filename: 'process.php',
          template: [
            '<?php',
            'if (___($_POST["name"])) {',
            '    $name = $_POST___"name"___;',
            '    echo "Registered: " . $name;',
            '}',
          ],
          blanks: ['isset', '["', '"]'],
          hints: [
            'The function that checks whether a variable/key exists before you use it.',
            'Array keys in PHP use square brackets with a string key.',
          ],
          solution: 'if (isset($_POST["name"])) { $name = $_POST["name"]; echo ... }',
        },
        {
          type: 'fill-in-blank',
          title: 'Read from the URL',
          instructions: 'Complete the PHP that reads a "topic" parameter from the URL (?topic=PHP).',
          filename: 'view.php',
          template: [
            '<?php',
            '$topic = ___["topic"] ?? "General";',
            'echo "Topic: " . $topic;',
          ],
          blanks: ['$_GET'],
          hints: ['The superglobal for URL query string parameters is $_GET.'],
          solution: '$topic = $_GET["topic"] ?? "General";',
        },
        {
          type: 'be-the-interpreter',
          title: 'Predict the Output',
          instructions: 'A form with method="POST" sends name=Aina. What does this PHP script output?',
          filename: 'process.php',
          lines: [
            '<?php',
            '// Assume: $_POST["name"] = "Aina"',
            '$name = $_POST["name"] ?? "Guest";',
            'echo "Hello, " . $name . "!";',
          ],
          answer: 'Hello, Aina!',
          hints: ['The ?? operator returns the left side if it is set, otherwise the right side.'],
          explanation: '$_POST["name"] is "Aina", so the ?? fallback is not used. Output: Hello, Aina!',
        },
      ],
    },

    // ── Lesson 7 ──────────────────────────────────────────
    [modularCoding.slug]: modularCoding,

    'sessions-and-cookies': {
      slug: 'sessions-and-cookies',
      title: 'Sessions & Cookies',
      narrator: {
        name: 'Aina',
        emoji: '🍪',
        text: 'The SMS portal needs to remember which student is logged in as they move between pages. HTTP forgets everything after each request. Sessions are how PHP holds on to that information.',
      },
      concepts: [
        {
          heading: 'Sessions',
          calloutType: 'tip',
          body: 'Call session_start() before sending output when starting or resuming a session that uses cookies.\nUse $_SESSION["key"] = value to store session data on the server.\nData can persist across page loads until the session expires or is destroyed.',
        },
        {
          heading: 'Cookies',
          calloutType: 'tip',
          body: 'setcookie(name, value, expiry) asks the browser to store a small piece of data. Call it before sending output.\nOn a later request, read a matching cookie with $_COOKIE["name"].\nThe browser sends cookies only when their domain, path, security and other settings match the request.',
        },
      ],
      exercises: [
        {
          type: 'fill-in-blank',
          title: 'Start a Session and Store a User',
          instructions: 'Complete the login script that starts a session and stores the logged-in username.',
          filename: 'login.php',
          template: [
            '<?php',
            '___(  );',
            '$_SESSION___"user"___ = "Aina";',
            'echo "Session started for " . $_SESSION["user"];',
          ],
          blanks: ['session_start', '["', '"]'],
          hints: [
            'The PHP function that initialises or resumes a session.',
            'Session values are stored with square bracket notation like an array.',
          ],
          solution: 'session_start(); $_SESSION["user"] = "Aina";',
        },
        {
          type: 'spot-the-bug',
          title: 'The Broken Cookie',
          instructions: 'setcookie() is not setting the cookie correctly. Find the bug.',
          filename: 'cookie.php',
          lines: [
            '<?php',
            '// Store a "theme" preference for 7 days',
            'setcookie("theme", time() + (7 * 24 * 60 * 60), "dark");',
            'echo "Cookie set!";',
          ],
          bugLine: 3,
          hints: [
            'Check the order of arguments in setcookie().',
            'setcookie(name, value, expiry) — which argument is which?',
          ],
          solution: 'Arguments are in the wrong order. Correct: setcookie("theme", "dark", time() + (7 * 24 * 60 * 60));',
        },
      ],
    },

    // ── Lesson 8 ──────────────────────────────────────────
    'secure-coding': {
      slug: 'secure-coding',
      title: 'Secure Coding Practices',
      narrator: {
        name: 'Aina',
        emoji: '🔒',
        text: 'The portal is working — but Aina\'s supervisor notices a problem. Any student could inject malicious code into the name field. Time to learn how to defend against it.',
      },
      concepts: [
        {
          heading: 'Cross-Site Scripting (XSS)',
          calloutType: 'warning',
          body: 'If you echo user input directly, an attacker can inject <script> tags.\nAlways use htmlspecialchars($value, ENT_QUOTES, "UTF-8") before echoing anything a user typed.',
        },
        {
          heading: 'SQL Injection',
          calloutType: 'warning',
          body: 'Never put user input directly into a SQL string.\nUse mysqli prepared statements:\n$stmt = mysqli_prepare($conn, "SELECT * FROM users WHERE id = ?");\nmysqli_bind_param($stmt, "i", $id);\nmysqli_stmt_execute($stmt);',
        },
      ],
      exercises: [
        {
          type: 'spot-the-bug',
          title: 'Find the XSS Vulnerability',
          instructions: 'This script is vulnerable to Cross-Site Scripting. Find the line that needs sanitisation.',
          filename: 'profile.php',
          lines: [
            '<?php',
            'session_start();',
            '$username = $_POST["username"] ?? "";',
            'echo "Welcome, " . $username;',
            '// A user submitted: <script>alert("hacked")</script>',
          ],
          bugLine: 4,
          hints: [
            'The problem is on the line that echoes user input.',
            'What function wraps user input before echoing to prevent HTML injection?',
          ],
          solution: 'Wrap $username: echo "Welcome, " . htmlspecialchars($username, ENT_QUOTES, "UTF-8");',
        },
        {
          type: 'spot-the-bug',
          title: 'Find the SQL Injection Risk',
          instructions: 'This query is vulnerable to SQL injection. Identify the dangerous line.',
          filename: 'search.php',
          lines: [
            '<?php',
            '$conn = mysqli_connect("localhost", "root", "", "club_db");',
            '$id = $_GET["id"];',
            '$result = mysqli_query($conn, "SELECT * FROM members WHERE id = " . $id);',
            'echo mysqli_fetch_assoc($result)["name"];',
          ],
          bugLine: 4,
          hints: [
            'Look at how the user\'s $id is used in the SQL query.',
            'String concatenation of user input into SQL is never safe. Use mysqli_prepare() instead.',
          ],
          solution: 'Use a prepared statement: $stmt = mysqli_prepare($conn, "SELECT * FROM members WHERE id = ?"); mysqli_bind_param($stmt, "i", $id); mysqli_stmt_execute($stmt);',
        },
      ],
    },
  },
};
