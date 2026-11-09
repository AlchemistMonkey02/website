<?php
$page_title = "Legal Policies";
require_once __DIR__ . '/header.php';
require_permission('legal');

$active_policy = $_GET['policy'] ?? 'privacy-policy';
$legal_json_content = get_page_content($db, 'legal') ?: [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $policy_key = $_POST['policy_key'] ?? 'privacy-policy';
    $title = trim($_POST['title'] ?? '');
    $last_updated = trim($_POST['last_updated'] ?? date('F Y'));
    $content = trim($_POST['content'] ?? '');

    $legal_json_content[$policy_key] = [
        'title' => $title,
        'lastUpdated' => $last_updated,
        'content' => $content
    ];

    $stmt = $db->prepare("INSERT OR REPLACE INTO pages_content (page_slug, page_title, content_json, updated_at) VALUES ('legal', 'Legal Policies', ?, CURRENT_TIMESTAMP)");
    $stmt->execute([json_encode($legal_json_content, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)]);

    sync_all_to_json($db);
    set_flash_message('success', 'Legal policy updated successfully.');
    header("Location: legal.php?policy=" . urlencode($policy_key));
    exit;
}

$current_data = $legal_json_content[$active_policy] ?? [
    'title' => ucfirst(str_replace('-', ' ', $active_policy)),
    'lastUpdated' => date('F Y'),
    'content' => ''
];
?>

<div class="tabs">
    <a href="legal.php?policy=privacy-policy" class="tab-item <?php echo $active_policy === 'privacy-policy' ? 'active' : ''; ?>">Privacy Policy</a>
    <a href="legal.php?policy=terms-conditions" class="tab-item <?php echo $active_policy === 'terms-conditions' ? 'active' : ''; ?>">Terms & Conditions</a>
    <a href="legal.php?policy=refund-policy" class="tab-item <?php echo $active_policy === 'refund-policy' ? 'active' : ''; ?>">Refund Policy</a>
</div>

<form method="POST" action="legal.php">
    <input type="hidden" name="policy_key" value="<?php echo htmlspecialchars($active_policy); ?>">

    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title"><?php echo htmlspecialchars($current_data['title']); ?></div>
                <div class="card-subtitle">Displayed at /legal/<?php echo htmlspecialchars($active_policy); ?>/</div>
            </div>
            <a href="../legal/<?php echo htmlspecialchars($active_policy); ?>/" target="_blank" class="btn btn-sm btn-secondary">
                View Live Page ↗
            </a>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Policy Title</label>
                <input type="text" name="title" value="<?php echo htmlspecialchars($current_data['title'] ?? ''); ?>" required>
            </div>

            <div class="form-group">
                <label class="form-label">Last Updated Label</label>
                <input type="text" name="last_updated" value="<?php echo htmlspecialchars($current_data['lastUpdated'] ?? date('F Y')); ?>" placeholder="June 2026">
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Full Policy Content (HTML supported)</label>
                <textarea name="content" rows="18" style="font-family: monospace; font-size: 13.5px; line-height: 1.6;"><?php echo htmlspecialchars($current_data['content'] ?? ''); ?></textarea>
            </div>
        </div>

        <button type="submit" class="btn btn-primary" style="padding: 12px 28px; font-size: 15px;">
            Save Policy Content &rarr;
        </button>
    </div>
</form>

<?php require_once __DIR__ . '/footer.php'; ?>

