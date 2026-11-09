<?php
$page_title = "Pricing Packages Manager";
require_once __DIR__ . '/header.php';
require_permission('pricing');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM pricing_plans WHERE id = ?");
    $stmt->execute([$del_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'Pricing plan deleted successfully.');
    header("Location: pricing.php");
    exit;
}

// Handle Add / Edit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    $tier_name = trim($_POST['tier_name'] ?? '');
    $price = trim($_POST['price'] ?? '');
    $period = trim($_POST['period'] ?? 'One-time');
    $description = trim($_POST['description'] ?? '');
    $is_popular = isset($_POST['is_popular']) ? 1 : 0;
    $button_text = trim($_POST['button_text'] ?? 'Get Started');
    $button_link = trim($_POST['button_link'] ?? '/contact');
    $display_order = (int)($_POST['display_order'] ?? 0);

    // Parse features
    $features = [];
    if (isset($_POST['feat_text']) && is_array($_POST['feat_text'])) {
        foreach ($_POST['feat_text'] as $k => $text) {
            $text = trim($text);
            $inc = isset($_POST['feat_inc'][$k]) && $_POST['feat_inc'][$k] == '1';
            if (!empty($text)) {
                $features[] = [
                    'text' => $text,
                    'included' => $inc
                ];
            }
        }
    }
    $features_json = json_encode($features, JSON_UNESCAPED_UNICODE);

    if ($id > 0) {
        $stmt = $db->prepare("UPDATE pricing_plans SET tier_name=?, price=?, period=?, description=?, is_popular=?, features_json=?, button_text=?, button_link=?, display_order=?, updated_at=CURRENT_TIMESTAMP WHERE id=?");
        $stmt->execute([$tier_name, $price, $period, $description, $is_popular, $features_json, $button_text, $button_link, $display_order, $id]);
        $msg = "Pricing plan updated successfully.";
    } else {
        $stmt = $db->prepare("INSERT INTO pricing_plans (tier_name, price, period, description, is_popular, features_json, button_text, button_link, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)");
        $stmt->execute([$tier_name, $price, $period, $description, $is_popular, $features_json, $button_text, $button_link, $display_order]);
        $msg = "New pricing package created.";
    }

    sync_all_to_json($db);
    set_flash_message('success', $msg);
    header("Location: pricing.php");
    exit;
}

$edit_plan = null;
if (isset($_GET['edit'])) {
    $stmt = $db->prepare("SELECT * FROM pricing_plans WHERE id = ?");
    $stmt->execute([(int)$_GET['edit']]);
    $edit_plan = $stmt->fetch();
}

$plans = $db->query("SELECT * FROM pricing_plans ORDER BY display_order ASC, id ASC")->fetchAll();
$edit_features = $edit_plan ? (json_decode($edit_plan['features_json'] ?? '[]', true) ?: []) : [];
?>

