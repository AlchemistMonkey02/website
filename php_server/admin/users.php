<?php
$page_title = 'User Management & Roles';
require_once __DIR__ . '/header.php';
require_permission('users');

$role_presets = get_role_presets();
$all_permissions = get_available_permissions();

// Handle User Actions (Delete / Toggle Status)
if (isset($_GET['action']) && isset($_GET['id'])) {
    $action = $_GET['action'];
    $target_id = (int)$_GET['id'];
    $token = $_GET['csrf_token'] ?? '';

    if (!verify_csrf_token($token)) {
        set_flash_message('danger', 'Security verification failed. Please try again.');
        header("Location: users.php");
        exit;
    }

    $target_user = get_user_by_id($db, $target_id);
    if (!$target_user) {
        set_flash_message('danger', 'User not found.');
        header("Location: users.php");
        exit;
    }

    $current_user_id = (int)($_SESSION['admin_user_id'] ?? 0);

    // Safeguard: Cannot delete or deactivate self
    if ($target_id === $current_user_id) {
        set_flash_message('danger', 'You cannot modify or delete your own account from here. Use Change Password or have another administrator update it.');
        header("Location: users.php");
        exit;
    }

    // Safeguard: Cannot delete or deactivate the last super_admin
    if ($target_user['role'] === 'super_admin') {
        $super_admin_count = $db->query("SELECT COUNT(*) FROM admin_users WHERE role = 'super_admin' AND status = 'active'")->fetchColumn();
        if ($super_admin_count <= 1 && in_array($action, ['delete', 'deactivate'])) {
            set_flash_message('danger', 'Cannot delete or deactivate the only active Super Administrator in the system.');
            header("Location: users.php");
            exit;
        }
    }

    if ($action === 'delete') {
        delete_user($db, $target_id);
        set_flash_message('success', 'User account "@' . htmlspecialchars($target_user['username']) . '" has been permanently deleted.');
        header("Location: users.php");
        exit;
    } elseif ($action === 'toggle_status') {
        $new_status = ($target_user['status'] === 'active') ? 'inactive' : 'active';
        $stmt = $db->prepare("UPDATE admin_users SET status = ? WHERE id = ?");
        $stmt->execute([$new_status, $target_id]);
        set_flash_message('success', 'User "@' . htmlspecialchars($target_user['username']) . '" status updated to ' . ucfirst($new_status) . '.');
        header("Location: users.php");
        exit;
    }
}

$users = get_all_users($db);
$csrf = get_csrf_token();
?>

<div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
    <div>
        <h2 style="font-size:20px; font-weight:800; color:var(--secondary); margin-bottom:4px;">User Accounts & Permissions</h2>
        <p style="color:var(--text-muted); font-size:14px;">Manage team members, SEO specialists, editors, and assign granular editing permissions (WordPress-style RBAC).</p>
    </div>
    <a href="user-edit.php" class="btn btn-primary" style="display:inline-flex; align-items:center; gap:8px;">
        <span>➕</span> Add New User
    </a>
</div>

<!-- Role Legend Cards -->
<div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:16px; margin-bottom:24px;">
    <?php foreach ($role_presets as $rk => $rv): ?>
        <div style="background:#ffffff; border:1px solid var(--border-color); border-radius:12px; padding:16px;">
            <div style="font-weight:700; font-size:14px; margin-bottom:6px; display:flex; align-items:center; justify-content:space-between;">
                <span><?php echo htmlspecialchars($rv['name']); ?></span>
            </div>
            <p style="font-size:12px; color:var(--text-muted); line-height:1.5; margin:0;">
                <?php echo htmlspecialchars($rv['description']); ?>
            </p>
        </div>
    <?php endforeach; ?>
</div>

