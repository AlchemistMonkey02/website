<?php
$page_title = "Services Manager";
require_once __DIR__ . '/header.php';
require_permission('services');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM services WHERE id = ?");
    $stmt->execute([$del_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'Service deleted successfully.');
    header("Location: services.php");
    exit;
}

// Handle Toggle Status
if (isset($_GET['toggle'])) {
    $t_id = (int)$_GET['toggle'];
    $stmt = $db->prepare("UPDATE services SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END WHERE id = ?");
    $stmt->execute([$t_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'Service status updated.');
    header("Location: services.php");
    exit;
}

// Filters
$category = $_GET['cat'] ?? '';
$search = trim($_GET['q'] ?? '');

$all_categories = $db->query("SELECT * FROM service_categories ORDER BY display_order ASC, name ASC")->fetchAll();
$category_map = [];
foreach ($all_categories as $c) {
    $category_map[$c['slug']] = $c['name'];
}

$sql = "SELECT * FROM services WHERE 1=1";
$params = [];

if (!empty($category)) {
    $sql .= " AND category = ?";
    $params[] = $category;
}

if (!empty($search)) {
    $sql .= " AND (title LIKE ? OR slug LIKE ? OR description LIKE ?)";
    $params[] = "%$search%";
    $params[] = "%$search%";
    $params[] = "%$search%";
}

$sql .= " ORDER BY display_order ASC, title ASC";
$stmt = $db->prepare($sql);
$stmt->execute($params);
$services = $stmt->fetchAll();
?>

<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 18px; font-weight: 700; color: var(--secondary);">All Services (<?php echo count($services); ?>)</h2>
        <div style="font-size: 13px; color: var(--text-muted);">Manage all service offerings, scheme details, and landing pages</div>
    </div>
    <div style="display: flex; gap: 10px;">
        <a href="categories.php" class="btn btn-secondary">
            <span>🏷️</span> Manage Categories
        </a>
        <a href="service-edit.php" class="btn btn-primary">
            <span>➕</span> Add New Service
        </a>
    </div>
</div>

<!-- Filters Bar -->
<div class="card" style="padding: 16px 20px; margin-bottom: 20px;">
    <form method="GET" action="services.php" style="display: flex; gap: 14px; align-items: center; flex-wrap: wrap;">
        <input type="text" name="q" value="<?php echo htmlspecialchars($search); ?>" placeholder="Search services by title or slug..." style="flex: 1; min-width: 220px; margin: 0;">
        
        <select name="cat" style="width: auto; min-width: 180px; margin: 0;">
            <option value="">All Categories</option>
            <?php foreach ($all_categories as $cat_item): ?>
                <option value="<?php echo htmlspecialchars($cat_item['slug']); ?>" <?php echo $category === $cat_item['slug'] ? 'selected' : ''; ?>>
                    <?php echo htmlspecialchars($cat_item['name']); ?>
                </option>
            <?php endforeach; ?>
        </select>

        <button type="submit" class="btn btn-secondary btn-sm" style="height: 42px;">Filter</button>
        <?php if (!empty($search) || !empty($category)): ?>
            <a href="services.php" class="btn btn-sm" style="color: var(--text-muted);">Reset</a>
        <?php endif; ?>
    </form>
</div>

<!-- Services Hierarchy by Main Category -->
<?php
$grouped_services = [];
foreach ($services as $srv) {
    $cslug = $srv['category'] ?: 'uncategorized';
    $grouped_services[$cslug][] = $srv;
}
$cat_by_slug = [];
$ordered_slugs = [];
foreach ($all_categories as $c) {
    $cat_by_slug[$c['slug']] = $c;
    if (empty($category) || $category === $c['slug']) {
        $ordered_slugs[] = $c['slug'];
    }
}
foreach (array_keys($grouped_services) as $gs) {
    if (!in_array($gs, $ordered_slugs, true)) {
        $ordered_slugs[] = $gs;
    }
}
?>

<?php if (empty($ordered_slugs)): ?>
    <div class="card" style="text-align: center; padding: 40px; color: var(--text-muted);">
        No services found matching your criteria.
    </div>
<?php else: ?>
    <?php foreach ($ordered_slugs as $cslug):
        $cat_services = $grouped_services[$cslug] ?? [];
        $cat_info = $cat_by_slug[$cslug] ?? null;
        $cat_title = $cat_info ? $cat_info['name'] : ucfirst(str_replace('-', ' ', $cslug));
    ?>
        <div class="card" style="padding: 0; overflow: hidden; margin-bottom: 24px;">
            <div style="padding: 16px 22px; background: #f8fafc; border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <div style="font-weight: 800; font-size: 16px; color: #0E173C; display: flex; align-items: center; gap: 10px;">
                        <span><?php echo htmlspecialchars($cat_title); ?></span>
                        <span class="badge badge-blue"><?php echo count($cat_services); ?> services</span>
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 2px;">
                        Category slug: <code><?php echo htmlspecialchars($cslug); ?></code>
                    </div>
                </div>
                <div style="display: flex; gap: 8px; align-items: center;">
                    <?php if ($cat_info): ?>
                        <a href="categories.php?edit=<?php echo $cat_info['id']; ?>" class="btn btn-sm btn-secondary">Edit Category</a>
                    <?php endif; ?>
                    <a href="service-edit.php?cat=<?php echo urlencode($cslug); ?>" class="btn btn-sm btn-primary">+ Add Service</a>
                </div>
            </div>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th style="width: 50px;">Image</th>
                            <th>Service Title</th>
                            <th>Slug / Route</th>
                            <th>Badge / Subtitle</th>
                            <th>Status</th>
                            <th style="text-align: right;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($cat_services as $srv): ?>
                            <tr>
                                <td>
                                    <?php if (!empty($srv['image'])): ?>
                                        <img src="<?php echo htmlspecialchars($srv['image']); ?>" style="width: 40px; height: 40px; border-radius: 8px; object-fit: cover;" alt="">
                                    <?php else: ?>
                                        <div style="width: 40px; height: 40px; border-radius: 8px; background: #e2e8f0; display: flex; align-items: center; justify-content: center; font-size: 16px;">💼</div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <strong style="color: var(--secondary); font-size: 14px;"><?php echo htmlspecialchars($srv['title']); ?></strong>
                                    <?php if (!empty($srv['description'])): ?>
                                        <div style="font-size: 12px; color: var(--text-muted); max-width: 320px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                            <?php echo htmlspecialchars($srv['description']); ?>
                                        </div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <a href="../services/<?php echo urlencode($srv['slug']); ?>/" target="_blank" style="color: var(--primary); text-decoration: none; font-size: 12.5px; font-weight: 600;">
                                        /services/<?php echo htmlspecialchars($srv['slug']); ?>/ ↗
                                    </a>
                                </td>
                                <td>
                                    <?php if (!empty($srv['subtitle'])): ?>
                                        <span class="badge badge-blue"><?php echo htmlspecialchars($srv['subtitle']); ?></span>
                                    <?php else: ?>
                                        <span style="color: var(--text-muted); font-size: 12px;">—</span>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <a href="services.php?toggle=<?php echo $srv['id']; ?>" style="text-decoration: none;">
                                        <?php if ($srv['is_active'] == 1): ?>
                                            <span class="badge badge-green">Active</span>
                                        <?php else: ?>
                                            <span class="badge badge-gray">Draft</span>
                                        <?php endif; ?>
                                    </a>
                                </td>
                                <td style="text-align: right; white-space: nowrap;">
                                    <a href="service-edit.php?id=<?php echo $srv['id']; ?>" class="btn btn-sm btn-secondary" style="margin-right: 6px;">Edit</a>
                                    <a href="services.php?delete=<?php echo $srv['id']; ?>" class="btn btn-sm btn-danger" onclick="return confirm('Are you sure you want to delete this service?');">Delete</a>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        </div>
    <?php endforeach; ?>
<?php endif; ?>

<?php require_once __DIR__ . '/footer.php'; ?>

