<?php
require __DIR__ . '/includes/config.php';
if (!isset($_SESSION['username'])) {
    header('Location: login.php');
    exit;
}
$name = $_SESSION['username'];
include __DIR__ . '/includes/header.php';
?>
<h2>Welcome, <?= htmlspecialchars($name, ENT_QUOTES, 'UTF-8') ?>!</h2>
<?php include __DIR__ . '/includes/footer.php'; ?>
