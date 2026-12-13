<?php
require __DIR__ . '/includes/config.php';
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['username'] ?? '';
    $password = $_POST['password'] ?? '';
    if ($username === $demo_username && $password === $demo_password) {
        session_regenerate_id(true);
        $_SESSION['username'] = $username;
        header('Location: welcome.php');
        exit;
    }
    unset($_SESSION['username']);
    $error = 'Try the demo credentials again.';
}
include __DIR__ . '/includes/header.php';
?>
<h2>Log in</h2>
<p>Demo username: azlan · password: 123azlan</p>
<?php if ($error): ?><p><?= $error ?></p><?php endif; ?>
<form method="post">
    <label>Username <input name="username" required></label>
    <label>Password <input name="password" type="password" required></label>
    <button>Log in</button>
</form>
<?php include __DIR__ . '/includes/footer.php'; ?>
