<?php
$page_title = "XML Sitemap Generator & Manager";
require_once __DIR__ . '/header.php';
require_permission('seo');

$site_url = rtrim(get_site_setting($db, 'site_canonical_url', 'https://venturesnodes.com'), '/');
$sitemap_path = dirname(__DIR__) . '/sitemap.xml';

$msg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $site_url = rtrim($_POST['site_url'] ?? 'https://venturesnodes.com', '/');
    
    // Collect all URLs to index
    $urls = [];

    // 1. Core & Category Landing Pages
    $core_pages = [
        ['loc' => '/', 'priority' => '1.0', 'changefreq' => 'weekly'],
        ['loc' => '/about', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/services', 'priority' => '0.9', 'changefreq' => 'weekly'],
        ['loc' => '/startup-registration', 'priority' => '0.9', 'changefreq' => 'weekly'],
        ['loc' => '/funding', 'priority' => '0.9', 'changefreq' => 'weekly'],
        ['loc' => '/direct-taxation', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/gst', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/roc-compliances', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/ecommerce-marketplaces', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/audit-assurance', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/it-ai-solutions', 'priority' => '0.9', 'changefreq' => 'weekly'],
        ['loc' => '/licenses', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/knowledge-base', 'priority' => '0.85', 'changefreq' => 'weekly'],
        ['loc' => '/why-choose-us', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/blog', 'priority' => '0.8', 'changefreq' => 'daily'],
        ['loc' => '/pricing', 'priority' => '0.8', 'changefreq' => 'weekly'],
        ['loc' => '/team', 'priority' => '0.7', 'changefreq' => 'monthly'],
        ['loc' => '/faq', 'priority' => '0.7', 'changefreq' => 'monthly'],
        ['loc' => '/contact', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/assessment', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/eligibility', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/location/jaipur', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/legal/privacy-policy', 'priority' => '0.5', 'changefreq' => 'yearly'],
        ['loc' => '/legal/terms-conditions', 'priority' => '0.5', 'changefreq' => 'yearly'],
        ['loc' => '/legal/refund-policy', 'priority' => '0.5', 'changefreq' => 'yearly'],
    ];

    foreach ($core_pages as $cp) {
        $urls[$cp['loc']] = [
            'loc' => $site_url . $cp['loc'],
            'lastmod' => date('Y-m-d'),
            'changefreq' => $cp['changefreq'],
            'priority' => $cp['priority']
        ];
    }

    // 2. All Services from DB (mapped to their category route)
    $cat_route_map = [
        'schemes' => 'funding',
        'startup-registration' => 'startup-registration',
        'direct-taxation' => 'direct-taxation',
        'gst' => 'gst',
        'roc-compliances' => 'roc-compliances',
        'ecommerce-marketplaces' => 'ecommerce-marketplaces',
        'audit-assurance' => 'audit-assurance',
        'it-ai-solutions' => 'it-ai-solutions',
        'licenses' => 'licenses',
        'knowledge-base' => 'knowledge-base',
    ];
    $services = $db->query("SELECT slug, category, updated_at FROM services WHERE is_active = 1")->fetchAll();
    foreach ($services as $s) {
        $prefix = $cat_route_map[$s['category']] ?? 'services';
        $loc = '/' . $prefix . '/' . $s['slug'];
        $urls[$loc] = [
            'loc' => $site_url . $loc,
            'lastmod' => !empty($s['updated_at']) ? date('Y-m-d', strtotime($s['updated_at'])) : date('Y-m-d'),
            'changefreq' => 'weekly',
            'priority' => '0.85'
        ];
    }

    // 3. Blog Posts from DB
    $blogs = $db->query("SELECT slug, updated_at, published_date FROM blog_posts WHERE is_published = 1")->fetchAll();
    foreach ($blogs as $b) {
        $loc = '/blog/' . $b['slug'];
        $date = !empty($b['updated_at']) ? $b['updated_at'] : (!empty($b['published_date']) ? $b['published_date'] : date('Y-m-d'));
        $urls[$loc] = [
            'loc' => $site_url . $loc,
            'lastmod' => date('Y-m-d', strtotime($date)),
            'changefreq' => 'weekly',
            'priority' => '0.7'
        ];
    }

    // 4. Overwrite/merge custom SEO entries from pages table
    $seo_entries = $db->query("SELECT url_slug, priority, changefreq, robots_meta, is_redirect FROM pages")->fetchAll();
    foreach ($seo_entries as $se) {
        // Skip redirects or noindex pages
        if ($se['is_redirect'] == 1 || strpos($se['robots_meta'] ?? '', 'noindex') !== false) {
            unset($urls[$se['url_slug']]);
            continue;
        }

        $loc = $se['url_slug'];
        if (isset($urls[$loc])) {
            if (!empty($se['priority'])) $urls[$loc]['priority'] = $se['priority'];
            if (!empty($se['changefreq'])) $urls[$loc]['changefreq'] = $se['changefreq'];
        } else {
            $urls[$loc] = [
                'loc' => $site_url . ($loc === '/' ? '' : $loc),
                'lastmod' => date('Y-m-d'),
                'changefreq' => !empty($se['changefreq']) ? $se['changefreq'] : 'weekly',
                'priority' => !empty($se['priority']) ? $se['priority'] : '0.8'
            ];
        }
    }

    // Build XML Content
    $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
    $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
    foreach ($urls as $item) {
        $xml .= "  <url>\n";
        $xml .= "    <loc>" . htmlspecialchars($item['loc']) . "</loc>\n";
        $xml .= "    <lastmod>" . $item['lastmod'] . "</lastmod>\n";
        $xml .= "    <changefreq>" . $item['changefreq'] . "</changefreq>\n";
        $xml .= "    <priority>" . $item['priority'] . "</priority>\n";
        $xml .= "  </url>\n";
    }
    $xml .= '</urlset>';

    @file_put_contents($sitemap_path, $xml);
    // Also save in root directory if accessible
    $root_sitemap = dirname(dirname(__DIR__)) . '/sitemap.xml';
    @file_put_contents($root_sitemap, $xml);

    set_flash_message('success', 'XML Sitemap successfully regenerated with ' . count($urls) . ' live URLs!');
    header("Location: sitemap.php");
    exit;
}

$sitemap_exists = file_exists($sitemap_path);
$sitemap_size = $sitemap_exists ? filesize($sitemap_path) : 0;
$sitemap_mtime = $sitemap_exists ? filemtime($sitemap_path) : 0;
$sitemap_preview = $sitemap_exists ? @file_get_contents($sitemap_path) : '';
?>

<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; background:#ffffff; border:1px solid var(--border-color); padding:16px 20px; border-radius:12px; flex-wrap:wrap; gap:12px;">
    <div>
        <h2 style="font-size:18px; font-weight:800; color:var(--secondary); margin:0 0 4px 0;">
            XML Sitemap Management
        </h2>
        <p style="color:var(--text-muted); font-size:13px; margin:0;">
            Automatically collects all pages, 55+ services, and blog posts into Google & Bing standard sitemap.xml.
        </p>
    </div>
    <div style="display:flex; gap:10px;">
        <a href="seo.php" class="btn btn-outline" style="font-size:13px;">&larr; Back to SEO Suite</a>
        <a href="../sitemap.xml" target="_blank" class="btn btn-outline" style="font-size:13px;">View Live XML &rarr;</a>
    </div>
</div>

<div class="form-grid-2" style="display:grid; grid-template-columns: 1fr 1.5fr; gap:24px;">
    <!-- Generator Config -->
    <div class="card">
        <h3 style="font-size:16px; font-weight:700; color:var(--secondary); margin-bottom:16px; border-bottom:1px solid var(--border-color); padding-bottom:10px;">
            Sitemap Configuration
        </h3>

        <div style="margin-bottom:20px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px;">
            <div style="font-size:12px; text-transform:uppercase; color:#64748b; font-weight:700; margin-bottom:8px;">Current Status</div>
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <span style="width:8px; height:8px; border-radius:50%; background:<?php echo $sitemap_exists ? '#16a34a' : '#dc2626'; ?>;"></span>
                <span style="font-weight:700; font-size:14px;"><?php echo $sitemap_exists ? 'Sitemap is Active & Generated' : 'Not generated yet'; ?></span>
            </div>
            <?php if ($sitemap_exists): ?>
                <div style="font-size:12px; color:var(--text-muted);">
                    Last updated: <?php echo date('M j, Y H:i:s', $sitemap_mtime); ?><br>
                    File size: <?php echo round($sitemap_size / 1024, 2); ?> KB
                </div>
            <?php endif; ?>
        </div>

        <form method="POST">
            <div style="margin-bottom:16px;">
                <label class="form-label">Production Website Base URL</label>
                <input type="url" name="site_url" class="form-control" value="<?php echo htmlspecialchars($site_url); ?>" required placeholder="https://venturesnodes.com">
                <small style="color:var(--text-muted); font-size:11px;">Search engines require absolute URLs (https://venturesnodes.com/page).</small>
            </div>

            <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:8px; padding:12px; margin-bottom:20px; font-size:12.5px; color:#166534; line-height:1.5;">
                ⚡ <strong>Auto-Discovery Enabled:</strong> Regenerating will scan all active services (55+), published blogs, and pages, respecting custom priority and noindex directives.
            </div>

            <button type="submit" class="btn btn-primary" style="width:100%; padding:12px; font-size:14px; font-weight:700;">
                🔄 Generate & Refresh sitemap.xml
            </button>
        </form>
    </div>

    <!-- Sitemap Live XML Preview -->
    <div class="card" style="padding:0; overflow:hidden;">
        <div style="padding:16px 20px; background:#f8fafc; border-bottom:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center;">
            <div style="font-weight:700; font-size:14px; color:var(--secondary);">sitemap.xml Preview</div>
            <a href="../sitemap.xml" target="_blank" style="font-size:12px; color:#0284c7; font-weight:600; text-decoration:none;">Open in new tab &nearr;</a>
        </div>
        <div style="padding:16px; background:#09101f; color:#a5b4fc; font-family:monospace; font-size:12px; max-height:600px; overflow-y:auto; white-space:pre-wrap; line-height:1.5;">
<?php echo htmlspecialchars($sitemap_preview ?: 'No sitemap.xml found. Click "Generate & Refresh sitemap.xml" on the left.'); ?>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

