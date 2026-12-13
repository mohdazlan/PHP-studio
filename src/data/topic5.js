/**
 * topic5.js — Advanced Features, AJAX & Deployment
 * Lesson type: concept cards + multiple-choice quiz
 */

export const topic5 = {
  id: '5',
  lessons: {

    'ajax-development': {
      slug: 'ajax-development',
      title: 'AJAX Development',
      narrator: {
        name: 'Your Instructor',
        emoji: '⚡',
        text: 'The club portal submits forms with a full page reload. AJAX lets us send and receive data in the background — no reload needed. Modern PHP apps use AJAX everywhere.',
      },
      concepts: [
        {
          heading: 'What is AJAX?',
          calloutType: 'tip',
          body: 'Asynchronous JavaScript And XML (despite the name, most modern AJAX uses JSON).\nThe browser makes an HTTP request in the background using fetch() or XMLHttpRequest.\nThe server (PHP) responds with JSON. JavaScript updates the DOM without a reload.',
        },
        {
          heading: 'The AJAX cycle',
          calloutType: 'do-this',
          body: '1. User action triggers JavaScript\n2. fetch("api.php", { method: "POST", body: formData })\n3. PHP processes the request, responds with JSON: echo json_encode($result);\n4. JavaScript receives the response and updates the page',
        },
        {
          heading: 'PHP JSON response',
          calloutType: 'tip',
          body: 'Set the content type first:\nheader("Content-Type: application/json");\necho json_encode(["success" => true, "message" => "Registered!"]);\nexit;',
        },
        {
          heading: 'Watch Out!',
          calloutType: 'warning',
          body: 'AJAX requests bypass normal browser navigation — your PHP sessions still work but you must call session_start() as usual. Also validate and sanitise data server-side — the browser sends the AJAX request, so it can be tampered with.',
        },
      ],
      quiz: [
        {
          question: 'What does PHP return in a typical AJAX endpoint?',
          choices: [
            'A full HTML page',
            'A JSON-encoded response',
            'A PHP array',
            'An XML document',
          ],
          correct: 1,
          explanation: 'PHP AJAX endpoints respond with JSON (json_encode()) and set the Content-Type header to application/json. JavaScript then parses the response.',
        },
        {
          question: 'Which JavaScript function is the modern way to make an AJAX request?',
          choices: ['XMLHttpRequest()', 'ajax()', 'fetch()', 'httpRequest()'],
          correct: 2,
          explanation: 'fetch() is the modern Promise-based API for HTTP requests. XMLHttpRequest is older and more verbose. fetch() is preferred in new code.',
        },
        {
          question: 'Your AJAX request returns an error but PHP has no bugs. What is a likely cause?',
          choices: [
            'PHP does not support AJAX',
            'The browser blocked JSON responses',
            'PHP output before the header() call caused a "headers already sent" error',
            'AJAX only works on HTTPS',
          ],
          correct: 2,
          explanation: 'Any PHP output (echo, whitespace, BOM) before header() causes "Cannot modify header information — headers already sent". Ensure no output precedes your headers.',
        },
      ],
    },

    'file-handling-upload': {
      slug: 'file-handling-upload',
      title: 'File Handling & Upload',
      narrator: {
        name: 'Your Instructor',
        emoji: '📁',
        text: 'Members want to upload their profile photos. File uploads are powerful — and dangerous if done wrong. We need to validate every upload server-side.',
      },
      concepts: [
        {
          heading: 'The $_FILES superglobal',
          calloutType: 'tip',
          body: '$_FILES["photo"]["name"]    — original filename\n$_FILES["photo"]["type"]    — MIME type (don\'t trust this!)\n$_FILES["photo"]["size"]    — size in bytes\n$_FILES["photo"]["tmp_name"] — temporary path on server\n$_FILES["photo"]["error"]   — error code (0 = success)',
        },
        {
          heading: 'Validate every upload',
          calloutType: 'warning',
          body: 'Never trust the browser-reported MIME type. Use finfo_file() for real MIME detection.\nCheck the file extension against an allowed list.\nLimit file size server-side (upload_max_filesize in php.ini and check $_FILES["photo"]["size"]).',
        },
        {
          heading: 'move_uploaded_file()',
          calloutType: 'do-this',
          body: 'The uploaded file is in a temp location. Move it to your uploads folder:\nmove_uploaded_file($_FILES["photo"]["tmp_name"], "uploads/" . $safeFilename);\nGenerate a safe filename — never use the original name directly.',
        },
        {
          heading: 'Reading and writing files',
          calloutType: 'tip',
          body: 'file_get_contents("file.txt") — read entire file as string\nfile_put_contents("log.txt", $data, FILE_APPEND) — append to a file\nfopen / fwrite / fclose — for large files or streaming',
        },
      ],
      quiz: [
        {
          question: 'Which $_FILES key gives you the actual server path of the uploaded temp file?',
          choices: ['name', 'type', 'tmp_name', 'path'],
          correct: 2,
          explanation: '$_FILES["field"]["tmp_name"] is the server\'s temporary path. You use this with move_uploaded_file() to save it permanently.',
        },
        {
          question: 'Why should you NOT trust $_FILES["photo"]["type"]?',
          choices: [
            'It is always empty',
            'The browser sets it and it can be faked by an attacker',
            'PHP does not populate that key',
            'It only works for image files',
          ],
          correct: 1,
          explanation: 'The MIME type in $_FILES comes from the browser and can be spoofed. Use PHP\'s finfo_file() to detect the actual MIME type server-side.',
        },
        {
          question: 'What is the purpose of move_uploaded_file()?',
          choices: [
            'Renames the original file on the user\'s computer',
            'Moves the temporary uploaded file to a permanent location on the server',
            'Validates the file type',
            'Sends the file to another server',
          ],
          correct: 1,
          explanation: 'PHP stores uploaded files temporarily. move_uploaded_file() moves the temp file to your chosen permanent location, e.g. uploads/.',
        },
      ],
    },

    'deployment-version-control': {
      slug: 'deployment-version-control',
      title: 'Deployment & Version Control',
      narrator: {
        name: 'Your Instructor',
        emoji: '🚀',
        text: 'The portal is ready. Now we get it onto a real server — safely, repeatably, with version control so we can roll back if something breaks.',
      },
      concepts: [
        {
          heading: 'Version Control with Git',
          calloutType: 'do-this',
          body: 'git init — start a repo\ngit add . — stage all changes\ngit commit -m "message" — save a snapshot\ngit push origin main — push to GitHub/GitLab\nCommit small and often. Write meaningful messages.',
        },
        {
          heading: '.gitignore',
          calloutType: 'warning',
          body: 'Never commit:\n• config.php (contains DB passwords)\n• .env files\n• vendor/ folder\n• uploads/ folder (user data)\nAdd these to .gitignore before your first commit.',
        },
        {
          heading: 'Production vs Development',
          calloutType: 'warning',
          body: 'On a production server:\n• Set display_errors = Off in php.ini\n• Set log_errors = On\n• Use HTTPS (SSL certificate)\n• Never show raw error messages to users',
        },
        {
          heading: 'Basic deployment checklist',
          calloutType: 'do-this',
          body: '1. Test everything locally on XAMPP\n2. Commit to Git\n3. Push to GitHub/GitLab\n4. SSH into server or use cPanel File Manager\n5. Pull latest code (git pull)\n6. Set correct file permissions (644 for files, 755 for dirs)\n7. Import DB schema\n8. Test on live URL',
        },
      ],
      quiz: [
        {
          question: 'Which of these should ALWAYS be in .gitignore?',
          choices: [
            'index.php',
            'config.php (containing database credentials)',
            'style.css',
            'README.md',
          ],
          correct: 1,
          explanation: 'config.php contains your database password. If it is committed and pushed to a public repo, your credentials are exposed. Add it to .gitignore and use an example config file instead.',
        },
        {
          question: 'On a production server, display_errors should be set to:',
          choices: ['On', 'Off', '1', 'E_ALL'],
          correct: 1,
          explanation: 'Display_errors must be Off in production. Showing PHP error messages to users exposes your code, file paths, and database structure to potential attackers.',
        },
        {
          question: 'What does git push origin main do?',
          choices: [
            'Downloads the latest code from the remote repository',
            'Creates a new branch called origin',
            'Uploads your local commits to the remote repository',
            'Merges two branches together',
          ],
          correct: 2,
          explanation: 'git push uploads your committed local changes to the remote (e.g. GitHub). "origin" is the remote name and "main" is the branch name.',
        },
      ],
    },
  },
};
