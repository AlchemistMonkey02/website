<?php
$page_title = "Service Categories Manager";
require_once __DIR__ . '/header.php';
require_permission('services');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    
    // Check if services are assigned to this category
    $cat_stmt = $db->prepare("SELECT slug, name FROM service_categories WHERE id = ?");
    $cat_stmt->execute([$del_id]);
    $cat_to_del = $cat_stmt->fetch();
    
    if ($cat_to_del) {
        $count_stmt = $db->prepare("SELECT COUNT(*) FROM services WHERE category = ?");
        $count_stmt->execute([$cat_to_del['slug']]);
        $assigned_count = (int)$count_stmt->fetchColumn();
        
        if ($assigned_count > 0) {
            set_flash_message('danger', "Cannot delete category '{$cat_to_del['name']}' because {$assigned_count} service(s) are assigned to it. Please reassign those services first or change their category.");
        } else {
            $stmt = $db->prepare("DELETE FROM service_categories WHERE id = ?");
            $stmt->execute([$del_id]);
            sync_all_to_json($db);
            set_flash_message('success', "Category '{$cat_to_del['name']}' was successfully deleted.");
        }
    }
    header("Location: categories.php");
    exit;
}

// Handle Add / Edit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    $name = trim($_POST['name'] ?? '');
    $slug = trim($_POST['slug'] ?? '');
    $subtitle = trim($_POST['subtitle'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $icon = trim($_POST['icon'] ?? 'Layers');
    $order = (int)($_POST['display_order'] ?? 0);
    $is_active = isset($_POST['is_active']) ? 1 : 0;

    // Auto-generate slug if empty
    if (empty($slug) && !empty($name)) {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $name), '-'));
    } else {
        $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $slug), '-'));
    }

    if (!empty($name) && !empty($slug)) {
        if ($id > 0) {
            $stmt = $db->prepare("UPDATE service_categories SET name=?, slug=?, subtitle=?, description=?, icon=?, display_order=?, is_active=?, updated_at=CURRENT_TIMESTAMP WHERE id=?");
            $stmt->execute([$name, $slug, $subtitle, $description, $icon, $order, $is_active, $id]);
            $msg = "Service category '{$name}' updated successfully.";
        } else {
            // Check for duplicate slug
            $dup_stmt = $db->prepare("SELECT id FROM service_categories WHERE slug = ?");
            $dup_stmt->execute([$slug]);
            if ($dup_stmt->fetch()) {
                set_flash_message('danger', "A category with the slug '{$slug}' already exists. Please choose a unique slug.");
                header("Location: categories.php");
                exit;
            }
            $stmt = $db->prepare("INSERT INTO service_categories (name, slug, subtitle, description, icon, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$name, $slug, $subtitle, $description, $icon, $order, $is_active]);
            $msg = "New service category '{$name}' created successfully.";
        }
        sync_all_to_json($db);
        set_flash_message('success', $msg);
        header("Location: categories.php");
        exit;
    } else {
        set_flash_message('danger', "Category Name and Slug are required.");
    }
}

// Fetch Category to edit if requested
$edit_cat = null;
if (isset($_GET['edit'])) {
    $stmt = $db->prepare("SELECT * FROM service_categories WHERE id = ?");
    $stmt->execute([(int)$_GET['edit']]);
    $edit_cat = $stmt->fetch();
}

// Fetch all categories
$categories = $db->query("SELECT * FROM service_categories ORDER BY display_order ASC, id ASC")->fetchAll();

// Fetch service counts per category
$service_counts_raw = $db->query("SELECT category, COUNT(*) as cnt FROM services GROUP BY category")->fetchAll(PDO::FETCH_KEY_PAIR);
$total_services = (int)$db->query("SELECT COUNT(*) FROM services")->fetchColumn();
?>

