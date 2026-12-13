/**
 * topic4.js — Building Dynamic Web Applications
 * Lesson type: Head First exercises
 */

export const topic4 = {
  id: '4',
  lessons: {

    'user-authentication': {
      slug: 'user-authentication',
      title: 'User Authentication & Authorization',
      narrator: {
        name: 'Aina',
        emoji: '🔑',
        text: 'The club portal needs a login system. But storing passwords as plain text is a security disaster waiting to happen. PHP gives us the right tools — let\'s use them.',
      },
      concepts: [
        {
          heading: 'Never store plain-text passwords',
          calloutType: 'warning',
          body: 'Use password_hash($password, PASSWORD_DEFAULT) to store passwords.\nUse password_verify($input, $hash) to check them.\nNever use MD5 or SHA1 for passwords.',
        },
        {
          heading: 'Session-based login flow',
          calloutType: 'tip',
          body: '1. User submits credentials\n2. PHP queries DB for the user\n3. password_verify() checks the password\n4. On success: session_start(); $_SESSION["user_id"] = $user["id"];\n5. On every protected page: check $_SESSION["user_id"] or redirect',
        },
      ],
      exercises: [
        {
          type: 'spot-the-bug',
          title: 'Find the Password Vulnerability',
          instructions: 'This registration script has a critical security flaw. Find it.',
          filename: 'register.php',
          lines: [
            '<?php',
            '$conn     = mysqli_connect("localhost", "root", "", "club_db");',
            '$username = $_POST["username"];',
            '$password = $_POST["password"];',
            '$sql = "INSERT INTO users (username, password) VALUES (\'$username\', \'$password\')";',
            'mysqli_query($conn, $sql);',
          ],
          bugLine: 5,
          hints: [
            'Look at what is being stored in the password column on line 5.',
            'Storing a plain-text password is never acceptable. What function should wrap $password?',
          ],
          solution: 'Hash the password before inserting: $hashed = password_hash($password, PASSWORD_DEFAULT); then use $hashed in the SQL string.',
        },
        {
          type: 'fill-in-blank',
          title: 'Verify the Login',
          instructions: 'Complete the login check using PHP\'s password verification function.',
          filename: 'login.php',
          template: [
            '<?php',
            'session_start();',
            '// $user is fetched from the DB',
            'if (___($inputPassword, $user["password"])) {',
            '    $_SESSION["user_id"] = $user___"id"___;',
            '    header("Location: dashboard.php");',
            '}',
          ],
          blanks: ['password_verify', '["', '"]'],
          hints: [
            'The PHP function that compares a plain-text password against a stored hash.',
            'Session values use array bracket notation.',
          ],
          solution: 'if (password_verify($inputPassword, $user["password"])) { $_SESSION["user_id"] = $user["id"]; }',
        },
      ],
    },

    'frontend-backend-integration': {
      slug: 'frontend-backend-integration',
      title: 'Integration of Front-End & Back-End',
      narrator: {
        name: 'Aina',
        emoji: '🔗',
        text: 'HTML forms talk to PHP. PHP generates HTML. When both sides are built by the same developer, things can go very smoothly — or very wrong.',
      },
      concepts: [
        {
          heading: 'The form-to-PHP handoff',
          calloutType: 'tip',
          body: '<form method="POST" action="process.php">\n  <input name="email" type="email">\n  <button type="submit">Submit</button>\n</form>\nEvery input\'s name attribute becomes a key in $_POST.',
        },
        {
          heading: 'PHP generates HTML',
          calloutType: 'do-this',
          body: 'PHP can echo HTML or use "here" mode. Never mix complex logic with HTML output — keep it clean:\n<?php if ($error): ?>\n  <p class="error"><?= htmlspecialchars($error) ?></p>\n<?php endif; ?>',
        },
      ],
      exercises: [
        {
          type: 'be-the-interpreter',
          title: 'What Does PHP Receive?',
          instructions: 'A student submits this form. What is the value of $_POST["topic"] in PHP?',
          filename: 'form.html + process.php',
          lines: [
            '<!-- HTML form -->',
            '<form method="POST" action="process.php">',
            '  <input type="text" name="topic" value="PHP Forms">',
            '  <button>Submit</button>',
            '</form>',
            '',
            '<?php // process.php',
            'echo $_POST["topic"];',
          ],
          answer: 'PHP Forms',
          hints: ['The input\'s name attribute is "topic" and its value is "PHP Forms".'],
          explanation: 'The form sends name=topic with value "PHP Forms" via POST. $_POST["topic"] equals "PHP Forms".',
        },
        {
          type: 'fill-in-blank',
          title: 'Display Errors Safely',
          instructions: 'Complete the PHP template that safely displays a validation error.',
          filename: 'form.php',
          template: [
            '<?php',
            '$error = $_POST["email"] ?? "";',
            'if (___($error)): ?>',
            '  <p class="error"><?= ___(  $error, ENT_QUOTES, "UTF-8") ?></p>',
            '<?php endif; ?>',
          ],
          blanks: ['!empty', 'htmlspecialchars'],
          hints: [
            'Check whether the error string is not empty before showing it.',
            'The PHP function that converts HTML special characters to safe entities.',
          ],
          solution: 'if (!empty($error)): ... htmlspecialchars($error, ENT_QUOTES, "UTF-8")',
        },
      ],
    },

    'form-processing-validation': {
      slug: 'form-processing-validation',
      title: 'Form Processing and Validation',
      narrator: {
        name: 'Aina',
        emoji: '✅',
        text: 'The registration form is live. But what if a student submits an empty name, or types an invalid email? We need server-side validation.',
      },
      concepts: [
        {
          heading: 'filter_input — built-in validation',
          calloutType: 'tip',
          body: 'PHP has built-in filters:\nfilter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL)\nReturns the value if valid, or false/null if not.\nAlways validate on the server — JavaScript validation can be bypassed.',
        },
        {
          heading: 'trim() before you validate',
          calloutType: 'do-this',
          body: 'Users add accidental spaces. Always trim() input before checking if it is empty or valid:\n$name = trim($_POST["name"] ?? "");',
        },
      ],
      exercises: [
        {
          type: 'fill-in-blank',
          title: 'Validate an Email Address',
          instructions: 'Use PHP\'s built-in email validation filter.',
          filename: 'validate.php',
          template: [
            '<?php',
            '$email = ___(INPUT_POST, "email", ___);',
            'if ($email === false) {',
            '    echo "Invalid email address.";',
            '} else {',
            '    echo "Valid: " . htmlspecialchars($email, ENT_QUOTES, "UTF-8");',
            '}',
          ],
          blanks: ['filter_input', 'FILTER_VALIDATE_EMAIL'],
          hints: [
            'The PHP function that reads and filters input from superglobals.',
            'The constant that checks whether a value is a valid email address.',
          ],
          solution: '$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);',
        },
        {
          type: 'spot-the-bug',
          title: 'The Unsafe Output',
          instructions: 'Find the line that outputs user input without sanitisation.',
          filename: 'result.php',
          lines: [
            '<?php',
            '$name = trim($_POST["name"] ?? "");',
            '$email = filter_input(INPUT_POST, "email", FILTER_VALIDATE_EMAIL);',
            'echo "Name: " . $name;',
            'echo "Email: " . htmlspecialchars($email, ENT_QUOTES, "UTF-8");',
          ],
          bugLine: 4,
          hints: [
            'One of the echo lines outputs a variable without sanitising it.',
            '$name comes from user input. What function should wrap it before echoing?',
          ],
          solution: 'Wrap $name: echo "Name: " . htmlspecialchars($name, ENT_QUOTES, "UTF-8");',
        },
      ],
    },

    'multi-page-application': {
      slug: 'multi-page-application',
      title: 'Multi-Page Application Development',
      narrator: {
        name: 'Aina',
        emoji: '📄',
        text: 'The portal has ten pages. Copying the header and footer into every file is a maintenance nightmare. PHP\'s include/require lets us build pages like LEGO.',
      },
      concepts: [
        {
          heading: 'include vs require',
          calloutType: 'tip',
          body: 'include "header.php" — warns and continues if file is missing\nrequire "header.php" — fatal error if file is missing\nUse require for files that are essential (database connection, auth checks).',
        },
        {
          heading: 'include_once and require_once',
          calloutType: 'tip',
          body: 'Prevent double-inclusion of files that define functions or classes:\nrequire_once "config.php";\nSafe to call multiple times — PHP skips the second include.',
        },
      ],
      exercises: [
        {
          type: 'code-magnets',
          title: 'Assemble the Page Structure',
          instructions: 'Drag the tokens to build a properly structured PHP page with header and footer includes.',
          filename: 'events.php',
          scaffold: [
            '<?php',
            null,
            '?>',
            '<!DOCTYPE html>',
            '<html>',
            null,
            '<body>',
            '  <h1>Events</h1>',
            null,
            '</body></html>',
          ],
          slots: [
            'require_once "config.php";',
            '<?php require "includes/header.php"; ?>',
            '<?php require "includes/footer.php"; ?>',
          ],
          pool: [
            'require_once "config.php";',
            '<?php require "includes/header.php"; ?>',
            '<?php require "includes/footer.php"; ?>',
            'include "config.php";',
            'echo "<head></head>";',
          ],
          hints: [
            'The first slot sets up the config — use require_once for essential files.',
            'The second slot inserts the HTML header after the opening <html> tag.',
            'The third slot inserts the footer just before closing </body>.',
          ],
          solution: 'Slot 1: require_once "config.php";   Slot 2: <?php require "includes/header.php"; ?>   Slot 3: <?php require "includes/footer.php"; ?>',
        },
        {
          type: 'fill-in-blank',
          title: 'Protect a Page with Auth Check',
          instructions: 'Complete the auth guard that redirects unauthenticated users to the login page.',
          filename: 'dashboard.php',
          template: [
            '<?php',
            'session_start();',
            'if (!isset($_SESSION___"user_id"___)) {',
            '    ___(  "Location: login.php");',
            '    exit;',
            '}',
          ],
          blanks: ['["', '"]', 'header'],
          hints: [
            'Session values use array bracket notation.',
            'The PHP function that sends an HTTP response header, used here to redirect.',
          ],
          solution: 'if (!isset($_SESSION["user_id"])) { header("Location: login.php"); exit; }',
        },
      ],
    },
  },
};
