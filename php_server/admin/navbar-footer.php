<?php
$page_title = "Navbar & Footer Manager";
require_once __DIR__ . '/header.php';

$root_dir = dirname(__DIR__, 2);
$navbar_file = $root_dir . '/content/navbar.json';
$footer_file = $root_dir . '/content/footer.json';

$nav_data = file_exists($navbar_file) ? (json_decode(file_get_contents($navbar_file), true) ?: []) : [];
$foot_data = file_exists($footer_file) ? (json_decode(file_get_contents($footer_file), true) ?: []) : [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // 1. Navbar
    $nav_items = [];
    if (isset($_POST['nav_name']) && is_array($_POST['nav_name'])) {
        foreach ($_POST['nav_name'] as $idx => $name) {
            $name = trim($name);
            if ($name === '') continue;
            $type = trim($_POST['nav_type'][$idx] ?? 'link');
            $nav_items[] = [
                'order' => (int)($_POST['nav_order'][$idx] ?? ($idx + 1)),
                'id' => preg_replace('/[^a-z0-9]+/', '-', strtolower($name)),
                'name' => $name,
                'href' => trim($_POST['nav_href'][$idx] ?? '/'),
                'type' => $type,
                'enabled' => ($_POST['nav_enabled'][$idx] ?? '1') === '1',
            ];
            if ($type !== 'link') {
                $nav_items[count($nav_items) - 1]['hasDropdown'] = true;
            }
        }
    }
    usort($nav_items, fn($a, $b) => ($a['order'] ?? 0) <=> ($b['order'] ?? 0));
    foreach ($nav_items as &$ni) { unset($ni['order']); }
    unset($ni);

    $kb_items = [];
    if (isset($_POST['kb_name']) && is_array($_POST['kb_name'])) {
        foreach ($_POST['kb_name'] as $idx => $name) {
            $name = trim($name);
            if ($name === '') continue;
            $kb_items[] = [
                'name' => $name,
                'href' => trim($_POST['kb_href'][$idx] ?? '/'),
            ];
        }
    }

    $new_nav = [
        'topBar' => [
            'enabled' => isset($_POST['topbar_enabled']),
            'ctaText' => trim($_POST['topbar_cta'] ?? 'Consult an Expert'),
        ],
        'navItems' => $nav_items,
        'knowledgeBaseDropdownItems' => $kb_items,
    ];

    // 2. Footer
    $parseFooterLinks = function ($namesKey, $hrefsKey) {
        $links = [];
        if (isset($_POST[$namesKey]) && is_array($_POST[$namesKey])) {
            foreach ($_POST[$namesKey] as $idx => $name) {
                $name = trim($name);
                if ($name === '') continue;
                $links[] = [
                    'name' => $name,
                    'href' => trim($_POST[$hrefsKey][$idx] ?? '/'),
                ];
            }
        }
        return $links;
    };

    $new_foot = [
        'servicesLinks' => $parseFooterLinks('fs_name', 'fs_href'),
        'popularSchemesLinks' => $parseFooterLinks('fp_name', 'fp_href'),
        'companyLinks' => $parseFooterLinks('fc_name', 'fc_href'),
    ];

    file_put_contents($navbar_file, json_encode($new_nav, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    file_put_contents($footer_file, json_encode($new_foot, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    set_flash_message('success', 'Navbar & Footer configuration saved successfully.');
    header("Location: navbar-footer.php");
    exit;
}

$topBar = $nav_data['topBar'] ?? ['enabled' => true, 'ctaText' => 'Consult an Expert'];
$navItems = $nav_data['navItems'] ?? [];
$kbItems = $nav_data['knowledgeBaseDropdownItems'] ?? [];
$servicesLinks = $foot_data['servicesLinks'] ?? [];
$popularSchemesLinks = $foot_data['popularSchemesLinks'] ?? [];
$companyLinks = $foot_data['companyLinks'] ?? [];
?>

<form method="POST" action="navbar-footer.php">
    <!-- 1. Top Bar Settings -->
    <div class="card">
        <div class="card-header">
            <div>
                <h2 class="card-title">1. Top Bar &amp; Header CTA</h2>
                <p class="card-subtitle">Control the top announcement/contact bar and primary header button (address, phone &amp; email are in Site Settings)</p>
            </div>
        </div>
        <div class="form-grid">
            <div class="form-group">
                <label class="form-label" style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                    <input type="checkbox" name="topbar_enabled" <?php echo !empty($topBar['enabled']) ? 'checked' : ''; ?> style="width:auto;">
                    <span>Show Top Bar</span>
                </label>
            </div>
            <div class="form-group">
                <label class="form-label">Header CTA Button Text</label>
                <input type="text" name="topbar_cta" value="<?php echo htmlspecialchars($topBar['ctaText'] ?? 'Consult an Expert'); ?>">
            </div>
        </div>
    </div>

    <!-- 2. Main Navbar Links -->
    <div class="card">
        <div class="card-header">
            <div>
                <h2 class="card-title">2. Main Navbar Links</h2>
                <p class="card-subtitle">Add, remove, enable/disable, or edit top-level navigation links</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="addNavRow()">+ Add Nav Link</button>
        </div>
        <div id="nav_container" style="display:flex;flex-direction:column;gap:10px;">
            <?php foreach ($navItems as $nIdx => $item): ?>
                <div class="nf-row" style="display:grid;grid-template-columns:72px 1.2fr 1.4fr 1fr 110px auto;gap:8px;align-items:center;background:#f8fafc;padding:12px;border-radius:10px;border:1px solid var(--border-color);">
                    <input type="number" name="nav_order[]" value="<?php echo $nIdx + 1; ?>" min="1" onchange="reorderNavTo(this)" title="Display Order" style="text-align:center;">
                    <input type="text" name="nav_name[]" value="<?php echo htmlspecialchars($item['name'] ?? ''); ?>" placeholder="Link Label" required>
                    <input type="text" name="nav_href[]" value="<?php echo htmlspecialchars($item['href'] ?? '/'); ?>" placeholder="/path">
                    <select name="nav_type[]">
                        <?php foreach (['link' => 'Standard Link', 'mega-services' => 'Services Mega Menu', 'mega-licenses' => 'Licenses Mega Menu', 'dropdown-knowledge' => 'Knowledge Dropdown'] as $tk => $tl): ?>
                            <option value="<?php echo $tk; ?>" <?php echo ($item['type'] ?? 'link') === $tk ? 'selected' : ''; ?>><?php echo $tl; ?></option>
                        <?php endforeach; ?>
                    </select>
                    <select name="nav_enabled[]">
                        <option value="1" <?php echo !empty($item['enabled']) ? 'selected' : ''; ?>>Visible</option>
                        <option value="0" <?php echo empty($item['enabled']) ? 'selected' : ''; ?>>Hidden</option>
                    </select>
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- 3. Knowledge Base Dropdown -->
    <div class="card">
        <div class="card-header">
            <div>
                <h2 class="card-title">3. Knowledge Base Dropdown Links</h2>
                <p class="card-subtitle">Sub-links shown under the Knowledge Base dropdown</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="addSimpleLinkRow('kb_container', 'kb_name[]', 'kb_href[]')">+ Add Link</button>
        </div>
        <div id="kb_container" style="display:flex;flex-direction:column;gap:10px;">
            <?php foreach ($kbItems as $kb): ?>
                <div class="nf-row" style="display:grid;grid-template-columns:1fr 1.5fr auto;gap:10px;align-items:center;background:#f8fafc;padding:10px 12px;border-radius:10px;border:1px solid var(--border-color);">
                    <input type="text" name="kb_name[]" value="<?php echo htmlspecialchars($kb['name'] ?? ''); ?>" placeholder="Label" required>
                    <input type="text" name="kb_href[]" value="<?php echo htmlspecialchars($kb['href'] ?? '/'); ?>" placeholder="/knowledge-base/...">
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- 4. Footer Columns -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(320px, 1fr));gap:20px;">
        <?php
        $footerCols = [
            ['title' => '4. Footer — Our Services', 'id' => 'fs_container', 'nameKey' => 'fs_name[]', 'hrefKey' => 'fs_href[]', 'items' => $servicesLinks],
            ['title' => '5. Footer — Popular Schemes', 'id' => 'fp_container', 'nameKey' => 'fp_name[]', 'hrefKey' => 'fp_href[]', 'items' => $popularSchemesLinks],
            ['title' => '6. Footer — Company', 'id' => 'fc_container', 'nameKey' => 'fc_name[]', 'hrefKey' => 'fc_href[]', 'items' => $companyLinks],
        ];
        foreach ($footerCols as $col):
        ?>
            <div class="card">
                <div class="card-header">
                    <div><h2 class="card-title" style="font-size:16px;"><?php echo $col['title']; ?></h2></div>
                    <button type="button" class="btn btn-secondary btn-sm" onclick="addSimpleLinkRow('<?php echo $col['id']; ?>', '<?php echo $col['nameKey']; ?>', '<?php echo $col['hrefKey']; ?>')">+ Add</button>
                </div>
                <div id="<?php echo $col['id']; ?>" style="display:flex;flex-direction:column;gap:8px;">
                    <?php foreach ($col['items'] as $fl): ?>
                        <div style="display:grid;grid-template-columns:1fr 1.2fr auto;gap:8px;align-items:center;background:#f8fafc;padding:8px 10px;border-radius:8px;border:1px solid var(--border-color);">
                            <input type="text" name="<?php echo $col['nameKey']; ?>" value="<?php echo htmlspecialchars($fl['name'] ?? ''); ?>" placeholder="Label" required>
                            <input type="text" name="<?php echo $col['hrefKey']; ?>" value="<?php echo htmlspecialchars($fl['href'] ?? '/'); ?>" placeholder="/path">
                            <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endforeach; ?>
    </div>

    <div style="margin-top: 20px; margin-bottom: 40px;">
        <button type="submit" class="btn btn-primary" style="background: #0E173C; color: #fff; padding: 14px 28px; border-radius: 10px; font-weight: 700; border: none; cursor: pointer;">
            Save Navbar &amp; Footer
        </button>
    </div>
</form>

<script>
function addNavRow() {
    const c = document.getElementById('nav_container');
    const n = c.children.length + 1;
    const d = document.createElement('div');
    d.className = 'nf-row';
    d.style.cssText = 'display:grid;grid-template-columns:72px 1.2fr 1.4fr 1fr 110px auto;gap:8px;align-items:center;background:#f8fafc;padding:12px;border-radius:10px;border:1px solid var(--border-color);';
    d.innerHTML = `<input type="number" name="nav_order[]" value="${n}" min="1" onchange="reorderNavTo(this)" title="Display Order" style="text-align:center;">
        <input type="text" name="nav_name[]" placeholder="Link Label" required>
        <input type="text" name="nav_href[]" placeholder="/path" value="/">
        <select name="nav_type[]"><option value="link">Standard Link</option><option value="mega-services">Services Mega Menu</option><option value="mega-licenses">Licenses Mega Menu</option><option value="dropdown-knowledge">Knowledge Dropdown</option></select>
        <select name="nav_enabled[]"><option value="1">Visible</option><option value="0">Hidden</option></select>
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>`;
    c.appendChild(d);
}

function reorderNavTo(input) {
    const c = document.getElementById('nav_container');
    const row = input.closest('.nf-row');
    const rows = Array.from(c.children);
    let target = parseInt(input.value, 10);
    if (isNaN(target) || target < 1) target = 1;
    if (target > rows.length) target = rows.length;
    const otherRows = rows.filter(r => r !== row);
    const refNode = otherRows[target - 1] || null;
    c.insertBefore(row, refNode);
    Array.from(c.children).forEach((r, idx) => {
        const numInput = r.querySelector('input[name="nav_order[]"]');
        if (numInput) numInput.value = idx + 1;
    });
}

function addSimpleLinkRow(containerId, nameKey, hrefKey) {
    const c = document.getElementById(containerId);
    const d = document.createElement('div');
    d.style.cssText = 'display:grid;grid-template-columns:1fr 1.2fr auto;gap:8px;align-items:center;background:#f8fafc;padding:8px 10px;border-radius:8px;border:1px solid var(--border-color);';
    d.innerHTML = `<input type="text" name="${nameKey}" placeholder="Label" required>
        <input type="text" name="${hrefKey}" placeholder="/path" value="/">
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>`;
    c.appendChild(d);
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