<!-- Action Bar & Stats Summary -->
<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; flex-wrap: wrap; gap: 16px;">
    <div>
        <h2 style="font-size: 20px; font-weight: 800; color: var(--secondary); margin-bottom: 4px;">Service Categories & Taxonomy</h2>
        <p style="font-size: 13px; color: var(--text-muted); margin: 0;">Organize and group your services across filter tabs, navbar menus, and catalog sections.</p>
    </div>
    <div style="display: flex; gap: 10px;">
        <a href="services.php" class="btn btn-secondary">
            <span>💼 View All Services</span>
        </a>
        <a href="service-edit.php" class="btn btn-primary">
            <span>+ Create New Service</span>
        </a>
    </div>
</div>

<style>
.stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; }
.stat-card { background: #fff; border: 1px solid var(--border-color); border-radius: 14px; padding: 18px 22px; box-shadow: 0 2px 8px rgba(14,23,60,0.04); }
.stat-number { font-size: 28px; font-weight: 800; color: #0E173C; line-height: 1.1; }
.stat-label { font-size: 12.5px; font-weight: 600; color: var(--text-muted); margin-top: 4px; }
.form-grid-2 { display: grid; grid-template-columns: 1.45fr 1fr; gap: 24px; align-items: start; }
@media (max-width: 1100px) { .form-grid-2 { grid-template-columns: 1fr; } }
.table-responsive { overflow-x: auto; }
.table-responsive table { width: 100%; border-collapse: collapse; }
.table-responsive th { font-size: 11.5px; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-muted); padding: 12px 14px; border-bottom: 1px solid var(--border-color); background: #f8fafc; text-align: left; white-space: nowrap; }
.table-responsive td { padding: 12px 14px; border-bottom: 1px solid var(--border-color); vertical-align: middle; font-size: 13px; }
.table-responsive tr:hover td { background: #f8fafc; }
</style>

<div class="stats-grid" style="margin-bottom: 24px;">
    <div class="stat-card">
        <div class="stat-number"><?php echo count($categories); ?></div>
        <div class="stat-label">Total Categories</div>
    </div>
    <div class="stat-card">
        <div class="stat-number" style="color: #10b981;"><?php 
            echo count(array_filter($categories, fn($c) => ($c['is_active'] ?? 1) == 1)); 
        ?></div>
        <div class="stat-label">Active Categories</div>
    </div>
    <div class="stat-card">
        <div class="stat-number" style="color: var(--primary);"><?php echo $total_services; ?></div>
        <div class="stat-label">Categorized Services</div>
    </div>
</div>

<div class="form-grid-2">
    <!-- Category Listing -->
    <div class="card" style="padding: 0; overflow: hidden;">
        <div style="padding: 20px 24px; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
            <div>
                <div class="card-title">Existing Categories (<?php echo count($categories); ?>)</div>
                <div class="card-subtitle">Drag or reorder via Display Order to adjust sorting on the live website</div>
            </div>
            <?php if ($edit_cat): ?>
                <a href="categories.php" class="btn btn-secondary" style="padding: 6px 14px; font-size: 12px;">+ Add New</a>
            <?php endif; ?>
        </div>

        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th style="width: 50px;">Icon</th>
                        <th>Name / Subtitle</th>
                        <th>Slug</th>
                        <th>Services</th>
                        <th>Order</th>
                        <th>Status</th>
                        <th style="text-align: right;">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($categories)): ?>
                        <tr>
                            <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                                No categories found. Create your first category using the form on the right.
                            </td>
                        </tr>
                    <?php else: ?>
                        <?php foreach ($categories as $cat): 
                            $cnt = $service_counts_raw[$cat['slug']] ?? 0;
                        ?>
                            <tr>
                                <td>
                                    <div style="width: 36px; height: 36px; border-radius: 10px; background: rgba(2, 132, 199, 0.1); color: var(--primary); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 12px;">
                                        <?php echo htmlspecialchars(substr($cat['icon'] ?: 'L', 0, 3)); ?>
                                    </div>
                                </td>
                                <td>
                                    <div style="font-weight: 700; color: var(--secondary); font-size: 14px;">
                                        <?php echo htmlspecialchars($cat['name']); ?>
                                    </div>
                                    <?php if (!empty($cat['subtitle'])): ?>
                                        <div style="font-size: 11px; color: var(--text-muted);">
                                            <?php echo htmlspecialchars($cat['subtitle']); ?>
                                        </div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <span style="font-family: monospace; font-size: 12px; background: #f1f5f9; padding: 3px 8px; border-radius: 6px; color: #475569;">
                                        <?php echo htmlspecialchars($cat['slug']); ?>
                                    </span>
                                </td>
                                <td>
                                    <a href="services.php?category=<?php echo urlencode($cat['slug']); ?>" style="display: inline-flex; align-items: center; gap: 4px; text-decoration: none;">
                                        <span class="badge" style="background: rgba(2, 132, 199, 0.1); color: var(--primary); font-weight: 700; padding: 4px 10px; border-radius: 12px;">
                                            <?php echo $cnt; ?> <?php echo $cnt === 1 ? 'service' : 'services'; ?>
                                        </span>
                                    </a>
                                </td>
                                <td>
                                    <span style="font-weight: 600; color: #64748b;"><?php echo (int)($cat['display_order'] ?? 0); ?></span>
                                </td>
                                <td>
                                    <?php if (($cat['is_active'] ?? 1) == 1): ?>
                                        <span class="badge badge-success">Active</span>
                                    <?php else: ?>
                                        <span class="badge" style="background: #e2e8f0; color: #64748b;">Hidden</span>
                                    <?php endif; ?>
                                </td>
                                <td style="text-align: right;">
                                    <div style="display: inline-flex; gap: 6px;">
                                        <a href="categories.php?edit=<?php echo $cat['id']; ?>" class="btn btn-secondary" style="padding: 5px 12px; font-size: 12px;">
                                            Edit
                                        </a>
                                        <a href="categories.php?delete=<?php echo $cat['id']; ?>" class="btn btn-danger" style="padding: 5px 12px; font-size: 12px;" onclick="return confirm('Are you sure you want to delete category \'<?php echo addslashes($cat['name']); ?>\'?');">
                                            Delete
                                        </a>
                                    </div>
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
                <div class="card-title"><?php echo $edit_cat ? 'Edit Category' : 'Add New Category'; ?></div>
                <div class="card-subtitle"><?php echo $edit_cat ? 'Update settings for ' . htmlspecialchars($edit_cat['name']) : 'Create a new category to group services'; ?></div>
            </div>
        </div>

        <form method="POST" action="categories.php" id="catForm">
            <?php if ($edit_cat): ?>
                <input type="hidden" name="id" value="<?php echo $edit_cat['id']; ?>">
            <?php endif; ?>

            <div class="form-group">
                <label class="form-label">Category Name <span style="color: #ef4444;">*</span></label>
                <input type="text" name="name" id="catName" value="<?php echo htmlspecialchars($edit_cat['name'] ?? ''); ?>" placeholder="e.g. Agritech & Rural Subsidies" required>
            </div>

            <div class="form-group">
                <label class="form-label">Category Slug <span style="color: #ef4444;">*</span></label>
                <input type="text" name="slug" id="catSlug" value="<?php echo htmlspecialchars($edit_cat['slug'] ?? ''); ?>" placeholder="e.g. agritech" required>
                <div class="form-hint">Used in URLs and filters: /services?category=slug (lowercase, letters and hyphens only)</div>
            </div>

            <div class="form-group">
                <label class="form-label">Subtitle / Short Badge</label>
                <input type="text" name="subtitle" value="<?php echo htmlspecialchars($edit_cat['subtitle'] ?? ''); ?>" placeholder="e.g. Farm Mechanization & Grants">
            </div>

            <div class="form-group">
                <label class="form-label">Description</label>
                <textarea name="description" rows="3" placeholder="Brief summary of schemes and services under this category..."><?php echo htmlspecialchars($edit_cat['description'] ?? ''); ?></textarea>
            </div>

            <div class="form-group">
                <label class="form-label">Icon Name</label>
                <select name="icon" id="catIconSelect" style="margin-bottom: 8px;">
                    <?php
                    $common_icons = [
                        'Landmark' => '🏛️ Landmark (Government / Grants)',
                        'Code' => '💻 Code (IT & Software)',
                        'Bot' => '🤖 Bot (AI & Automation)',
                        'TrendingUp' => '📈 TrendingUp (Marketing & Growth)',
                        'ShieldCheck' => '🛡️ ShieldCheck (Legal & Compliance)',
                        'Sprout' => '🌱 Sprout (Agriculture / Bio)',
                        'Tractor' => '🚜 Tractor (Agri-Machinery)',
                        'Rocket' => '🚀 Rocket (Startups & Scale)',
                        'Briefcase' => '💼 Briefcase (Business Services)',
                        'Building' => '🏢 Building (Real Estate / Corporate)',
                        'Award' => '🏆 Award (Quality & Certification)',
                        'Globe' => '🌐 Globe (Exports & International)',
                        'Cpu' => '⚙️ Cpu (Hardware & DeepTech)',
                        'Heart' => '❤️ Heart (Healthcare & NGO)',
                        'Layers' => '📑 Layers (General Category)'
                    ];
                    $current_icon = $edit_cat['icon'] ?? 'Layers';
                    foreach ($common_icons as $ico_key => $ico_label) {
                        $sel = ($current_icon === $ico_key) ? 'selected' : '';
                        echo "<option value=\"{$ico_key}\" {$sel}>{$ico_label}</option>";
                    }
                    ?>
                </select>
                <input type="text" name="icon_custom" id="catIconCustom" value="<?php echo htmlspecialchars($current_icon); ?>" placeholder="Or enter custom Lucide icon name..." style="font-family: monospace; font-size: 13px;">
                <div class="form-hint">Choose from popular icons above or type any Lucide icon name</div>
            </div>

            <div class="form-group">
                <label class="form-label">Display Order (Sort Priority)</label>
                <input type="number" name="display_order" value="<?php echo htmlspecialchars($edit_cat['display_order'] ?? (count($categories) + 1)); ?>" min="0">
                <div class="form-hint">Lower numbers appear first in the filter bar (e.g. 1, 2, 3...)</div>
            </div>

            <div class="form-group">
                <label style="display: flex; align-items: center; gap: 10px; cursor: pointer;">
                    <input type="checkbox" name="is_active" value="1" <?php echo ($edit_cat['is_active'] ?? 1) == 1 ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                    <span style="font-weight: 600; color: var(--secondary);">Active (Visible on website)</span>
                </label>
            </div>

            <div style="display: flex; gap: 10px; margin-top: 24px;">
                <button type="submit" class="btn btn-primary" style="flex: 1;">
                    <span><?php echo $edit_cat ? 'Update Category' : 'Create Category'; ?></span>
                </button>
                <?php if ($edit_cat): ?>
                    <a href="categories.php" class="btn btn-secondary">Cancel</a>
                <?php endif; ?>
            </div>
        </form>
    </div>
</div>

<script>
// Auto slugify name if not editing
document.getElementById('catName').addEventListener('input', function(e) {
    var slugInput = document.getElementById('catSlug');
    <?php if (!$edit_cat): ?>
        slugInput.value = e.target.value
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    <?php endif; ?>
});

// Sync dropdown and custom icon input
document.getElementById('catIconSelect').addEventListener('change', function(e) {
    document.getElementById('catIconCustom').value = e.target.value;
});
document.getElementById('catIconCustom').addEventListener('input', function(e) {
    var sel = document.getElementById('catIconSelect');
    var val = e.target.value.trim();
    for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value.toLowerCase() === val.toLowerCase()) {
            sel.selectedIndex = i;
            return;
        }
    }
});
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

