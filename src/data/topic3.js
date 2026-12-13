/**
 * topic3.js — Database Integration with MySQL
 * Lesson type: Head First exercises
 * Uses procedural mysqli_* — no PDO.
 */

export const topic3 = {
  id: '3',
  lessons: {

    'database-design-setup': {
      slug: 'database-design-setup',
      title: 'Database Design & Setup',
      narrator: {
        name: 'Aina',
        emoji: '🗄',
        text: 'The club portal needs to store members, events, and registrations. Before writing a single PHP query, we design the database and connect to it using PHP\'s built-in mysqli functions.',
      },
      concepts: [
        {
          heading: 'mysqli_connect() — connecting to MySQL',
          calloutType: 'tip',
          body: '$conn = mysqli_connect("localhost", "root", "", "club_db");\nThe four arguments are: host, username, password, database name.\nThis returns a connection resource you pass to every subsequent query.',
        },
        {
          heading: 'Always check the connection',
          calloutType: 'warning',
          body: 'If mysqli_connect() fails it returns false.\nCheck with: if (!$conn) { die("Connection failed: " . mysqli_connect_error()); }\nWithout this check, every query below will fail silently.',
        },
        {
          heading: 'mysqli_close()',
          calloutType: 'tip',
          body: 'Close the connection when you are done:\nmysqli_close($conn);\nPHP closes it automatically at the end of the script, but explicit close is good practice.',
        },
      ],
      exercises: [
        {
          type: 'code-magnets',
          title: 'Build the Members Table',
          instructions: 'Drag the tokens into the correct slots to form a valid CREATE TABLE statement.',
          filename: 'schema.sql',
          scaffold: [
            'CREATE TABLE members (',
            null,
            '    name VARCHAR(100) NOT NULL,',
            '    email VARCHAR(150) NOT NULL UNIQUE,',
            null,
            ');',
          ],
          slots: [
            '    id INT AUTO_INCREMENT PRIMARY KEY,',
            '    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
          ],
          pool: [
            '    id INT AUTO_INCREMENT PRIMARY KEY,',
            '    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
            '    id VARCHAR(10) PRIMARY KEY,',
            '    created_at DATE NOT NULL,',
          ],
          hints: [
            'The first slot is the primary key column — it should auto-increment.',
            'The last slot tracks when the record was created using a timestamp.',
          ],
          solution: 'Slot 1: id INT AUTO_INCREMENT PRIMARY KEY,   Slot 2: created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
        },
        {
          type: 'fill-in-blank',
          title: 'Connect to the Database',
          instructions: 'Complete the mysqli connection script with error checking.',
          filename: 'db.php',
          template: [
            '<?php',
            '$conn = ___(  "localhost", "root", "", "club_db");',
            'if (!$conn) {',
            '    die("Connection failed: " . ___());',
            '}',
          ],
          blanks: ['mysqli_connect', 'mysqli_connect_error'],
          hints: [
            'The procedural mysqli function that opens a database connection.',
            'The function that returns the last connection error message.',
          ],
          solution: '$conn = mysqli_connect("localhost", "root", "", "club_db"); if (!$conn) { die(mysqli_connect_error()); }',
        },
      ],
    },

    'crud-with-php': {
      slug: 'crud-with-php',
      title: 'CRUD Operations with PHP',
      narrator: {
        name: 'Aina',
        emoji: '📋',
        text: 'Create, Read, Update, Delete — these four operations are the heartbeat of every database-driven web app. We\'ll build each one using procedural mysqli.',
      },
      concepts: [
        {
          heading: 'mysqli_query() for simple queries',
          calloutType: 'tip',
          body: '$result = mysqli_query($conn, "SELECT * FROM members");\nReturns a result object on SELECT, or true/false on INSERT/UPDATE/DELETE.\nAlways check the return value — false means the query failed.',
        },
        {
          heading: 'mysqli_fetch_assoc() to read rows',
          calloutType: 'tip',
          body: 'while ($row = mysqli_fetch_assoc($result)) {\n    echo $row["name"];\n}\nEach call returns the next row as an associative array, or false when done.',
        },
        {
          heading: 'Never put user input directly in a query',
          calloutType: 'warning',
          body: 'BAD:  mysqli_query($conn, "SELECT * FROM members WHERE id = " . $_GET["id"]);\nThis is SQL injection. Use prepared statements (covered in the next lesson).',
        },
      ],
      exercises: [
        {
          type: 'fill-in-blank',
          title: 'Insert a New Member',
          instructions: 'Complete the INSERT query using mysqli_query().',
          filename: 'create.php',
          template: [
            '<?php',
            '$name  = "Aina";',
            '$email = "aina@example.com";',
            '$sql = "INSERT INTO members (name, email) VALUES (\'$name\', \'$email\')";',
            '$ok = ___(  $conn, $sql);',
            'if ($ok) { echo "Member added!"; }',
          ],
          blanks: ['mysqli_query'],
          hints: ['The function that sends a SQL query to the connected MySQL server.'],
          solution: '$ok = mysqli_query($conn, $sql);',
        },
        {
          type: 'fill-in-blank',
          title: 'Fetch All Members',
          instructions: 'Complete the SELECT query and loop through all rows.',
          filename: 'read.php',
          template: [
            '<?php',
            '$result = mysqli_query($conn, "SELECT * FROM members");',
            'while ($row = ___(  $result)) {',
            '    echo $row___"name"___ . "<br>";',
            '}',
          ],
          blanks: ['mysqli_fetch_assoc', '["', '"]'],
          hints: [
            'The function that returns the next row of a result set as an associative array.',
            'Array keys use square bracket notation.',
          ],
          solution: 'while ($row = mysqli_fetch_assoc($result)) { echo $row["name"]; }',
        },
        {
          type: 'spot-the-bug',
          title: 'The Broken Fetch Loop',
          instructions: 'This fetch loop runs but never displays any members. Find the bug.',
          filename: 'list.php',
          lines: [
            '<?php',
            '$result = mysqli_query($conn, "SELECT * FROM members");',
            'while ($row == mysqli_fetch_assoc($result)) {',
            '    echo $row["name"] . "<br>";',
            '}',
          ],
          bugLine: 3,
          hints: [
            'Look at the loop condition carefully.',
            'You are comparing with == but should be assigning with =.',
          ],
          solution: 'Change == to = : while ($row = mysqli_fetch_assoc($result))',
        },
      ],
    },

    'advanced-db-features': {
      slug: 'advanced-db-features',
      title: 'Advanced Database Features',
      narrator: {
        name: 'Aina',
        emoji: '🔬',
        text: 'Simple queries built directly with user input are a SQL injection risk. Prepared statements with mysqli_prepare() let us safely use user data in queries.',
      },
      concepts: [
        {
          heading: 'Prepared statements — the safe way',
          calloutType: 'do-this',
          body: '// 1. Prepare\n$stmt = mysqli_prepare($conn, "SELECT * FROM members WHERE id = ?");\n// 2. Bind the user value\nmysqli_bind_param($stmt, "i", $id);  // "i" = integer\n// 3. Execute\nmysqli_stmt_execute($stmt);\n// 4. Get results\n$result = mysqli_stmt_get_result($stmt);\n$row = mysqli_fetch_assoc($result);',
        },
        {
          heading: 'Type codes for mysqli_bind_param()',
          calloutType: 'tip',
          body: '"i" — integer\n"s" — string\n"d" — double (decimal)\n"b" — blob\nIf you have two strings: mysqli_bind_param($stmt, "ss", $name, $email)',
        },
      ],
      exercises: [
        {
          type: 'be-the-interpreter',
          title: 'Predict the Query Result',
          instructions: 'The members table has: id=1 name=Aina, id=2 name=Zara, id=3 name=Aina. What number does this query echo?',
          filename: 'count.php',
          lines: [
            '<?php',
            '// members table: 3 rows, 2 with name="Aina"',
            '$result = mysqli_query($conn, "SELECT COUNT(*) AS total FROM members WHERE name = \'Aina\'");',
            '$row = mysqli_fetch_assoc($result);',
            'echo $row["total"];',
          ],
          answer: '2',
          hints: ['COUNT(*) counts all rows that match the WHERE condition. How many rows have name="Aina"?'],
          explanation: 'Two members have name="Aina" (id=1 and id=3). COUNT(*) returns 2, stored in the alias "total".',
        },
        {
          type: 'fill-in-blank',
          title: 'Complete the Prepared Statement',
          instructions: 'Fill in the prepared statement that safely fetches a member by their ID.',
          filename: 'member.php',
          template: [
            '<?php',
            '$stmt = ___(  $conn, "SELECT * FROM members WHERE id = ?");',
            '___(  $stmt, "i", $id);',
            'mysqli_stmt_execute($stmt);',
            '$result = mysqli_stmt_get_result($stmt);',
            '$member = mysqli_fetch_assoc($result);',
          ],
          blanks: ['mysqli_prepare', 'mysqli_bind_param'],
          hints: [
            'The function that prepares a SQL statement with ? placeholders.',
            'The function that binds a PHP variable to a ? placeholder, with a type code.',
          ],
          solution: '$stmt = mysqli_prepare($conn, "... WHERE id = ?"); mysqli_bind_param($stmt, "i", $id);',
        },
      ],
    },
  },
};
