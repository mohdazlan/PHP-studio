<?php
$students = require __DIR__ . '/data/students.php';
$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);
if (!is_int($id) || !isset($students[$id])) {
    http_response_code(404);
    exit('Student not found');
}
$student = $students[$id];
$status = $student['mark'] > 60 ? 'Pass' : 'Review';
?>
<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Student profile</title>
<h1>Student profile</h1>
<p><?= htmlspecialchars($student['name']) ?> · <?= $student['mark'] ?> · <?= $status ?></p>
<a href="index.php">Back to marks</a>
</html>
