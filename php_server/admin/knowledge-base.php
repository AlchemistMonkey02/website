<?php
$page_title = "Knowledge Base Manager";
require_once __DIR__ . '/header.php';

$root_dir = dirname(__DIR__, 2);
$kb_file = $root_dir . '/content/knowledge-base.json';

$default_articles = [
    ['slug' => 'government-scheme-grant-guides', 'title' => 'Government Scheme & Grant Guides', 'category' => 'Funding & Grants', 'readTime' => '6 min read', 'summary' => 'Comprehensive guide to SISFS, PMEGP, CGTMSE, BIRAC BIG, and RKVY-RAFTAAR.', 'keyTakeaways' => ['Up to ₹50L non-dilutive seed grants', '35% PMEGP capital subsidy', 'Zero equity dilution']],
    ['slug' => 'dpr-detailed-project-report-templates', 'title' => 'DPR (Detailed Project Report) Templates', 'category' => 'Financial Modeling', 'readTime' => '5 min read', 'summary' => 'Bank-grade DPR structure, 3-5 year projections, and unit economics.', 'keyTakeaways' => ['Ministry-compliant format', 'Sensitivity & break-even analysis', 'Milestone tranche schedule']],
    ['slug' => 'startup-india-tax-exemptions-80-iac', 'title' => 'Startup India Tax Exemptions (80-IAC)', 'category' => 'Taxation', 'readTime' => '5 min read', 'summary' => '3 consecutive years of 100% corporate income tax exemption for DPIIT startups.', 'keyTakeaways' => ['100% tax holiday for 3/10 years', 'Turnover up to ₹100 Cr', 'IMB certification required']],
    ['slug' => 'angel-tax-valuation-advisory', 'title' => 'Angel Tax & Valuation Advisory', 'category' => 'Taxation & Valuation', 'readTime' => '4 min read', 'summary' => 'Fair market value (FMV) compliance and DPIIT exemption filings.', 'keyTakeaways' => ['DCF & NAV valuation reports', 'Section 56(2)(viib) compliance', 'Cap table protection']],
    ['slug' => 'due-diligence-checklists', 'title' => 'Due Diligence Checklists', 'category' => 'Compliance', 'readTime' => '7 min read', 'summary' => 'Investor-ready legal, ROC, GST, and IP due diligence checklists.', 'keyTakeaways' => ['ROC & MCA statutory registers', 'GST & TDS reconciliation', 'IP & founder agreements']],
    ['slug' => 'corporate-compliance-calendar-2025-26', 'title' => 'Corporate Compliance Calendar 2025-26', 'category' => 'Compliance', 'readTime' => '5 min read', 'summary' => 'Annual ROC, GST, Income Tax, and MSME compliance deadlines.', 'keyTakeaways' => ['AOC-4 & MGT-7 deadlines', 'GSTR-1 & GSTR-3B dates', 'Advance tax quarters']],
    ['slug' => 'founder-insights-articles', 'title' => 'Founder Insights & Articles', 'category' => 'Insights', 'readTime' => '4 min read', 'summary' => 'Strategic insights on scaling Indian startups and MSMEs.', 'keyTakeaways' => ['Non-dilutive capital strategy', 'Incubator jury preparation', 'AI & digital transformation']],
    ['slug' => 'business-certifications', 'title' => 'Business Certifications', 'category' => 'Certifications', 'readTime' => '5 min read', 'summary' => 'ISO, MSME ZED, CE, FSSAI, and quality certifications for MSMEs.', 'keyTakeaways' => ['80% ZED certification subsidy', 'ISO 9001/27001 credibility', 'GeM & tender eligibility']],
    ['slug' => 'msme-benefits', 'title' => 'MSME Benefits', 'category' => 'MSME', 'readTime' => '5 min read', 'summary' => 'Collateral-free loans, delayed payment protection, and tender preferences.', 'keyTakeaways' => ['CGTMSE collateral-free credit', '45-day payment protection', 'Patent & trademark 50% rebate']],
];