<div class="form-grid-2">
    <!-- Existing Plans List -->
    <div>
        <div style="margin-bottom: 20px;">
            <h2 style="font-size: 18px; font-weight: 700; color: var(--secondary);">Active Pricing Plans (<?php echo count($plans); ?>)</h2>
            <div style="font-size: 13px; color: var(--text-muted);">Packages displayed on the /pricing page</div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
            <?php foreach ($plans as $p): ?>
                <?php $p_features = json_decode($p['features_json'] ?? '[]', true) ?: []; ?>
                <div class="card" style="margin-bottom: 0; position: relative;">
                    <?php if ($p['is_popular']): ?>
                        <span class="badge badge-blue" style="position: absolute; top: 16px; right: 16px;">Most Popular</span>
                    <?php endif; ?>
                    <div style="font-size: 18px; font-weight: 800; color: var(--secondary); margin-bottom: 4px;">
                        <?php echo htmlspecialchars($p['tier_name']); ?>
                    </div>
                    <div style="font-size: 26px; font-weight: 800; color: var(--primary); margin-bottom: 6px;">
                        <?php echo htmlspecialchars($p['price']); ?> 
                        <span style="font-size: 13px; font-weight: 500; color: var(--text-muted);">/ <?php echo htmlspecialchars($p['period']); ?></span>
                    </div>
                    <p style="font-size: 13px; color: var(--text-muted); margin-bottom: 14px;">
                        <?php echo htmlspecialchars($p['description']); ?>
                    </p>

                    <div style="font-size: 12px; font-weight: 700; color: var(--secondary); margin-bottom: 8px;">Included Deliverables (<?php echo count($p_features); ?>):</div>
                    <ul style="list-style: none; font-size: 13px; color: #334155; margin-bottom: 16px;">
                        <?php foreach (array_slice($p_features, 0, 4) as $pf): ?>
                            <li style="margin-bottom: 4px; display: flex; align-items: center; gap: 8px;">
                                <span style="color: <?php echo !empty($pf['included']) ? '#16a34a' : '#94a3b8'; ?>; font-weight: bold;">
                                    <?php echo !empty($pf['included']) ? '✓' : '✕'; ?>
                                </span>
                                <?php echo htmlspecialchars($pf['text']); ?>
                            </li>
                        <?php endforeach; ?>
                        <?php if (count($p_features) > 4): ?>
                            <li style="font-size: 12px; color: var(--text-muted);">+ <?php echo count($p_features) - 4; ?> more features</li>
                        <?php endif; ?>
                    </ul>

                    <div style="display: flex; gap: 8px;">
                        <a href="pricing.php?edit=<?php echo $p['id']; ?>" class="btn btn-sm btn-secondary">Edit Plan</a>
                        <a href="pricing.php?delete=<?php echo $p['id']; ?>" class="btn btn-sm btn-danger" onclick="return confirm('Delete this plan?');">Delete</a>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Create / Edit Plan Form -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title"><?php echo $edit_plan ? 'Edit Pricing Plan' : 'Create Pricing Plan'; ?></div>
                <div class="card-subtitle"><?php echo $edit_plan ? 'Update plan tier, pricing, and feature items' : 'Define a new consulting package'; ?></div>
            </div>
            <?php if ($edit_plan): ?>
                <a href="pricing.php" class="btn btn-sm btn-secondary">Cancel</a>
            <?php endif; ?>
        </div>

        <form method="POST" action="pricing.php">
            <?php if ($edit_plan): ?>
                <input type="hidden" name="id" value="<?php echo $edit_plan['id']; ?>">
            <?php endif; ?>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Tier Name</label>
                    <input type="text" name="tier_name" value="<?php echo htmlspecialchars($edit_plan['tier_name'] ?? ''); ?>" required placeholder="E.g. Growth Accelerator">
                </div>
                <div class="form-group">
                    <label class="form-label">Price</label>
                    <input type="text" name="price" value="<?php echo htmlspecialchars($edit_plan['price'] ?? '₹14,999'); ?>" required placeholder="₹14,999 or $99">
                </div>
                <div class="form-group">
                    <label class="form-label">Billing Period</label>
                    <input type="text" name="period" value="<?php echo htmlspecialchars($edit_plan['period'] ?? 'One-time'); ?>" placeholder="One-time or Month">
                </div>
                <div class="form-group" style="display: flex; align-items: center; gap: 10px; margin-top: 24px;">
                    <label style="display: flex; align-items: center; gap: 8px; font-weight: 700; cursor: pointer; font-size: 13.5px;">
                        <input type="checkbox" name="is_popular" value="1" <?php echo (!empty($edit_plan['is_popular'])) ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                        Highlight as "Most Popular"
                    </label>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Plan Short Description</label>
                    <textarea name="description" rows="2" placeholder="Brief summary of who this plan is best suited for..."><?php echo htmlspecialchars($edit_plan['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Button Text</label>
                    <input type="text" name="button_text" value="<?php echo htmlspecialchars($edit_plan['button_text'] ?? 'Get Started'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Button Link</label>
                    <input type="text" name="button_link" value="<?php echo htmlspecialchars($edit_plan['button_link'] ?? '/contact'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Display Order</label>
                    <input type="number" name="display_order" value="<?php echo htmlspecialchars($edit_plan['display_order'] ?? '0'); ?>">
                </div>
            </div>

            <!-- Features Checklist Repeater -->
            <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid var(--border-color);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px;">
                    <div>
                        <div style="font-weight: 700; font-size: 14px; color: var(--secondary);">Included / Excluded Features</div>
                        <div style="font-size: 12px; color: var(--text-muted);">Check the box if included, uncheck if excluded (greyed out)</div>
                    </div>
                    <button type="button" class="btn btn-sm btn-secondary" onclick="addPlanFeatureRow()">+ Add Feature</button>
                </div>

                <div id="plan_features_container" style="display: flex; flex-direction: column; gap: 10px;">
                    <?php if (empty($edit_features)): ?>
                        <div class="plan-feature-row" style="display: flex; gap: 10px; align-items: center;">
                            <input type="checkbox" name="feat_inc[0]" value="1" checked style="width: 18px; height: 18px;">
                            <input type="text" name="feat_text[0]" placeholder="Feature description (e.g. Startup India DPIIT Recognition)" style="flex: 1;">
                            <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                        </div>
                    <?php else: ?>
                        <?php foreach ($edit_features as $k => $f): ?>
                            <div class="plan-feature-row" style="display: flex; gap: 10px; align-items: center;">
                                <input type="checkbox" name="feat_inc[<?php echo $k; ?>]" value="1" <?php echo !empty($f['included']) ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                                <input type="text" name="feat_text[<?php echo $k; ?>]" value="<?php echo htmlspecialchars($f['text'] ?? ''); ?>" style="flex: 1;">
                                <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                            </div>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </div>
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 24px; padding: 12px;">
                <?php echo $edit_plan ? 'Update Pricing Plan' : 'Save Pricing Plan'; ?> &rarr;
            </button>
        </form>
    </div>
</div>

<script>
let planFeatureIdx = 100;
function addPlanFeatureRow() {
    const container = document.getElementById('plan_features_container');
    const div = document.createElement('div');
    div.className = 'plan-feature-row';
    div.style = 'display: flex; gap: 10px; align-items: center;';
    div.innerHTML = `
        <input type="checkbox" name="feat_inc[${planFeatureIdx}]" value="1" checked style="width: 18px; height: 18px;">
        <input type="text" name="feat_text[${planFeatureIdx}]" placeholder="Feature description..." style="flex: 1;">
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(div);
    planFeatureIdx++;
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

