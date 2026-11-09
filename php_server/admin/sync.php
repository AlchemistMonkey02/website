<?php
$page_title = "Sync & Export JSON Cache";
require_once __DIR__ . '/header.php';
require_permission('settings');

$synced = false;
if ($_SERVER['REQUEST_METHOD'] === 'POST' || isset($_GET['action'])) {
    sync_all_to_json($db);
    $synced = true;
    set_flash_message('success', 'All database content successfully synchronized to JSON files!');
}
?>

<div class="card" style="max-width: 700px; margin: 0 auto; text-align: center; padding: 40px 30px;">
    <div style="font-size: 48px; margin-bottom: 16px;">🔄</div>
    <h2 style="font-size: 22px; font-weight: 800; color: var(--secondary); margin-bottom: 10px;">
        Synchronize CMS Data to Local Cache
    </h2>
    <p style="font-size: 14px; color: var(--text-muted); line-height: 1.6; margin-bottom: 24px;">
        This tool dumps the current contents of your SQLite database into clean JSON files inside the <code>/content/</code> directory (e.g. <code>site_settings.json</code>, <code>services.json</code>, <code>blog.json</code>, <code>faqs.json</code>, <code>pricing.json</code>, and page JSONs). This allows local Next.js commands like <code>npm run build</code> to produce static files matching your CMS!
    </p>

    <form method="POST" action="sync.php">
        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px;">
            Export & Sync All Content Now &rarr;
        </button>
    </form>

    <div style="margin-top: 30px; text-align: left; background: #f8fafc; padding: 20px; border-radius: 12px; border: 1px solid var(--border-color); font-size: 13px;">
        <div style="font-weight: 700; color: var(--secondary); margin-bottom: 8px;">Synchronized Targets:</div>
        <ul style="color: #475569; padding-left: 20px; line-height: 1.6;">
            <li><code>content/site_settings.json</code> &bull; Global brand, contact, and modal settings</li>
            <li><code>content/pages/home.json</code> &bull; Homepage hero, stats, and roadmap</li>
            <li><code>content/pages/about.json</code> &bull; About story, features, and pillars</li>
            <li><code>content/pages/contact.json</code> &bull; Contact form and maps</li>
            <li><code>content/services.json</code> &bull; All 35+ services and schemes</li>
            <li><code>content/blog.json</code> &bull; Published blog articles</li>
            <li><code>content/faqs.json</code> &bull; Frequently asked questions</li>
            <li><code>content/pricing.json</code> &bull; Pricing tiers and deliverables</li>
            <li><code>content/team.json</code> &bull; Team profiles and leadership</li>
        </ul>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