$articles = file_exists($kb_file) ? (json_decode(file_get_contents($kb_file), true) ?: $default_articles) : $default_articles;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (function_exists('save_seo_from_post')) {
        save_seo_from_post($db, '/knowledge-base');
    }
    $updated = [];
    if (isset($_POST['kb_slug']) && is_array($_POST['kb_slug'])) {
        foreach ($_POST['kb_slug'] as $idx => $slug) {
            $slug = trim($slug);
            $title = trim($_POST['kb_title'][$idx] ?? '');
            if ($slug === '' || $title === '') continue;
            $updated[] = [
                'slug' => $slug,
                'title' => $title,
                'category' => trim($_POST['kb_cat'][$idx] ?? 'Guides'),
                'readTime' => trim($_POST['kb_time'][$idx] ?? '5 min read'),
                'summary' => trim($_POST['kb_summary'][$idx] ?? ''),
                'keyTakeaways' => array_values(array_filter(array_map('trim', explode("\n", $_POST['kb_takeaways'][$idx] ?? '')))),
            ];
        }
    }
    file_put_contents($kb_file, json_encode($updated, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    set_flash_message('success', 'Knowledge Base articles saved successfully.');
    header("Location: knowledge-base.php");
    exit;
}
?>

<form method="POST" action="knowledge-base.php">
    <div class="card">
        <div class="card-header">
            <div>
                <h2 class="card-title">Knowledge Base Pages &amp; Guides</h2>
                <p class="card-subtitle">Add, edit, or remove Knowledge Base articles linked from the navbar dropdown</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" onclick="addKbArticleRow()">+ Add Article</button>
        </div>

        <div id="kb_articles_container" style="display:flex;flex-direction:column;gap:16px;">
            <?php foreach ($articles as $idx => $art): ?>
                <div style="padding:18px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;">
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:14px;right:14px;">&times; Remove</button>
                    <div style="font-weight:700;font-size:13px;color:var(--primary);margin-bottom:12px;">
                        Article #<?php echo $idx + 1; ?> — <code>/knowledge-base/<?php echo htmlspecialchars($art['slug']); ?>/</code>
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label class="form-label">Title</label>
                            <input type="text" name="kb_title[]" value="<?php echo htmlspecialchars($art['title'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">URL Slug</label>
                            <input type="text" name="kb_slug[]" value="<?php echo htmlspecialchars($art['slug'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Category</label>
                            <input type="text" name="kb_cat[]" value="<?php echo htmlspecialchars($art['category'] ?? 'Guides'); ?>">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Read Time</label>
                            <input type="text" name="kb_time[]" value="<?php echo htmlspecialchars($art['readTime'] ?? '5 min read'); ?>">
                        </div>
                        <div class="form-group" style="grid-column:1 / -1;">
                            <label class="form-label">Summary</label>
                            <textarea name="kb_summary[]" rows="2"><?php echo htmlspecialchars($art['summary'] ?? ''); ?></textarea>
                        </div>
                        <div class="form-group" style="grid-column:1 / -1;margin-bottom:0;">
                            <label class="form-label">Key Takeaways (One per line)</label>
                            <textarea name="kb_takeaways[]" rows="3"><?php echo htmlspecialchars(implode("\n", $art['keyTakeaways'] ?? [])); ?></textarea>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Integrated SEO, AEO & GEO Suite -->
    <?php
    $seo_url_slug = '/knowledge-base';
    $seo_data = function_exists('get_seo_for_url') ? get_seo_for_url($db, $seo_url_slug) : [];
    if (file_exists(__DIR__ . '/components/seo_panel.php')) {
        include __DIR__ . '/components/seo_panel.php';
    }
    ?>

    <div style="margin-top:20px;margin-bottom:40px;">
        <button type="submit" class="btn btn-primary" style="background:#0E173C;color:#fff;padding:14px 28px;border-radius:10px;font-weight:700;border:none;cursor:pointer;">
            Save Knowledge Base
        </button>
    </div>
</form>

<script>
function addKbArticleRow() {
    const c = document.getElementById('kb_articles_container');
    const n = c.children.length + 1;
    const d = document.createElement('div');
    d.style.cssText = 'padding:18px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
    d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:14px;right:14px;">&times; Remove</button>
        <div style="font-weight:700;font-size:13px;color:var(--primary);margin-bottom:12px;">Article #${n}</div>
        <div class="form-grid">
            <div class="form-group"><label class="form-label">Title</label><input type="text" name="kb_title[]" required></div>
            <div class="form-group"><label class="form-label">URL Slug</label><input type="text" name="kb_slug[]" required></div>
            <div class="form-group"><label class="form-label">Category</label><input type="text" name="kb_cat[]" value="Guides"></div>
            <div class="form-group"><label class="form-label">Read Time</label><input type="text" name="kb_time[]" value="5 min read"></div>
            <div class="form-group" style="grid-column:1 / -1;"><label class="form-label">Summary</label><textarea name="kb_summary[]" rows="2"></textarea></div>
            <div class="form-group" style="grid-column:1 / -1;margin-bottom:0;"><label class="form-label">Key Takeaways (One per line)</label><textarea name="kb_takeaways[]" rows="3"></textarea></div>
        </div>`;
    c.appendChild(d);
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
