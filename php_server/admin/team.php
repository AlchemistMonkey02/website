<?php
$page_title = "Team Members";
require_once __DIR__ . '/header.php';
require_permission('team');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM team_members WHERE id = ?");
    $stmt->execute([$del_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'Team member removed.');
    header("Location: team.php");
    exit;
}

// Handle Add / Edit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    $name = trim($_POST['name'] ?? '');
    $role = trim($_POST['role'] ?? '');
    $slug = trim($_POST['slug'] ?? '');
    if (empty($slug)) {
        $slug = strtolower(preg_replace('/[^a-z0-9]/', '', $name));
    }
    $bio = trim($_POST['bio'] ?? '');
    $image = trim($_POST['image'] ?? '');
    $linkedin = trim($_POST['linkedin_url'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $order = (int)($_POST['display_order'] ?? 0);
    $is_active = isset($_POST['is_active']) ? 1 : 0;

    if (!empty($name) && !empty($role)) {
        if ($id > 0) {
            $stmt = $db->prepare("UPDATE team_members SET slug=?, name=?, role=?, bio=?, image=?, linkedin_url=?, email=?, phone=?, display_order=?, is_active=?, updated_at=CURRENT_TIMESTAMP WHERE id=?");
            $stmt->execute([$slug, $name, $role, $bio, $image, $linkedin, $email, $phone, $order, $is_active, $id]);
            $msg = "Team member updated.";
        } else {
            $stmt = $db->prepare("INSERT INTO team_members (slug, name, role, bio, image, linkedin_url, email, phone, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$slug, $name, $role, $bio, $image, $linkedin, $email, $phone, $order, $is_active]);
            $msg = "New team member added.";
        }
        sync_all_to_json($db);
        set_flash_message('success', $msg);
        header("Location: team.php");
        exit;
    }
}

$edit_member = null;
if (isset($_GET['edit'])) {
    $stmt = $db->prepare("SELECT * FROM team_members WHERE id = ?");
    $stmt->execute([(int)$_GET['edit']]);
    $edit_member = $stmt->fetch();
}

$team = $db->query("SELECT * FROM team_members ORDER BY display_order ASC, id ASC")->fetchAll();
?>

<div class="form-grid-2">
    <!-- Team Members List -->
    <div class="card" style="padding: 0; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid var(--border-color);">
            <div class="card-title">Leadership & Advisors (<?php echo count($team); ?>)</div>
            <div class="card-subtitle">Consultants and founders displayed on the /team pages</div>
        </div>

        <div class="table-responsive">
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 50px;">Photo</th>
                        <th>Name & Role</th>
                        <th>LinkedIn / Email</th>
                        <th style="text-align: right;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($team)): ?>
                        <tr><td colspan="4" style="text-align: center; padding: 30px;">No team members added yet.</td></tr>
                    <?php else: ?>
                        <?php foreach ($team as $m): ?>
                            <tr>
                                <td>
                                    <?php if (!empty($m['image'])): ?>
                                        <img src="<?php echo htmlspecialchars($m['image']); ?>" style="width: 44px; height: 44px; border-radius: 50%; object-fit: cover;" alt="">
                                    <?php else: ?>
                                        <div style="width: 44px; height: 44px; border-radius: 50%; background: #e2e8f0; display: flex; align-items: center; justify-content: center;">👤</div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <strong style="color: var(--secondary); font-size: 14px;"><?php echo htmlspecialchars($m['name']); ?></strong>
                                    <div style="font-size: 12px; color: var(--primary); font-weight: 600;"><?php echo htmlspecialchars($m['role']); ?></div>
                                </td>
                                <td>
                                    <?php if ($m['email']): ?>
                                        <div style="font-size: 12px; color: var(--text-muted);"><?php echo htmlspecialchars($m['email']); ?></div>
                                    <?php endif; ?>
                                    <?php if ($m['linkedin_url']): ?>
                                        <a href="<?php echo htmlspecialchars($m['linkedin_url']); ?>" target="_blank" style="font-size: 11.5px; color: #0284c7; text-decoration: none;">LinkedIn Profile ↗</a>
                                    <?php endif; ?>
                                </td>
                                <td style="text-align: right; white-space: nowrap;">
                                    <a href="team.php?edit=<?php echo $m['id']; ?>" class="btn btn-sm btn-secondary" style="margin-right: 4px;">Edit</a>
                                    <a href="team.php?delete=<?php echo $m['id']; ?>" class="btn btn-sm btn-danger" onclick="return confirm('Delete this team member?');">&times;</a>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Add / Edit Member Form -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title"><?php echo $edit_member ? 'Edit Team Member' : 'Add Team Member'; ?></div>
                <div class="card-subtitle"><?php echo $edit_member ? 'Update consultant profile' : 'Add a new founder or consultant'; ?></div>
            </div>
            <?php if ($edit_member): ?>
                <a href="team.php" class="btn btn-sm btn-secondary">Cancel</a>
            <?php endif; ?>
        </div>

        <form method="POST" action="team.php">
            <?php if ($edit_member): ?>
                <input type="hidden" name="id" value="<?php echo $edit_member['id']; ?>">
            <?php endif; ?>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Full Name</label>
                    <input type="text" name="name" value="<?php echo htmlspecialchars($edit_member['name'] ?? ''); ?>" required placeholder="E.g. Kaushal Sharma">
                </div>

                <div class="form-group">
                    <label class="form-label">Role / Title</label>
                    <input type="text" name="role" value="<?php echo htmlspecialchars($edit_member['role'] ?? ''); ?>" required placeholder="E.g. CEO & Managing Director">
                </div>

                <div class="form-group">
                    <label class="form-label">Slug / ID</label>
                    <input type="text" name="slug" value="<?php echo htmlspecialchars($edit_member['slug'] ?? ''); ?>" placeholder="kaushal">
                </div>

                <div class="form-group">
                    <label class="form-label">Profile Photo URL</label>
                    <input type="text" name="image" value="<?php echo htmlspecialchars($edit_member['image'] ?? ''); ?>" placeholder="/images/team-member.jpg">
                </div>

                <div class="form-group">
                    <label class="form-label">LinkedIn URL</label>
                    <input type="url" name="linkedin_url" value="<?php echo htmlspecialchars($edit_member['linkedin_url'] ?? ''); ?>" placeholder="https://linkedin.com/in/...">
                </div>

                <div class="form-group">
                    <label class="form-label">Email Address</label>
                    <input type="email" name="email" value="<?php echo htmlspecialchars($edit_member['email'] ?? ''); ?>">
                </div>

                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Short Bio / Overview</label>
                    <textarea name="bio" rows="3" placeholder="Background, achievements, and advisory specialization..."><?php echo htmlspecialchars($edit_member['bio'] ?? ''); ?></textarea>
                </div>

                <div class="form-group">
                    <label class="form-label">Display Order</label>
                    <input type="number" name="display_order" value="<?php echo htmlspecialchars($edit_member['display_order'] ?? '0'); ?>">
                </div>

                <div class="form-group" style="display: flex; align-items: center; margin-top: 24px;">
                    <label style="display: flex; align-items: center; gap: 8px; font-weight: 700; cursor: pointer;">
                        <input type="checkbox" name="is_active" value="1" <?php echo (!$edit_member || $edit_member['is_active'] == 1) ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                        Active / Visible
                    </label>
                </div>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 10px;">
                <?php echo $edit_member ? 'Update Team Member' : 'Save Team Member'; ?> &rarr;
            </button>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

