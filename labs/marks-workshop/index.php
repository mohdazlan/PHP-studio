<?php
$students = require __DIR__ . '/data/students.php';
?>
<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Student marks</title>
<h1>Student marks</h1>
<?php include __DIR__ . '/views/announcement.php'; ?>
<?php foreach ($students as $id => $student): ?>
    <?php $status = $student['mark'] >= 60 ? 'Pass' : 'Review'; ?>
    <p><?= htmlspecialchars($student['name']) ?> · <?= $student['mark'] ?> · <?= $status ?></p>
    <a href="profile.php?id=<?= $id ?>">Open <?= htmlspecialchars($student['name']) ?>’s profile</a>
<?php endforeach; ?>
</html>
