<?php
$page_title = "Change Admin Password";
require_once __DIR__ . '/header.php';

$error = '';
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $current = $_POST['current_password'] ?? '';
    $new = $_POST['new_password'] ?? '';
    $confirm = $_POST['confirm_password'] ?? '';

    $stmt = $db->prepare("SELECT * FROM admin_users WHERE id = ?");
    $stmt->execute([$_SESSION['admin_user_id']]);
    $user = $stmt->fetch();

    if ($user && password_verify($current, $user['password_hash'])) {
        if (strlen($new) >= 6) {
            if ($new === $confirm) {
                $new_hash = password_hash($new, PASSWORD_DEFAULT);
                $upd = $db->prepare("UPDATE admin_users SET password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
                $upd->execute([$new_hash, $_SESSION['admin_user_id']]);
                set_flash_message('success', 'Your password has been changed successfully.');
                echo '<script>window.location.href="change-password.php";</script>';
                exit;
            } else {
                $error = 'New password and confirmation do not match.';
            }
        } else {
            $error = 'New password must be at least 6 characters.';
        }
    } else {
        $error = 'Current password is incorrect.';
    }
}
?>

<div class="card" style="max-width: 500px; margin: 0 auto; padding: 32px;">
    <div class="card-header">
        <div>
            <div class="card-title">Security Credentials</div>
            <div class="card-subtitle">Update your administrative login password</div>
        </div>
    </div>

    <?php if (!empty($error)): ?>
        <div class="alert alert-danger"><?php echo htmlspecialchars($error); ?></div>
    <?php endif; ?>

    <form method="POST" action="change-password.php">
        <div class="form-group">
            <label class="form-label">Current Password</label>
            <div style="position:relative;">
                <input type="password" name="current_password" id="cp_curr" required placeholder="Enter current password" style="width:100%;padding:12px 44px 12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;box-sizing:border-box;">
                <button type="button" onclick="togglePw('cp_curr', this)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:12px;font-weight:600;color:#64748b;">Show</button>
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">New Password</label>
            <div style="position:relative;">
                <input type="password" name="new_password" id="cp_new" required placeholder="Minimum 6 characters" style="width:100%;padding:12px 44px 12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;box-sizing:border-box;">
                <button type="button" onclick="togglePw('cp_new', this)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:12px;font-weight:600;color:#64748b;">Show</button>
            </div>
        </div>

        <div class="form-group">
            <label class="form-label">Confirm New Password</label>
            <div style="position:relative;">
                <input type="password" name="confirm_password" id="cp_conf" required placeholder="Re-enter new password" style="width:100%;padding:12px 44px 12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:14px;box-sizing:border-box;">
                <button type="button" onclick="togglePw('cp_conf', this)" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;font-size:12px;font-weight:600;color:#64748b;">Show</button>
            </div>
        </div>

        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px; padding: 12px;">
            Update Password &rarr;
        </button>
    </form>
    <script>
    function togglePw(id, btn) {
        const el = document.getElementById(id);
        if (!el) return;
        const isPw = el.type === 'password';
        el.type = isPw ? 'text' : 'password';
        btn.textContent = isPw ? 'Hide' : 'Show';
    }
    </script>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

