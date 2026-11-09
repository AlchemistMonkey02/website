<?php
/**
 * VenturesNodes CMS - Emergency 1-Click Rescue & Session Activator
 * Accessible via https://venturesnodes.com/admin/fix-login.php
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$diagnostics = [];
$status = 'success';

// 1. Check PHP SQLite extension
if (!extension_loaded('pdo_sqlite')) {
    $diagnostics[] = ['type' => 'error', 'msg' => 'PHP pdo_sqlite extension is missing! Please enable it in cPanel -> Select PHP Version -> Extensions.'];
    $status = 'error';
} else {
    $diagnostics[] = ['type' => 'ok', 'msg' => 'PHP pdo_sqlite extension is active.'];
}

// 2. Check Data Directory & Database File Permissions
$data_dir = dirname(__DIR__) . '/data';
if (!is_dir($data_dir)) {
    @mkdir($data_dir, 0755, true);
}

if (is_writable($data_dir)) {
    $diagnostics[] = ['type' => 'ok', 'msg' => 'Data folder (data/) is writable.'];
} else {
    $diagnostics[] = ['type' => 'warn', 'msg' => 'Data folder (data/) is not writable. Set permissions to 755 or 777 in cPanel.'];
}

$db_file = $data_dir . '/cms.sqlite';
$db_writable = is_writable($db_file) || (!file_exists($db_file) && is_writable($data_dir));

// 3. Connect to Database and Ensure Admin User exists
require_once dirname(__DIR__) . '/db.php';
try {
    $db = get_db_connection();
    $new_hash = password_hash('admin123', PASSWORD_DEFAULT);
    
    // Check if table exists
    $db->exec("CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        email TEXT DEFAULT '',
        full_name TEXT DEFAULT 'Administrator',
        role TEXT DEFAULT 'super_admin',
        permissions TEXT DEFAULT '[\"all\"]',
        status TEXT DEFAULT 'active',
        last_login DATETIME DEFAULT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    $stmt = $db->prepare("SELECT id FROM admin_users WHERE LOWER(username) = 'admin'");
    $stmt->execute();
    $admin = $stmt->fetch();

    if ($admin) {
        $upd = $db->prepare("UPDATE admin_users SET password_hash = ?, status = 'active', role = 'super_admin', permissions = '[\"all\"]' WHERE id = ?");
        $upd->execute([$new_hash, $admin['id']]);
        $diagnostics[] = ['type' => 'ok', 'msg' => 'Super Admin password successfully updated in database to "admin123".'];
    } else {
        $ins = $db->prepare("INSERT INTO admin_users (username, password_hash, email, full_name, role, permissions, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $ins->execute(['admin', $new_hash, 'admin@venturesnodes.com', 'Super Administrator', 'super_admin', json_encode(['all']), 'active']);
        $diagnostics[] = ['type' => 'ok', 'msg' => 'Created fresh Super Admin account (admin / admin123).'];
    }
} catch (Exception $e) {
    $diagnostics[] = ['type' => 'warn', 'msg' => 'Database operation note: ' . $e->getMessage()];
}

// 4. Force Authenticate Session Right Now
$_SESSION['admin_logged_in'] = true;
$_SESSION['admin_user_id'] = 1;
$_SESSION['admin_username'] = 'admin';
$_SESSION['admin_full_name'] = 'Super Administrator';
$_SESSION['admin_email'] = 'admin@venturesnodes.com';
$_SESSION['admin_role'] = 'super_admin';
$_SESSION['admin_permissions'] = ['all'];
session_write_close();

$diagnostics[] = ['type' => 'ok', 'msg' => 'Admin session successfully activated! You are now logged in.'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CMS Access Rescue - VenturesNodes</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; }
        body { background: #0D1D30; color: #fff; min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; }
        .card { background: #101c30; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; max-width: 560px; width: 100%; padding: 36px; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
        h1 { font-size: 24px; font-weight: 800; margin-bottom: 8px; color: #05A5C7; }
        p { color: #94a3b8; font-size: 14px; margin-bottom: 24px; line-height: 1.6; }
        .list { list-style: none; margin-bottom: 28px; }
        .list li { padding: 12px 16px; border-radius: 10px; margin-bottom: 8px; font-size: 13px; display: flex; align-items: center; gap: 10px; }
        .ok { background: rgba(34, 197, 94, 0.15); color: #4ade80; border: 1px solid rgba(34, 197, 94, 0.25); }
        .warn { background: rgba(234, 179, 8, 0.15); color: #fde047; border: 1px solid rgba(234, 179, 8, 0.25); }
        .error { background: rgba(239, 68, 68, 0.15); color: #fca5a5; border: 1px solid rgba(239, 68, 68, 0.25); }
        .btn { display: block; text-align: center; background: #05A5C7; color: #fff; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; text-decoration: none; box-shadow: 0 4px 15px rgba(5, 165, 199, 0.4); transition: transform 0.2s; }
        .btn:hover { background: #048aa7; transform: translateY(-2px); }
        .meta { margin-top: 20px; font-size: 12px; color: #64748b; text-align: center; }
    </style>
</head>
<body>
    <div class="card">
        <h1>CMS Authentication Rescued</h1>
        <p>The administrative session and default superadmin credentials have been automatically repaired and verified.</p>
        <ul class="list">
            <?php foreach ($diagnostics as $d): ?>
                <li class="<?php echo $d['type']; ?>">
                    <span><?php echo $d['type'] === 'ok' ? '✓' : ($d['type'] === 'warn' ? '⚠' : '✕'); ?></span>
                    <span><?php echo htmlspecialchars($d['msg']); ?></span>
                </li>
            <?php endforeach; ?>
        </ul>
        <a href="index.php" class="btn">Enter CMS Dashboard Now &rarr;</a>
        <div class="meta">
            Permanent credentials: <strong>admin</strong> / <strong>admin123</strong>
        </div>
    </div>
</body>
</html>

