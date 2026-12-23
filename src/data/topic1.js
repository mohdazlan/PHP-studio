/**
 * topic1.js — Advanced Web Development Concepts
 * Lesson type: concept cards + multiple-choice quiz
 */

export const topic1 = {
  id: '1',
  lessons: {
    'front-end-vs-back-end': {
      slug: 'front-end-vs-back-end',
      title: 'Front-End vs Back-End vs Full Stack',
      narrator: {
        name: 'Your Instructor',
        emoji: '👨‍🏫',
        text: 'Before we write a single line of PHP, let\'s understand where it lives. Every website you visit is split into two worlds: what the browser sees, and what the server does.',
      },
      concepts: [
        {
          heading: 'Front-End',
          calloutType: 'tip',
          body: 'Everything the user sees and interacts with in the browser. HTML builds the structure, CSS styles it, JavaScript makes it dynamic. The browser does all the work.',
        },
        {
          heading: 'Back-End',
          calloutType: 'tip',
          body: 'The server side — hidden from the user. PHP, Python, Node.js, databases. When you submit a form, the back-end processes it, queries the database, and sends a response.',
        },
        {
          heading: 'Full Stack',
          calloutType: 'brain-teaser',
          body: 'A developer who works on both. This course makes you one: you already know HTML/CSS/JS, and now you\'re adding PHP + MySQL.',
        },
        {
          heading: 'Watch Out!',
          calloutType: 'warning',
          body: 'PHP code never runs in the browser. It runs on the server and produces HTML that the browser receives. If you try to open a .php file directly in your browser without a server, it won\'t work.',
        },
      ],
      quiz: [
        {
          question: 'Which technology runs on the server and is never sent to the browser?',
          choices: ['HTML', 'CSS', 'PHP source code', 'JavaScript'],
          correct: 2,
          explanation: 'PHP executes on the server. The browser only receives the HTML output that PHP produces — not the PHP code itself.',
        },
        {
          question: 'A student opens index.php by double-clicking it on their desktop. What happens?',
          choices: [
            'PHP runs and displays the page',
            'The browser shows the raw PHP code or a download prompt',
            'The browser converts PHP to HTML automatically',
            'Nothing — PHP files cannot be opened',
          ],
          correct: 1,
          explanation: 'PHP requires a server (like XAMPP) to execute. Without a server, the browser has no PHP interpreter, so it treats the file as plain text.',
        },
        {
          question: 'Which of these is a back-end responsibility?',
          choices: [
            'Animating a dropdown menu',
            'Styling a button with CSS',
            'Querying a database and returning results',
            'Validating email format with JavaScript before submission',
          ],
          correct: 2,
          explanation: 'Querying a database is a server-side operation. The other options all happen in the browser (front-end).',
        },
      ],
    },

    'client-server-architecture': {
      slug: 'client-server-architecture',
      title: 'Client-Server Architecture & Request/Response Cycle',
      narrator: {
        name: 'Your Instructor',
        emoji: '🌐',
        text: 'Every time a browser loads a PHP page, a conversation happens between two machines. Understanding this conversation is the foundation of everything we build.',
      },
      concepts: [
        {
          heading: 'The Request/Response Cycle',
          calloutType: 'do-this',
          body: 'Open your browser DevTools (F12 → Network tab), visit any website, and watch the requests appear. Each row is one request → one response.',
        },
        {
          heading: 'Step by step',
          calloutType: 'tip',
          body: '1. Browser sends an HTTP request to the server.\n2. Server receives it, runs PHP.\n3. PHP generates HTML (possibly querying a database).\n4. Server sends the HTML back as an HTTP response.\n5. Browser renders the HTML.',
        },
        {
          heading: 'HTTP Methods',
          calloutType: 'tip',
          body: 'GET — fetch a resource (URL visible, bookmarkable). POST — send data to the server (login forms, file uploads). Both end up in PHP via $_GET and $_POST.',
        },
        {
          heading: 'Status Codes',
          calloutType: 'warning',
          body: '200 = OK. 404 = Not Found. 500 = Server Error (often a PHP crash). When your PHP page shows blank, check the browser console for a 500.',
        },
      ],
      quiz: [
        {
          question: 'What HTTP method should a login form use?',
          choices: ['GET', 'POST', 'PUT', 'DELETE'],
          correct: 1,
          explanation: 'POST sends data in the request body, keeping it out of the URL. Never use GET for passwords — they appear in the URL and browser history.',
        },
        {
          question: 'PHP generates HTML on the server. When does the browser receive it?',
          choices: [
            'As PHP executes line by line in the browser',
            'Only after all PHP has finished executing and the server sends the response',
            'The browser and server execute PHP simultaneously',
            'The browser caches PHP and runs it offline',
          ],
          correct: 1,
          explanation: 'PHP runs entirely on the server. The browser receives a complete (or streamed) HTML response — it never sees the PHP source.',
        },
        {
          question: 'Your page returns HTTP 500. What does this usually mean?',
          choices: [
            'The page was not found',
            'The server executed PHP successfully',
            'A PHP error crashed the script',
            'The browser blocked the request',
          ],
          correct: 2,
          explanation: 'HTTP 500 (Internal Server Error) almost always means PHP threw a fatal error or uncaught exception. Check your PHP error log.',
        },
      ],
    },

    'mvc-pattern': {
      slug: 'mvc-pattern',
      title: 'MVC Pattern & Best Practices',
      narrator: {
        name: 'Your Instructor',
        emoji: '🏗',
        text: 'As your PHP files grow, mixing HTML, database queries, and logic in one file becomes a nightmare. MVC gives you a blueprint to separate concerns.',
      },
      concepts: [
        {
          heading: 'Model',
          calloutType: 'tip',
          body: 'Handles data: database queries, business rules, validation. A Model class (or file) knows nothing about HTML.',
        },
        {
          heading: 'View',
          calloutType: 'tip',
          body: 'Handles presentation: pure HTML templates with minimal PHP (just echo variables). No database calls here.',
        },
        {
          heading: 'Controller',
          calloutType: 'tip',
          body: 'The middle-man. Receives the HTTP request, calls the Model for data, passes data to the View. index.php is usually a controller entry point.',
        },
        {
          heading: 'Procedural MVC',
          calloutType: 'do-this',
          body: 'You don\'t need a framework for MVC. Even in vanilla PHP:\n• model/user.php — functions that query the DB\n• views/user.php — the HTML template\n• index.php — calls model, includes view',
        },
        {
          heading: 'Brain Teaser',
          calloutType: 'brain-teaser',
          body: 'You have a PHP file that connects to the database, runs a query, loops through results, AND echoes HTML. Which MVC rule does it break?',
        },
      ],
      quiz: [
        {
          question: 'Which MVC component should contain your SQL queries?',
          choices: ['Controller', 'View', 'Model', 'Router'],
          correct: 2,
          explanation: 'The Model handles all data access. This keeps queries reusable and separates data logic from presentation.',
        },
        {
          question: 'A View file contains: $pdo->query("SELECT * FROM users"). What is wrong?',
          choices: [
            'Nothing — Views can query the database',
            'The query uses wrong syntax',
            'Views should only display data, not fetch it',
            'Views cannot contain PHP',
          ],
          correct: 2,
          explanation: 'Views should receive data ready to display. Database calls in a View break separation of concerns and make code harder to maintain.',
        },
        {
          question: 'In a procedural PHP MVC, the Controller\'s job is to:',
          choices: [
            'Store data in the database',
            'Render HTML templates',
            'Receive requests, call the Model, pass data to the View',
            'Write CSS styles for the page',
          ],
          correct: 2,
          explanation: 'The Controller orchestrates: it handles the incoming request, delegates to the Model for data, and passes that data to the correct View.',
        },
      ],
    },

    'file-and-folder-naming': {
      slug: 'file-and-folder-naming',
      title: 'File & Folder Naming Conventions',
      narrator: {
        name: 'Your Instructor',
        emoji: '📁',
        text: 'Naming things well is one of the most underrated developer skills. And there\'s a trap waiting for every beginner: the rules for naming a PHP FILE are completely different from the rules for naming a PHP VARIABLE or FUNCTION. Mix them up and PHP will throw an error.',
      },
      concepts: [
        {
          heading: 'Two different worlds — two different rules',
          calloutType: 'warning',
          body: 'File and folder names are handled by the operating system and the web browser.\nPHP variable and function names are handled by the PHP parser.\n\nThese are NOT the same thing. A hyphen is perfectly legal in a filename.\nA hyphen in a variable name is a PHP syntax error — PHP reads it as the minus operator.\n\nuser-profile.php   ✅ valid filename\n$user-profile      ❌ PHP parse error (5 - profile)',
        },
        {
          heading: 'File & folder names — use lowercase-with-hyphens',
          calloutType: 'do-this',
          body: 'The operating system and browser do not care about PHP syntax. Use all-lowercase letters and hyphens for file and folder names — this is the web standard.\n\n✅  user-profile.php\n✅  includes/nav-bar.php\n✅  data/plantation-data.php\n✅  assets/css/main-style.css\n✅  assets/images/sago-palm.jpg\n\n❌  UserProfile.php    (camelCase — breaks on case-sensitive Linux servers)\n❌  nav bar.php         (space — breaks URLs completely)\n❌  navBar.php          (mixed case — risky on deployment)\n\nImportant: hyphens in a filename are fine because the filename goes inside a string when you include it:\n  require "includes/nav-bar.php";   ✅ valid PHP — the hyphen is inside quotes\n  $nav-bar = "value";               ❌ parse error — hyphen outside quotes is minus',
        },
        {
          heading: 'PHP variables — use $snake_case',
          calloutType: 'do-this',
          body: 'PHP variable names:\n  • Start with a dollar sign $\n  • Followed by a letter or underscore (never a digit)\n  • Can contain letters, digits, and underscores ONLY\n  • Hyphens are ILLEGAL — PHP treats - as subtraction\n\n✅  $user_name\n✅  $event_id\n✅  $is_logged_in\n✅  $total_price\n\n❌  $user-name    (parse error — reads as $user minus name)\n❌  $UserName     (works, but not the PHP convention)\n❌  $2fast        (cannot start with a digit)',
        },
        {
          heading: 'PHP functions — use snake_case()',
          calloutType: 'tip',
          body: 'PHP\'s own built-in functions use snake_case: strlen(), array_push(), mysqli_connect().\nFollow the same pattern for your own functions.\n\n✅  function get_user_name() { }\n✅  function display_events() { }\n✅  function calculate_total() { }\n\n❌  function get-user-name() { }   (parse error)\n❌  function GetUserName() { }     (works, but inconsistent with PHP style)',
        },
        {
          heading: 'PHP files always end in .php',
          calloutType: 'warning',
          body: 'A file saved as process.txt will not be executed by Apache — it will be served as plain text, exposing your source code to anyone who visits that URL.\nA file saved as process.php will be parsed by PHP and only the HTML output is sent to the browser.\nAlways use the .php extension for server-side scripts.',
        },
        {
          heading: 'Entry point: index.php',
          calloutType: 'tip',
          body: 'Apache automatically serves index.php when a folder is accessed without a filename.\nhttp://localhost/dfp40443/ loads dfp40443/index.php — no filename needed in the URL.\nThis is why every project has exactly one index.php at its root.',
        },
        {
          heading: 'Recommended project folder pattern (standard PHP norm)',
          calloutType: 'do-this',
          body: 'htdocs/\n  your-project/          ← folder name: lowercase-with-hyphens\n    index.php              ← entry point (home page)\n    about-us.php           ← public page at root (clean URL)\n    our-products.php       ← public page at root (no pages/ subfolder)\n    login.php              ← public auth page at root\n    includes/              ← reusable PHP partials (header.php, footer.php, db.php)\n    data/                  ← PHP data arrays (e.g. plantation-data.php)\n    assets/                ← static files only (not PHP)\n      css/\n      js/\n      images/\n    uploads/               ← user files (never commit to Git)\n    README.md              ← always present',
        },
        {
          heading: 'Why real PHP developers avoid a pages/ folder',
          calloutType: 'warning',
          body: 'Beginners sometimes dump sub-pages into a pages/ folder (pages/about-us.php) while leaving index.php at the root. In PHP, that creates an instant bug:\n\n1. Shared includes break relative paths — if includes/header.php loads assets/images/logo.png, it works on index.php, but breaks (404) on pages/about-us.php because it is one folder deeper.\n2. Every navigation link needs fragile ../ prefixes depending on which folder you are in.\n3. Visitors see messy URLs like /pages/about-us.php instead of /about-us.php.\n\nKeep public entry pages flat at the project root, and reserve subfolders strictly for roles: includes/, data/, assets/, and uploads/.',
        },
        {
          heading: 'What goes in a README.md?',
          calloutType: 'brain-teaser',
          body: 'README.md is the front door of your project. It is the first file a lecturer, employer, or collaborator reads — before looking at a single line of code.\n\nA good README answers five questions:\n\n1. What does this project do?\n   "A membership portal for the IT Club. Students can register, log in, and view upcoming events."\n\n2. How do I run it locally?\n   "Copy the folder to htdocs/. Import club_db.sql into phpMyAdmin. Open http://localhost/club-portal/."\n\n3. What do I need installed?\n   "XAMPP 8.x (PHP 8.1+, MySQL 8.0, Apache 2.4)"\n\n4. What is the folder structure?\n   A short tree diagram (like the one above).\n\n5. Who made it and why?\n   Your name, student ID, course code, and submission date.',
        },
        {
          heading: 'Why .md (Markdown)?',
          calloutType: 'tip',
          body: 'Markdown is plain text with simple formatting rules:\n  # Heading 1\n  ## Heading 2\n  **bold**   *italic*\n  - bullet\n  `inline code`\n\nGitHub, GitLab, and VS Code all render it automatically — your README looks polished with zero extra tooling.',
        },
        {
          heading: 'Watch Out! — Case sensitivity on deployment',
          calloutType: 'warning',
          body: 'Windows (XAMPP) is case-insensitive:\n  include("Includes/Header.php")  ← works on Windows\n\nLinux web servers are case-sensitive:\n  include("Includes/Header.php")  ← FATAL ERROR if file is includes/header.php\n\nRule: always match the exact case of the actual filename in every include/require.\nIf the file is header.php, write "header.php" — not "Header.php", not "HEADER.PHP".',
        },
      ],
      quiz: [
        {
          question: 'A student writes $event-name = "PHP Night"; in their script. What happens?',
          choices: [
            'PHP creates a variable called $event-name',
            'PHP throws a parse error — hyphens are not allowed in variable names',
            'PHP converts the hyphen to an underscore automatically',
            'The script runs but $event-name is always empty',
          ],
          correct: 1,
          explanation: 'PHP reads $event-name as $event minus name — a subtraction expression, not a variable name. Use $event_name (underscore) instead. Hyphens are only valid in file and folder names.',
        },
        {
          question: 'Which of these is the correct way to name a PHP file for a user profile page?',
          choices: [
            'UserProfile.php',
            'user profile.php',
            'user-profile.php',
            '$user_profile.php',
          ],
          correct: 2,
          explanation: 'File names use lowercase-with-hyphens (user-profile.php). Spaces break URLs. CamelCase causes case-sensitivity problems on Linux servers. Dollar signs are for PHP variables, not filenames.',
        },
        {
          question: 'You write include("Includes/Header.php") and it works on XAMPP but fails on the live server. Why?',
          choices: [
            'PHP versions differ between XAMPP and the server',
            'Windows is case-insensitive; the Linux live server is case-sensitive — the actual file is includes/header.php',
            'include() does not support subfolders',
            'The live server blocks uppercase folder names',
          ],
          correct: 1,
          explanation: 'Windows file systems accept any casing. Linux file systems are case-sensitive — includes/ and Includes/ are different folders. Always match the exact case of your actual file and folder names.',
        },
        {
          question: 'What is the most important thing a README.md must tell the reader?',
          choices: [
            'The developer\'s GitHub username',
            'What the project does and how to run it locally',
            'The line count of every PHP file',
            'Which version of Windows was used',
          ],
          correct: 1,
          explanation: 'The two non-negotiable README sections are: what the project does (purpose) and how to run it locally (setup steps). Without these, neither a lecturer nor a collaborator can evaluate or use your work.',
        },
      ],
    },

    'dev-environment-setup': {
      slug: 'dev-environment-setup',
      title: 'Advanced Development Environment Setup',
      narrator: {
        name: 'Your Instructor',
        emoji: '🛠',
        text: 'You\'ve used XAMPP before. Now let\'s set it up properly — with error reporting on, a sensible folder structure, and the browser DevTools habits that will save you hours of debugging.',
      },
      concepts: [
        {
          heading: 'Turn on error reporting',
          calloutType: 'do-this',
          body: 'At the top of every PHP file during development:\n\nini_set("display_errors", 1);\nini_set("display_startup_errors", 1);\nerror_reporting(E_ALL);\n\nWithout this, PHP errors are silent and you will stare at a blank page.',
        },
        {
          heading: 'htdocs folder structure',
          calloutType: 'tip',
          body: 'Keep each project in its own subfolder:\nhtdocs/\n  dfp40443/\n    index.php\n    includes/\n    views/\n    public/\nAccess it at: http://localhost/dfp40443/',
        },
        {
          heading: 'PHP error log',
          calloutType: 'tip',
          body: 'XAMPP writes errors to apache/logs/error.log. If the browser shows nothing but you know PHP crashed, check the log. Add tail -f to watch it live in Git Bash.',
        },
        {
          heading: 'php.ini settings to know',
          calloutType: 'warning',
          body: 'display_errors = On (development only — NEVER on production)\nerror_reporting = E_ALL\nmax_execution_time = 30\nupload_max_filesize = 8M\nChange these in C:/xampp/php/php.ini and restart Apache.',
        },
        {
          heading: 'DevTools + Network tab habit',
          calloutType: 'do-this',
          body: 'Keep DevTools open while developing PHP. Network tab shows every request and response. Console tab shows JavaScript errors. If a form submit does nothing, the Network tab will tell you whether the request was sent and what status code came back.',
        },
      ],
      quiz: [
        {
          question: 'Which ini_set call makes PHP display errors in the browser during development?',
          choices: [
            'ini_set("show_errors", true)',
            'ini_set("display_errors", 1)',
            'ini_set("error_display", "on")',
            'error_reporting(E_NONE)',
          ],
          correct: 1,
          explanation: 'ini_set("display_errors", 1) is the correct call. Combined with error_reporting(E_ALL) it shows all errors in the browser.',
        },
        {
          question: 'You change php.ini but errors still don\'t display. What is the most likely reason?',
          choices: [
            'PHP does not support error display',
            'You need to restart Apache in XAMPP',
            'The browser is blocking error messages',
            'php.ini only applies to .html files',
          ],
          correct: 1,
          explanation: 'php.ini changes require an Apache restart to take effect. In XAMPP, stop and start Apache in the Control Panel.',
        },
        {
          question: 'Your PHP page is completely blank — no content, no error. What should you check first?',
          choices: [
            'Refresh the browser with Ctrl+Shift+R',
            'Check the Apache error log for a fatal PHP error',
            'Reinstall XAMPP',
            'The page is working correctly — blank is valid output',
          ],
          correct: 1,
          explanation: 'A completely blank page with no error usually means PHP crashed fatally. The error log at apache/logs/error.log will show the actual message.',
        },
      ],
    },
  },
};