<!-- Users Table -->
<div class="card" style="padding:0; overflow:hidden;">
    <div style="overflow-x:auto;">
        <table class="table" style="width:100%; border-collapse:collapse; text-align:left;">
            <thead>
                <tr style="background:#f8fafc; border-bottom:1px solid var(--border-color);">
                    <th style="padding:14px 20px; font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">User</th>
                    <th style="padding:14px 20px; font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Role</th>
                    <th style="padding:14px 20px; font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Assigned Permissions</th>
                    <th style="padding:14px 20px; font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Status</th>
                    <th style="padding:14px 20px; font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700;">Last Login</th>
                    <th style="padding:14px 20px; font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700; text-align:right;">Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if (empty($users)): ?>
                    <tr>
                        <td colspan="6" style="padding:32px; text-align:center; color:var(--text-muted);">No users found.</td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($users as $u): ?>
                        <?php 
                        $is_current_user = ($u['id'] == ($_SESSION['admin_user_id'] ?? 0));
                        $role_meta = $role_presets[$u['role']] ?? [
                            'name' => ucfirst(str_replace('_', ' ', $u['role'])),
                            'badge' => 'bg-gray-100 text-gray-800'
                        ];
                        $status_active = ($u['status'] === 'active');
                        ?>
                        <tr style="border-bottom:1px solid #f1f5f9;">
                            <td style="padding:16px 20px;">
                                <div style="display:flex; align-items:center; gap:12px;">
                                    <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #0284c7, #0f172a); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:700; font-size:14px; flex-shrink:0;">
                                        <?php echo strtoupper(substr($u['full_name'] ?: $u['username'], 0, 2)); ?>
                                    </div>
                                    <div>
                                        <div style="font-weight:700; color:var(--secondary); font-size:14.5px;">
                                            <?php echo htmlspecialchars($u['full_name']); ?>
                                            <?php if ($is_current_user): ?>
                                                <span style="font-size:11px; background:#e0f2fe; color:#0369a1; padding:2px 6px; border-radius:6px; margin-left:4px; font-weight:700;">You</span>
                                            <?php endif; ?>
                                        </div>
                                        <div style="font-size:12.5px; color:#64748b;">
                                            @<?php echo htmlspecialchars($u['username']); ?> &bull; <?php echo htmlspecialchars($u['email'] ?: 'No email set'); ?>
                                        </div>
                                    </div>
                                </div>
                            </td>
                            <td style="padding:16px 20px;">
                                <span style="font-size:12px; font-weight:700; padding:4px 10px; border-radius:999px; background:#e0f2fe; color:#0369a1; border:1px solid #bae6fd;">
                                    <?php echo htmlspecialchars($role_meta['name']); ?>
                                </span>
                            </td>
                            <td style="padding:16px 20px;">
                                <?php if ($u['role'] === 'super_admin' || in_array('all', $u['permissions_list'])): ?>
                                    <span style="font-size:11px; background:#f3e8ff; color:#6b21a8; font-weight:700; padding:3px 8px; border-radius:6px; border:1px solid #e9d5ff;">Full System Access</span>
                                <?php elseif (empty($u['permissions_list'])): ?>
                                    <span style="font-size:11px; color:#94a3b8; font-style:italic;">No custom permissions</span>
                                <?php else: ?>
                                    <div style="display:flex; flex-wrap:wrap; gap:4px; max-width:320px;">
                                        <?php foreach ($u['permissions_list'] as $perm_key): ?>
                                            <?php if (isset($all_permissions[$perm_key])): ?>
                                                <span style="font-size:11px; background:#f1f5f9; color:#334155; padding:2px 6px; border-radius:4px; border:1px solid #e2e8f0;">
                                                    <?php echo htmlspecialchars($all_permissions[$perm_key]['label']); ?>
                                                </span>
                                            <?php endif; ?>
                                        <?php endforeach; ?>
                                    </div>
                                <?php endif; ?>
                            </td>
                            <td style="padding:16px 20px;">
                                <?php if ($status_active): ?>
                                    <span style="font-size:12px; font-weight:700; color:#16a34a; background:#dcfce7; padding:3px 8px; border-radius:6px; display:inline-flex; align-items:center; gap:4px;">
                                        <span style="width:6px; height:6px; border-radius:50%; background:#16a34a;"></span> Active
                                    </span>
                                <?php else: ?>
                                    <span style="font-size:12px; font-weight:700; color:#dc2626; background:#fee2e2; padding:3px 8px; border-radius:6px; display:inline-flex; align-items:center; gap:4px;">
                                        <span style="width:6px; height:6px; border-radius:50%; background:#dc2626;"></span> Inactive
                                    </span>
                                <?php endif; ?>
                            </td>
                            <td style="padding:16px 20px; font-size:12.5px; color:#64748b;">
                                <?php echo !empty($u['last_login']) ? date('M j, Y H:i', strtotime($u['last_login'])) : 'Never logged in'; ?>
                            </td>
                            <td style="padding:16px 20px; text-align:right;">
                                <div style="display:flex; justify-content:flex-end; gap:6px;">
                                    <a href="user-edit.php?id=<?php echo $u['id']; ?>" class="btn btn-outline" style="padding:6px 12px; font-size:12px;">Edit</a>
                                    
                                    <?php if (!$is_current_user): ?>
                                        <a href="users.php?action=toggle_status&id=<?php echo $u['id']; ?>&csrf_token=<?php echo $csrf; ?>" 
                                           class="btn btn-outline" 
                                           style="padding:6px 10px; font-size:12px; color:<?php echo $status_active ? '#d97706' : '#16a34a'; ?>;"
                                           onclick="return confirm('Change status of user @<?php echo htmlspecialchars($u['username']); ?> to <?php echo $status_active ? 'Inactive' : 'Active'; ?>?');">
                                            <?php echo $status_active ? 'Suspend' : 'Activate'; ?>
                                        </a>

                                        <a href="users.php?action=delete&id=<?php echo $u['id']; ?>&csrf_token=<?php echo $csrf; ?>" 
                                           class="btn btn-outline" 
                                           style="padding:6px 10px; font-size:12px; color:#dc2626;"
                                           onclick="return confirm('Are you sure you want to permanently delete user @<?php echo htmlspecialchars($u['username']); ?>? This action cannot be undone.');">
                                            Delete
                                        </a>
                                    <?php endif; ?>
                                </div>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

