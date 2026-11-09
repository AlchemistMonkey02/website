<?php
$user_id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$is_new = ($user_id === 0);
$page_title = $is_new ? 'Create New User' : 'Edit User & Permissions';

require_once __DIR__ . '/header.php';
require_permission('users');

$role_presets = get_role_presets();
$all_permissions = get_available_permissions();

$user = [
    'id' => 0,
    'username' => '',
    'full_name' => '',
    'email' => '',
    'role' => 'content_editor',
    'permissions_list' => ['pages', 'services', 'blogs', 'faqs', 'pricing', 'team', 'legal', 'media'],
    'status' => 'active'
];

if (!$is_new) {
    $existing = get_user_by_id($db, $user_id);
    if (!$existing) {
        set_flash_message('danger', 'User account not found.');
        header("Location: users.php");
        exit;
    }
    $user = $existing;
}

$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $token = $_POST['csrf_token'] ?? '';
    if (!verify_csrf_token($token)) {
        $errors[] = 'Security token invalid. Please reload and try again.';
    }

    $username = trim($_POST['username'] ?? '');
    $full_name = trim($_POST['full_name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $role = $_POST['role'] ?? 'custom';
    $status = $_POST['status'] ?? 'active';
    $password = $_POST['password'] ?? '';
    $password_confirm = $_POST['password_confirm'] ?? '';
    $selected_permissions = $_POST['permissions'] ?? [];

    if ($is_new && empty($username)) {
        $errors[] = 'Username is required.';
    } elseif ($is_new && !preg_match('/^[a-zA-Z0-9_\-\.]+$/', $username)) {
        $errors[] = 'Username can only contain alphanumeric characters, underscores, dots, and hyphens.';
    } elseif ($is_new) {
        $check = get_user_by_username($db, $username);
        if ($check) {
            $errors[] = 'A user with that username already exists.';
        }
    }

    if (empty($full_name)) {
        $errors[] = 'Full name is required.';
    }

    if ($is_new && empty($password)) {
        $errors[] = 'Password is required for new accounts.';
    }

    if (!empty($password) && strlen($password) < 6) {
        $errors[] = 'Password must be at least 6 characters long.';
    }

    if (!empty($password) && $password !== $password_confirm) {
        $errors[] = 'Passwords do not match.';
    }

    // Role-specific permission assignment
    if ($role === 'super_admin') {
        $final_permissions = ['all'];
    } elseif ($role !== 'custom' && isset($role_presets[$role])) {
        $final_permissions = $role_presets[$role]['permissions'];
    } else {
        $final_permissions = is_array($selected_permissions) ? $selected_permissions : [];
    }

    if (empty($errors)) {
        if ($is_new) {
            create_user($db, $username, $password, $email, $full_name, $role, $final_permissions, $status);
            set_flash_message('success', 'User account "@' . htmlspecialchars($username) . '" created successfully.');
            header("Location: users.php");
            exit;
        } else {
            update_user($db, $user_id, $email, $full_name, $role, $final_permissions, $status, !empty($password) ? $password : null);
            set_flash_message('success', 'User account "@' . htmlspecialchars($user['username']) . '" updated successfully.');
            header("Location: users.php");
            exit;
        }
    }
}

// Group permissions by category for visual display
$grouped_permissions = [];
foreach ($all_permissions as $k => $v) {
    $cat = $v['category'] ?? 'General';
    $grouped_permissions[$cat][$k] = $v;
}

$csrf = get_csrf_token();
?>

<div style="max-width:900px; margin:0 auto;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px;">
        <div>
            <a href="users.php" style="color:var(--text-muted); text-decoration:none; font-size:13px; font-weight:600; display:inline-flex; align-items:center; gap:4px; margin-bottom:6px;">
                &larr; Back to Users
            </a>
            <h2 style="font-size:24px; font-weight:800; color:var(--secondary); margin:0;">
                <?php echo $is_new ? 'Create New User Account' : 'Edit User: @' . htmlspecialchars($user['username']); ?>
            </h2>
        </div>
    </div>

    <?php if (!empty($errors)): ?>
        <div class="alert alert-danger" style="margin-bottom:20px;">
            <ul style="margin:0; padding-left:20px;">
                <?php foreach ($errors as $err): ?>
                    <li><?php echo htmlspecialchars($err); ?></li>
                <?php endforeach; ?>
            </ul>
        </div>
    <?php endif; ?>

    <form method="POST">
        <input type="hidden" name="csrf_token" value="<?php echo $csrf; ?>">

        <!-- Account Profile Details -->
        <div class="card">
            <h3 style="font-size:16px; font-weight:700; color:var(--secondary); margin-bottom:16px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                1. Account Details
            </h3>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
                <div>
                    <label class="form-label">Full Name *</label>
                    <input type="text" name="full_name" class="form-control" required value="<?php echo htmlspecialchars($_POST['full_name'] ?? $user['full_name']); ?>" placeholder="e.g. John Doe">
                </div>
                <div>
                    <label class="form-label">Username *</label>
                    <input type="text" name="username" class="form-control" required <?php echo !$is_new ? 'disabled' : ''; ?> value="<?php echo htmlspecialchars($_POST['username'] ?? $user['username']); ?>" placeholder="e.g. jdoe">
                    <?php if (!$is_new): ?>
                        <small style="color:var(--text-muted); font-size:11px;">Username cannot be modified once created.</small>
                    <?php endif; ?>
                </div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:16px;">
                <div>
                    <label class="form-label">Email Address</label>
                    <input type="email" name="email" class="form-control" value="<?php echo htmlspecialchars($_POST['email'] ?? $user['email']); ?>" placeholder="e.g. john@venturesnodes.com">
                </div>
                <div>
                    <label class="form-label">Account Status</label>
                    <select name="status" class="form-control">
                        <option value="active" <?php echo ($user['status'] === 'active') ? 'selected' : ''; ?>>Active (Can log in)</option>
                        <option value="inactive" <?php echo ($user['status'] === 'inactive') ? 'selected' : ''; ?>>Inactive / Suspended</option>
                    </select>
                </div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-top:16px;">
                <div>
                    <label class="form-label"><?php echo $is_new ? 'Password *' : 'Change Password (leave blank to keep current)'; ?></label>
                    <input type="password" name="password" class="form-control" <?php echo $is_new ? 'required' : ''; ?> placeholder="Minimum 6 characters">
                </div>
                <div>
                    <label class="form-label"><?php echo $is_new ? 'Confirm Password *' : 'Confirm New Password'; ?></label>
                    <input type="password" name="password_confirm" class="form-control" <?php echo $is_new ? 'required' : ''; ?> placeholder="Re-enter password">
                </div>
            </div>
        </div>

        <!-- Role & Permissions Selection -->
        <div class="card">
            <h3 style="font-size:16px; font-weight:700; color:var(--secondary); margin-bottom:16px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
                2. Role & Editing Permissions
            </h3>

            <div style="margin-bottom:24px;">
                <label class="form-label" style="font-size:14px; font-weight:700;">Select Role Preset</label>
                <select name="role" id="role-select" class="form-control" style="font-size:15px; font-weight:600; padding:12px;">
                    <?php foreach ($role_presets as $rk => $rv): ?>
                        <option value="<?php echo $rk; ?>" <?php echo ($user['role'] === $rk) ? 'selected' : ''; ?> data-permissions='<?php echo json_encode($rv['permissions']); ?>'>
                            <?php echo htmlspecialchars($rv['name']); ?> &mdash; <?php echo htmlspecialchars($rv['description']); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
                <div id="role-hint" style="margin-top:8px; font-size:12.5px; color:#0284c7; background:#e0f2fe; padding:8px 12px; border-radius:8px;"></div>
            </div>

            <!-- Granular Permissions Matrix -->
            <div id="permissions-container" style="background:#f8fafc; border:1px solid var(--border-color); border-radius:12px; padding:20px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                    <div style="font-weight:700; font-size:14px; color:var(--secondary);">
                        Granular Capabilities & Access Checkboxes
                    </div>
                    <div style="font-size:12px; color:var(--text-muted);">
                        Selecting a role preset will auto-check recommended permissions below.
                    </div>
                </div>

                <?php foreach ($grouped_permissions as $cat => $perms): ?>
                    <div style="margin-bottom:20px;">
                        <div style="font-size:12px; text-transform:uppercase; letter-spacing:0.05em; font-weight:800; color:#475569; margin-bottom:10px; border-bottom:1px solid #e2e8f0; padding-bottom:4px;">
                            <?php echo htmlspecialchars($cat); ?>
                        </div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px;">
                            <?php foreach ($perms as $pk => $pv): ?>
                                <?php 
                                $is_checked = in_array('all', $user['permissions_list']) || in_array($pk, $user['permissions_list']);
                                ?>
                                <label style="display:flex; align-items:flex-start; gap:10px; background:#ffffff; border:1px solid #e2e8f0; border-radius:8px; padding:12px; cursor:pointer;">
                                    <input type="checkbox" name="permissions[]" value="<?php echo $pk; ?>" class="perm-checkbox" <?php echo $is_checked ? 'checked' : ''; ?> style="margin-top:3px; transform:scale(1.2); accent-color:#0284c7;">
                                    <div>
                                        <div style="font-weight:700; font-size:13px; color:var(--secondary); margin-bottom:2px;">
                                            <?php echo htmlspecialchars($pv['label']); ?>
                                        </div>
                                        <div style="font-size:11.5px; color:var(--text-muted); line-height:1.4;">
                                            <?php echo htmlspecialchars($pv['desc']); ?>
                                        </div>
                                    </div>
                                </label>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <div style="display:flex; justify-content:flex-end; gap:12px; margin-top:24px;">
            <a href="users.php" class="btn btn-outline" style="padding:12px 24px;">Cancel</a>
            <button type="submit" class="btn btn-primary" style="padding:12px 32px; font-size:15px; font-weight:700;">
                <?php echo $is_new ? 'Create User Account' : 'Save Changes'; ?>
            </button>
        </div>
    </form>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const roleSelect = document.getElementById('role-select');
    const roleHint = document.getElementById('role-hint');
    const permContainer = document.getElementById('permissions-container');
    const checkboxes = document.querySelectorAll('.perm-checkbox');

    const rolePresets = <?php echo json_encode($role_presets); ?>;

    function applyRoleSelection() {
        const selected = roleSelect.value;
        const meta = rolePresets[selected];

        if (!meta) return;

        roleHint.innerText = meta.description;

        if (selected === 'super_admin') {
            checkboxes.forEach(cb => {
                cb.checked = true;
                cb.disabled = true;
            });
            permContainer.style.opacity = '0.7';
        } else if (selected === 'custom') {
            checkboxes.forEach(cb => {
                cb.disabled = false;
            });
            permContainer.style.opacity = '1';
        } else {
            checkboxes.forEach(cb => {
                cb.disabled = false;
                cb.checked = meta.permissions.includes(cb.value);
            });
            permContainer.style.opacity = '1';
        }
    }

    roleSelect.addEventListener('change', applyRoleSelection);
    applyRoleSelection();

    // If user clicks a checkbox directly, switch role dropdown to 'custom' unless it's super admin
    checkboxes.forEach(cb => {
        cb.addEventListener('change', function() {
            if (roleSelect.value !== 'custom' && roleSelect.value !== 'super_admin') {
                roleSelect.value = 'custom';
                applyRoleSelection();
            }
        });
    });
});
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

