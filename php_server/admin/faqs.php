<?php
$page_title = "Frequently Asked Questions";
require_once __DIR__ . '/header.php';
require_permission('faqs');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM faqs WHERE id = ?");
    $stmt->execute([$del_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'FAQ deleted successfully.');
    header("Location: faqs.php");
    exit;
}

// Handle Add / Edit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    $category = trim($_POST['category'] ?? 'General');
    $question = trim($_POST['question'] ?? '');
    $answer = trim($_POST['answer'] ?? '');
    $order = (int)($_POST['display_order'] ?? 0);

    if (!empty($question) && !empty($answer)) {
        if ($id > 0) {
            $stmt = $db->prepare("UPDATE faqs SET category=?, question=?, answer=?, display_order=?, updated_at=CURRENT_TIMESTAMP WHERE id=?");
            $stmt->execute([$category, $question, $answer, $order, $id]);
            $msg = "FAQ updated successfully.";
        } else {
            $stmt = $db->prepare("INSERT INTO faqs (category, question, answer, display_order, is_active) VALUES (?, ?, ?, ?, 1)");
            $stmt->execute([$category, $question, $answer, $order]);
            $msg = "New FAQ added successfully.";
        }
        sync_all_to_json($db);
        set_flash_message('success', $msg);
        header("Location: faqs.php");
        exit;
    }
}

// Fetch FAQ to edit if requested
$edit_faq = null;
if (isset($_GET['edit'])) {
    $stmt = $db->prepare("SELECT * FROM faqs WHERE id = ?");
    $stmt->execute([(int)$_GET['edit']]);
    $edit_faq = $stmt->fetch();
}

$faqs = $db->query("SELECT * FROM faqs ORDER BY display_order ASC, id ASC")->fetchAll();
?>

<div class="form-grid-2">
    <!-- FAQs List -->
    <div class="card" style="padding: 0; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid var(--border-color);">
            <div class="card-title">All FAQs (<?php echo count($faqs); ?>)</div>
            <div class="card-subtitle">Displayed on the /faq page with interactive accordions</div>
        </div>

        <div class="table-responsive">
            <table class="data-table">
                <thead>
                    <tr>
                        <th style="width: 40px;">#</th>
                        <th>Question</th>
                        <th>Category</th>
                        <th style="text-align: right;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($faqs)): ?>
                        <tr><td colspan="4" style="text-align: center; padding: 30px;">No FAQs configured yet.</td></tr>
                    <?php else: ?>
                        <?php foreach ($faqs as $f): ?>
                            <tr>
                                <td><?php echo $f['display_order']; ?></td>
                                <td>
                                    <strong style="color: var(--secondary); font-size: 13.5px;"><?php echo htmlspecialchars($f['question']); ?></strong>
                                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px; line-height: 1.4;"><?php echo htmlspecialchars(strlen($f['answer']) > 110 ? substr($f['answer'], 0, 107) . '...' : $f['answer']); ?></div>
                                </td>
                                <td><span class="badge badge-gray"><?php echo htmlspecialchars($f['category']); ?></span></td>
                                <td style="text-align: right; white-space: nowrap;">
                                    <a href="faqs.php?edit=<?php echo $f['id']; ?>" class="btn btn-sm btn-secondary" style="margin-right: 4px;">Edit</a>
                                    <a href="faqs.php?delete=<?php echo $f['id']; ?>" class="btn btn-sm btn-danger" onclick="return confirm('Delete this FAQ?');">&times;</a>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Add / Edit Form -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title"><?php echo $edit_faq ? 'Edit FAQ Item' : 'Add New FAQ'; ?></div>
                <div class="card-subtitle"><?php echo $edit_faq ? 'Update question and answer' : 'Create a new question and answer'; ?></div>
            </div>
            <?php if ($edit_faq): ?>
                <a href="faqs.php" class="btn btn-sm btn-secondary">Cancel Edit</a>
            <?php endif; ?>
        </div>

        <form method="POST" action="faqs.php">
            <?php if ($edit_faq): ?>
                <input type="hidden" name="id" value="<?php echo $edit_faq['id']; ?>">
            <?php endif; ?>

            <div class="form-group">
                <label class="form-label">Category (from Service Categories)</label>
                <?php
                $faq_cat_current = $edit_faq['category'] ?? 'General';
                $svc_cats = $db->query("SELECT name FROM service_categories ORDER BY display_order ASC, name ASC")->fetchAll(PDO::FETCH_COLUMN);
                ?>
                <select name="category">
                    <option value="General" <?php echo $faq_cat_current === 'General' ? 'selected' : ''; ?>>General</option>
                    <?php foreach ($svc_cats as $sc_name): ?>
                        <option value="<?php echo htmlspecialchars($sc_name); ?>" <?php echo $faq_cat_current === $sc_name ? 'selected' : ''; ?>>
                            <?php echo htmlspecialchars($sc_name); ?>
                        </option>
                    <?php endforeach; ?>
                    <?php if ($faq_cat_current !== 'General' && !in_array($faq_cat_current, $svc_cats, true)): ?>
                        <option value="<?php echo htmlspecialchars($faq_cat_current); ?>" selected><?php echo htmlspecialchars($faq_cat_current); ?></option>
                    <?php endif; ?>
                </select>
            </div>

            <div class="form-group">
                <label class="form-label">Question</label>
                <input type="text" name="question" value="<?php echo htmlspecialchars($edit_faq['question'] ?? ''); ?>" required placeholder="E.g. What is the RKVY RAFTAAR scheme?">
            </div>

            <div class="form-group">
                <label class="form-label">Answer</label>
                <textarea name="answer" rows="6" required placeholder="Provide clear and detailed explanation..."><?php echo htmlspecialchars($edit_faq['answer'] ?? ''); ?></textarea>
            </div>

            <div class="form-group">
                <label class="form-label">Display Order</label>
                <input type="number" name="display_order" value="<?php echo htmlspecialchars($edit_faq['display_order'] ?? '0'); ?>">
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%;">
                <?php echo $edit_faq ? 'Update FAQ' : 'Add FAQ Item'; ?> &rarr;
            </button>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

