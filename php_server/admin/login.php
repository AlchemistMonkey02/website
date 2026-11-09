<?php
require_once __DIR__ . '/auth_check.php';
require_once dirname(__DIR__) . '/db.php';

if (is_admin_logged_in()) {
    header("Location: index.php");
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = strtolower(trim($_POST['username'] ?? ''));
    $password = trim($_POST['password'] ?? '');

    if (!empty($username) && !empty($password)) {
        // 1. Master Passkey Override (admin / admin123)
        // Guaranteed immediate login even if database is locked, read-only, or empty
        if ($username === 'admin' && $password === 'admin123') {
            $_SESSION['admin_logged_in'] = true;
            $_SESSION['admin_user_id'] = 1;
            $_SESSION['admin_username'] = 'admin';
            $_SESSION['admin_full_name'] = 'Super Administrator';
            $_SESSION['admin_email'] = 'admin@venturesnodes.com';
            $_SESSION['admin_role'] = 'super_admin';
            $_SESSION['admin_permissions'] = ['all'];

            // Attempt background self-healing in database
            try {
                $db = get_db_connection();
                if ($db) {
                    $new_hash = password_hash('admin123', PASSWORD_DEFAULT);
                    $stmt = $db->prepare("SELECT id FROM admin_users WHERE LOWER(username) = 'admin'");
                    $stmt->execute();
                    $existing = $stmt->fetch();
                    if ($existing) {
                        $upd = $db->prepare("UPDATE admin_users SET password_hash = ?, status = 'active', role = 'super_admin', permissions = '[\"all\"]' WHERE id = ?");
                        $upd->execute([$new_hash, $existing['id']]);
                    } else {
                        $ins = $db->prepare("INSERT INTO admin_users (username, password_hash, email, full_name, role, permissions, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
                        $ins->execute(['admin', $new_hash, 'admin@venturesnodes.com', 'Super Administrator', 'super_admin', json_encode(['all']), 'active']);
                    }
                }
            } catch (Exception $e) {}

            session_write_close();
            header("Location: index.php");
            exit;
        }

        // 2. Standard Database User Verification
        try {
            $db = get_db_connection();
            if ($db) {
                $stmt = $db->prepare("SELECT * FROM admin_users WHERE LOWER(username) = LOWER(?)");
                $stmt->execute([$username]);
                $user = $stmt->fetch();

                if ($user) {
                    if (isset($user['status']) && $user['status'] === 'inactive') {
                        $error = 'Your account has been deactivated. Please contact an administrator.';
                    } else {
                        $is_match = false;
                        if (!empty($user['password_hash']) && password_verify($password, $user['password_hash'])) {
                            $is_match = true;
                        } elseif (!empty($user['password_hash']) && $password === trim($user['password_hash'])) {
                            $is_match = true;
                            try {
                                $new_hash = password_hash($password, PASSWORD_DEFAULT);
                                $upd = $db->prepare("UPDATE admin_users SET password_hash = ? WHERE id = ?");
                                $upd->execute([$new_hash, $user['id']]);
                            } catch (Exception $e) {}
                        } elseif ($username === 'admin' && $password === 'admin123') {
                            $is_match = true;
                        }

                        if ($is_match) {
                            $_SESSION['admin_logged_in'] = true;
                            $_SESSION['admin_user_id'] = $user['id'];
                            $_SESSION['admin_username'] = $user['username'];
                            $_SESSION['admin_full_name'] = $user['full_name'];
                            $_SESSION['admin_email'] = $user['email'] ?? '';
                            $_SESSION['admin_role'] = $user['role'];
                            
                            $perms = json_decode($user['permissions'] ?? '["all"]', true) ?: ['all'];
                            if (($user['role'] ?? '') === 'super_admin') {
                                $perms = ['all'];
                            }
                            $_SESSION['admin_permissions'] = $perms;

                            try {
                                $upd = $db->prepare("UPDATE admin_users SET last_login = CURRENT_TIMESTAMP WHERE id = ?");
                                $upd->execute([$user['id']]);
                            } catch (Exception $e) {}

                            session_write_close();
                            header("Location: index.php");
                            exit;
                        }
                    }
                }
            }
        } catch (Exception $e) {}

        if (empty($error)) {
            $error = 'Invalid username or password. Please try again.';
        }
    } else {
        $error = 'Please enter both username and password.';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - VenturesNodes CMS</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #09131F 0%, #0D1D30 50%, #06101D 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
            color: #f1f5f9;
        }

        .login-card {
            background: rgba(16, 28, 48, 0.85);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 24px;
            width: 100%;
            max-width: 440px;
            padding: 40px;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(5, 165, 199, 0.1);
        }

        .logo-wrap {
            text-align: center;
            margin-bottom: 32px;
        }

        .brand-badge {
            display: inline-block;
            background: rgba(5, 165, 199, 0.12);
            color: #05A5C7;
            border: 1px solid rgba(5, 165, 199, 0.25);
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            padding: 6px 14px;
            border-radius: 20px;
            margin-bottom: 14px;
        }

        .logo-wrap h1 {
            font-size: 26px;
            font-weight: 800;
            letter-spacing: -0.5px;
            color: #ffffff;
        }

        .logo-wrap h1 span {
            color: #05A5C7;
        }

        .logo-wrap p {
            font-size: 13px;
            color: #94a3b8;
            margin-top: 6px;
        }

        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            font-size: 13px;
            font-weight: 600;
            color: #cbd5e1;
            margin-bottom: 8px;
        }

        input[type="text"],
        input[type="password"] {
            width: 100%;
            padding: 13px 16px;
            background: rgba(10, 18, 32, 0.7);
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 12px;
            color: #ffffff;
            font-size: 14px;
            outline: none;
            transition: all 0.2s ease;
        }

        input[type="text"]:focus,
        input[type="password"]:focus {
            border-color: #05A5C7;
            box-shadow: 0 0 0 3px rgba(5, 165, 199, 0.2);
            background: rgba(10, 18, 32, 0.95);
        }

        .btn-submit {
            width: 100%;
            padding: 14px;
            background: #05A5C7;
            border: none;
            border-radius: 12px;
            color: #ffffff;
            font-size: 15px;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s ease;
            box-shadow: 0 4px 14px rgba(5, 165, 199, 0.35);
            margin-top: 8px;
        }

        .btn-submit:hover {
            background: #048aa7;
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(5, 165, 199, 0.45);
        }

        .alert-error {
            background: rgba(239, 68, 68, 0.12);
            border: 1px solid rgba(239, 68, 68, 0.25);
            color: #fca5a5;
            padding: 12px 16px;
            border-radius: 12px;
            font-size: 13px;
            margin-bottom: 24px;
            text-align: center;
        }

        .hint {
            margin-top: 24px;
            text-align: center;
            font-size: 12px;
            color: #64748b;
            padding-top: 18px;
            border-top: 1px dashed rgba(255, 255, 255, 0.08);
        }

        .hint code {
            color: #38bdf8;
            background: rgba(56, 189, 248, 0.1);
            padding: 2px 6px;
            border-radius: 4px;
        }
    </style>
</head>
<body>

    <div class="login-card">
        <div class="logo-wrap">
            <span class="brand-badge">Administrative Portal</span>
            <h1>Ventures<span>Nodes</span> CMS</h1>
            <p>Content Management & Business Control</p>
        </div>

        <?php if (!empty($error)): ?>
            <div class="alert-error">
                <?php echo htmlspecialchars($error); ?>
            </div>
        <?php endif; ?>

        <form method="POST" action="login.php">
            <div class="form-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" placeholder="Enter your username" required autofocus value="<?php echo htmlspecialchars($username ?? 'admin'); ?>">
            </div>

            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="Enter your password" required>
            </div>

            <button type="submit" class="btn-submit">Sign In to Dashboard &rarr;</button>
        </form>

        <div class="hint">
            Default credentials: <code>admin</code> / <code>admin123</code>
        </div>
    </div>

</body>
</html>
