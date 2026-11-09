<?php
$page_title = "Robots.txt Editor";
require_once __DIR__ . '/header.php';
require_permission('seo');

$robots_path = dirname(__DIR__) . '/robots.txt';
$root_robots_path = dirname(dirname(__DIR__)) . '/robots.txt';

$default_robots = "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /uploads/\n\nSitemap: https://venturesnodes.com/sitemap.xml\n";

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $content = $_POST['robots_content'] ?? '';
    @file_put_contents($robots_path, $content);
    @file_put_contents($root_robots_path, $content);

    set_flash_message('success', 'robots.txt file successfully updated.');
    header("Location: robots.php");
    exit;
}

$current_content = file_exists($robots_path) ? @file_get_contents($robots_path) : (file_exists($root_robots_path) ? @file_get_contents($root_robots_path) : $default_robots);
?>

<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; background:#ffffff; border:1px solid var(--border-color); padding:16px 20px; border-radius:12px; flex-wrap:wrap; gap:12px;">
    <div>
        <h2 style="font-size:18px; font-weight:800; color:var(--secondary); margin:0 0 4px 0;">
            Robots.txt Direct Editor
        </h2>
        <p style="color:var(--text-muted); font-size:13px; margin:0;">
            Instruct Googlebot, Bingbot, and search engine crawlers which sections of the site they may crawl and index.
        </p>
    </div>
    <div style="display:flex; gap:10px;">
        <a href="seo.php" class="btn btn-outline" style="font-size:13px;">&larr; Back to SEO Suite</a>
        <a href="../robots.txt" target="_blank" class="btn btn-outline" style="font-size:13px;">View Live robots.txt &rarr;</a>
    </div>
</div>

<div class="card" style="max-width:900px; margin:0 auto;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
        <div style="font-weight:700; font-size:15px; color:var(--secondary);">Edit robots.txt Rules</div>
        <div style="display:flex; gap:8px;">
            <button type="button" class="btn btn-sm btn-outline" onclick="loadPreset('standard')" style="font-size:11px;">Preset: Standard SEO</button>
            <button type="button" class="btn btn-sm btn-outline" onclick="loadPreset('block_ai')" style="font-size:11px;">Preset: Block AI Crawlers</button>
            <button type="button" class="btn btn-sm btn-outline" onclick="loadPreset('allow_all')" style="font-size:11px;">Preset: Allow All</button>
        </div>
    </div>

    <form method="POST">
        <div style="margin-bottom:20px;">
            <textarea name="robots_content" id="robots_content" rows="14" class="form-control" style="font-family:monospace; font-size:13.5px; line-height:1.6; background:#09101f; color:#38bdf8; padding:16px; border-radius:8px;"><?php echo htmlspecialchars($current_content); ?></textarea>
        </div>

        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:14px; margin-bottom:20px; font-size:12.5px; color:#475569; line-height:1.5;">
            💡 <strong>Best Practice:</strong> Always keep <code>Disallow: /admin/</code> and <code>Disallow: /api/</code> to prevent search engine indexing of private management routes. Ensure your <code>Sitemap:</code> directive points to your live URL.
        </div>

        <div style="display:flex; justify-content:flex-end; gap:12px;">
            <button type="submit" class="btn btn-primary" style="padding:12px 32px; font-size:14px; font-weight:700;">
                💾 Save robots.txt
            </button>
        </div>
    </form>
</div>

<script>
function loadPreset(type) {
    const el = document.getElementById('robots_content');
    if (type === 'standard') {
        el.value = "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /uploads/\n\nSitemap: https://venturesnodes.com/sitemap.xml\n";
    } else if (type === 'block_ai') {
        el.value = "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /uploads/\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n\nUser-agent: anthropic-ai\nDisallow: /\n\nUser-agent: Claude-Web\nDisallow: /\n\nSitemap: https://venturesnodes.com/sitemap.xml\n";
    } else if (type === 'allow_all') {
        el.value = "User-agent: *\nAllow: /\n\nSitemap: https://venturesnodes.com/sitemap.xml\n";
    }
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

