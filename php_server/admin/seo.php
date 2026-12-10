<?php
$page_title = "SEO Suite & Meta Manager";
require_once __DIR__ . '/header.php';
require_permission('seo');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM pages WHERE id = ?");
    $stmt->execute([$del_id]);
    set_flash_message('success', 'SEO entry removed.');
    header("Location: seo.php");
    exit;
}

// Handle Add / Edit
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $url_slug = trim($_POST['url_slug'] ?? '');
    if ($url_slug !== '/' && strpos($url_slug, '/') !== 0) $url_slug = '/' . $url_slug;
    
    $target_html_file = trim($_POST['target_html_file'] ?? '');
    if ($target_html_file !== '/' && strpos($target_html_file, '/') !== 0 && $target_html_file !== '') {
        $target_html_file = '/' . $target_html_file;
    }

    $focus_keyword = trim($_POST['focus_keyword'] ?? '');
    $meta_title = trim($_POST['meta_title'] ?? '');
    $meta_description = trim($_POST['meta_description'] ?? '');
    $keywords = trim($_POST['keywords'] ?? '');
    $canonical_url = trim($_POST['canonical_url'] ?? '');
    $og_title = trim($_POST['og_title'] ?? '');
    $og_description = trim($_POST['og_description'] ?? '');
    $og_image = trim($_POST['og_image'] ?? '');
    $robots_meta = $_POST['robots_meta'] ?? 'index, follow';
    $schema_type = $_POST['schema_type'] ?? 'WebPage';
    $schema_json = trim($_POST['schema_json'] ?? '');
    $custom_head_tags = trim($_POST['custom_head_tags'] ?? '');
    $priority = $_POST['priority'] ?? '0.8';
    $changefreq = $_POST['changefreq'] ?? 'weekly';
    $is_redirect = isset($_POST['is_redirect']) ? 1 : 0;
    $redirect_url = trim($_POST['redirect_url'] ?? '');

    if (!empty($_POST['id'])) {
        $stmt = $db->prepare("UPDATE pages SET url_slug=?, target_html_file=?, focus_keyword=?, meta_title=?, meta_description=?, keywords=?, canonical_url=?, og_title=?, og_description=?, og_image=?, robots_meta=?, schema_type=?, schema_json=?, custom_head_tags=?, priority=?, changefreq=?, is_redirect=?, redirect_url=? WHERE id=?");
        $stmt->execute([$url_slug, $target_html_file, $focus_keyword, $meta_title, $meta_description, $keywords, $canonical_url, $og_title, $og_description, $og_image, $robots_meta, $schema_type, $schema_json, $custom_head_tags, $priority, $changefreq, $is_redirect, $redirect_url, $_POST['id']]);
        $msg = "SEO settings for " . htmlspecialchars($url_slug) . " successfully updated.";
    } else {
        try {
            $stmt = $db->prepare("INSERT INTO pages (url_slug, target_html_file, focus_keyword, meta_title, meta_description, keywords, canonical_url, og_title, og_description, og_image, robots_meta, schema_type, schema_json, custom_head_tags, priority, changefreq, is_redirect, redirect_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$url_slug, $target_html_file, $focus_keyword, $meta_title, $meta_description, $keywords, $canonical_url, $og_title, $og_description, $og_image, $robots_meta, $schema_type, $schema_json, $custom_head_tags, $priority, $changefreq, $is_redirect, $redirect_url]);
            $msg = "New SEO entry created for " . htmlspecialchars($url_slug) . ".";
        } catch(PDOException $e) {
            $error = "Error: URL Slug already exists in SEO database!";
        }
    }

    if (!isset($error)) {
        set_flash_message('success', $msg);
        header("Location: seo.php");
        exit;
    } else {
        set_flash_message('danger', $error);
    }
}

$edit_page = null;
if (isset($_GET['edit'])) {
    $stmt = $db->prepare("SELECT * FROM pages WHERE id = ?");
    $stmt->execute([(int)$_GET['edit']]);
    $edit_page = $stmt->fetch();
}

$search = trim($_GET['q'] ?? '');
if (!empty($search)) {
    $stmt = $db->prepare("SELECT * FROM pages WHERE url_slug LIKE ? OR meta_title LIKE ? OR focus_keyword LIKE ? ORDER BY url_slug ASC");
    $stmt->execute(["%$search%", "%$search%", "%$search%"]);
    $seo_pages = $stmt->fetchAll();
} else {
    $seo_pages = $db->query("SELECT * FROM pages ORDER BY url_slug ASC")->fetchAll();
}
?>

<!-- Quick SEO Navigation Bar -->
<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:24px; background:#ffffff; border:1px solid var(--border-color); padding:16px 20px; border-radius:12px; flex-wrap:wrap; gap:12px;">
    <div>
        <h2 style="font-size:18px; font-weight:800; color:var(--secondary); margin:0 0 4px 0;">
            WordPress-Style SEO Suite & Meta Console
        </h2>
        <p style="color:var(--text-muted); font-size:13px; margin:0;">
            Control on-page Google snippets, focus keywords, Open Graph cards, structured schema, and 301 redirects.
        </p>
    </div>
    <div style="display:flex; gap:10px;">
        <a href="sitemap.php" class="btn btn-outline" style="display:inline-flex; align-items:center; gap:6px; font-size:13px;">
            <span>🗺️</span> XML Sitemap
        </a>
        <a href="robots.php" class="btn btn-outline" style="display:inline-flex; align-items:center; gap:6px; font-size:13px;">
            <span>🤖</span> Robots.txt Editor
        </a>
    </div>
</div>

<div class="form-grid-2" style="display:grid; grid-template-columns: 1fr 1.35fr; gap:24px; align-items:start;">
    <!-- Managed URLs Table -->
    <div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px;">
            <h3 style="font-size: 16px; font-weight: 700; color: var(--secondary); margin:0;">
                All Indexable Pages (<?php echo count($seo_pages); ?>)
            </h3>
            <a href="seo.php" class="btn btn-sm btn-primary" style="font-size:12px;">+ Add New URL</a>
        </div>

        <form method="GET" action="seo.php" style="margin-bottom: 14px;">
            <input type="text" name="q" value="<?php echo htmlspecialchars($search); ?>" placeholder="Search URL slug, title, or keyword..." class="form-control" style="font-size:13px; padding:10px 14px;">
        </form>

        <div class="card" style="padding: 0; overflow: hidden; max-height: 750px; overflow-y: auto;">
            <table class="table" style="width:100%; border-collapse:collapse;">
                <thead>
                    <tr style="background:#f8fafc; border-bottom:1px solid var(--border-color);">
                        <th style="padding:12px 16px; font-size:11px; text-transform:uppercase; color:#64748b; font-weight:700;">Page / Target</th>
                        <th style="padding:12px 16px; font-size:11px; text-transform:uppercase; color:#64748b; font-weight:700;">SEO Status</th>
                        <th style="padding:12px 16px; font-size:11px; text-transform:uppercase; color:#64748b; font-weight:700; text-align: right;">Action</th>
                    </tr>
                </thead>
                <tbody>
                    <?php if (empty($seo_pages)): ?>
                        <tr><td colspan="3" style="padding:24px; text-align:center; color:#94a3b8;">No matching SEO pages found.</td></tr>
                    <?php else: ?>
                        <?php foreach ($seo_pages as $sp): ?>
                            <?php $is_active_edit = ($edit_page && $edit_page['id'] == $sp['id']); ?>
                            <tr style="border-bottom:1px solid #f1f5f9; background:<?php echo $is_active_edit ? '#eff6ff' : '#ffffff'; ?>;">
                                <td style="padding:12px 16px;">
                                    <div style="font-weight: 700; font-size:13.5px; color:var(--secondary);">
                                        <?php echo htmlspecialchars($sp['url_slug']); ?>
                                        <?php if ($sp['is_redirect'] == 1): ?>
                                            <span style="font-size:10px; background:#fef3c7; color:#92400e; padding:2px 6px; border-radius:4px; font-weight:700; margin-left:4px;">301</span>
                                        <?php endif; ?>
                                    </div>
                                    <div style="font-size: 11.5px; color: #64748b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:240px;">
                                        <?php echo htmlspecialchars($sp['meta_title'] ?: 'No title set'); ?>
                                    </div>
                                </td>
                                <td style="padding:12px 16px;">
                                    <?php 
                                    $has_title = !empty($sp['meta_title']);
                                    $has_desc = !empty($sp['meta_description']);
                                    $has_kw = !empty($sp['focus_keyword']);
                                    $is_indexed = (strpos($sp['robots_meta'] ?? '', 'noindex') === false);
                                    ?>
                                    <div style="display:flex; gap:4px;">
                                        <span title="<?php echo $has_title ? 'Title Set' : 'Missing Title'; ?>" style="font-size:10px; padding:2px 5px; border-radius:4px; font-weight:700; background:<?php echo $has_title ? '#dcfce7; color:#15803d;' : '#fee2e2; color:#b91c1c;'; ?>">T</span>
                                        <span title="<?php echo $has_desc ? 'Description Set' : 'Missing Description'; ?>" style="font-size:10px; padding:2px 5px; border-radius:4px; font-weight:700; background:<?php echo $has_desc ? '#dcfce7; color:#15803d;' : '#fee2e2; color:#b91c1c;'; ?>">D</span>
                                        <span title="<?php echo $has_kw ? 'Focus Keyword Set: ' . htmlspecialchars($sp['focus_keyword']) : 'No Focus Keyword'; ?>" style="font-size:10px; padding:2px 5px; border-radius:4px; font-weight:700; background:<?php echo $has_kw ? '#e0f2fe; color:#0369a1;' : '#f1f5f9; color:#94a3b8;'; ?>">KW</span>
                                        <span title="<?php echo $is_indexed ? 'Indexable' : 'Noindex'; ?>" style="font-size:10px; padding:2px 5px; border-radius:4px; font-weight:700; background:<?php echo $is_indexed ? '#f0fdf4; color:#166534;' : '#fef2f2; color:#991b1b;'; ?>"><?php echo $is_indexed ? 'IDX' : 'NOIDX'; ?></span>
                                    </div>
                                </td>
                                <td style="padding:12px 16px; text-align: right; white-space: nowrap;">
                                    <?php
                                    $content_edit_link = '';
                                    $uslug = $sp['url_slug'];
                                    $clean_slug = trim($uslug, '/');
                                    $parts = $clean_slug === '' ? [] : explode('/', $clean_slug);
                                    if ($uslug === '/') {
                                        $content_edit_link = 'pages.php?page=home';
                                    } elseif ($uslug === '/location/jaipur') {
                                        $content_edit_link = 'pages.php?page=location-jaipur';
                                    } elseif (in_array($clean_slug, ['services', 'about', 'contact', 'assessment', 'eligibility'], true)) {
                                        $content_edit_link = 'pages.php?page=' . $clean_slug;
                                    } elseif ($clean_slug === 'faq') {
                                        $content_edit_link = 'faqs.php';
                                    } elseif ($clean_slug === 'blog') {
                                        $content_edit_link = 'blog.php';
                                    } elseif ($clean_slug === 'knowledge-base') {
                                        $content_edit_link = 'knowledge-base.php';
                                    } elseif (strpos($uslug, '/legal/') === 0) {
                                        $content_edit_link = 'legal.php';
                                    } elseif (strpos($uslug, '/blog/') === 0 && isset($parts[1])) {
                                        $b_row = $db->query("SELECT id FROM blog_posts WHERE slug = " . $db->quote($parts[1]))->fetch();
                                        if ($b_row) $content_edit_link = 'blog-edit.php?id=' . $b_row['id'];
                                    } elseif (count($parts) === 2) {
                                        $srv_row = $db->query("SELECT id FROM services WHERE slug = " . $db->quote($parts[1]))->fetch();
                                        if ($srv_row) {
                                            $content_edit_link = 'service-edit.php?id=' . $srv_row['id'];
                                        } elseif ($parts[0] === 'knowledge-base') {
                                            $content_edit_link = 'knowledge-base.php';
                                        }
                                    } elseif (count($parts) === 1) {
                                        $cat_lookup = $parts[0] === 'funding' ? 'schemes' : $parts[0];
                                        $cat_row = $db->query("SELECT id FROM service_categories WHERE slug = " . $db->quote($cat_lookup))->fetch();
                                        if ($cat_row) {
                                            $content_edit_link = 'categories.php?edit=' . $cat_row['id'];
                                        } else {
                                            $cp_row = $db->query("SELECT page_slug FROM pages_content WHERE page_slug = " . $db->quote($clean_slug))->fetch();
                                            if ($cp_row) $content_edit_link = 'pages.php?page=' . urlencode($cp_row['page_slug']);
                                        }
                                    }
                                    ?>
                                    <?php if ($content_edit_link): ?>
                                        <a href="<?php echo $content_edit_link; ?>" class="btn btn-sm btn-primary" style="padding:3px 8px; font-size:11px; margin-right:4px; text-decoration:none;" title="Edit content & SEO together">📝 Content+SEO</a>
                                    <?php endif; ?>
                                    <a href="seo.php?edit=<?php echo $sp['id']; ?>" class="btn btn-outline" style="padding:3px 8px; font-size:11px;">Quick Edit</a>
                                    <a href="seo.php?delete=<?php echo $sp['id']; ?>" class="btn btn-outline" style="padding:3px 8px; font-size:11px; color:#dc2626;" onclick="return confirm('Delete SEO settings for this URL?');">&times;</a>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    <?php endif; ?>
                </tbody>
            </table>
        </div>
    </div>

    <!-- Live SEO Optimizer & Edit Form (Yoast Style) -->
    <div class="card" style="padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; border-bottom:1px solid var(--border-color); padding-bottom:12px;">
            <div>
                <h3 style="font-size:17px; font-weight:800; color:var(--secondary); margin:0 0 2px 0;">
                    <?php echo $edit_page ? 'Optimizing: ' . htmlspecialchars($edit_page['url_slug']) : 'New Page SEO Entry'; ?>
                </h3>
                <div style="font-size:12px; color:var(--text-muted);">Real-time SERP preview & Rank Math style optimization analyzer</div>
            </div>
            <?php if ($edit_page): ?>
                <a href="seo.php" class="btn btn-outline" style="font-size:12px; padding:4px 10px;">+ New Entry</a>
            <?php endif; ?>
        </div>

        <!-- Google SERP Snippet Preview Box -->
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:16px; margin-bottom:24px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <div style="font-size:11px; font-weight:800; text-transform:uppercase; letter-spacing:0.05em; color:#64748b;">
                    Google Search Result Snippet Preview
                </div>
                <div style="font-size:11px; color:#0284c7; font-weight:600;">
                    <span id="preview-mode">Desktop View</span>
                </div>
            </div>

            <div style="background:#ffffff; border:1px solid #dadce0; border-radius:8px; padding:14px; font-family:arial,sans-serif;">
                <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                    <div style="width:20px; height:20px; border-radius:50%; background:#0284c7; color:#fff; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:bold;">V</div>
                    <div>
                        <div style="font-size:12px; color:#202124; line-height:1.2;">VenturesNodes</div>
                        <div id="serp-url" style="font-size:11px; color:#4d5156; line-height:1.2;">https://venturesnodes.com<?php echo htmlspecialchars($edit_page['url_slug'] ?? '/'); ?></div>
                    </div>
                </div>
                <div id="serp-title" style="font-size:18px; color:#1a0dab; line-height:1.3; font-weight:400; cursor:pointer; text-decoration:none; margin-bottom:4px;">
                    <?php echo htmlspecialchars($edit_page['meta_title'] ?? 'VenturesNodes | Expert Startup Consultation'); ?>
                </div>
                <div id="serp-desc" style="font-size:13px; color:#4d5156; line-height:1.45;">
                    <?php echo htmlspecialchars($edit_page['meta_description'] ?? 'VenturesNodes is India’s premier startup and MSME consultancy, guiding founders from incubation to government funding.'); ?>
                </div>
            </div>
        </div>

        <form method="POST" action="seo.php" id="seo-form">
            <?php if ($edit_page): ?>
                <input type="hidden" name="id" value="<?php echo $edit_page['id']; ?>">
            <?php endif; ?>

            <!-- URL Slug & Target File -->
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                    <label class="form-label">URL Slug *</label>
                    <input type="text" name="url_slug" id="input_url_slug" class="form-control" value="<?php echo htmlspecialchars($edit_page['url_slug'] ?? ''); ?>" required placeholder="/services/seed-fund">
                </div>
                <div>
                    <label class="form-label">Focus Target Keyword</label>
                    <input type="text" name="focus_keyword" id="input_focus_kw" class="form-control" value="<?php echo htmlspecialchars($edit_page['focus_keyword'] ?? ''); ?>" placeholder="e.g. startup seed fund">
                </div>
            </div>

            <!-- 301 Redirect Checkbox -->
            <div style="padding:14px; background:#fffbeb; border:1px solid #fde68a; border-radius:10px; margin-bottom:18px;">
                <label style="display:flex; align-items:center; gap:8px; font-weight:700; cursor:pointer; color:#92400e; font-size:13.5px; margin:0;">
                    <input type="checkbox" name="is_redirect" id="is_redirect_check" value="1" <?php echo (!empty($edit_page['is_redirect'])) ? 'checked' : ''; ?> onchange="document.getElementById('redirect_box').style.display = this.checked ? 'block' : 'none';" style="accent-color:#d97706; transform:scale(1.2);">
                    Enable 301 Permanent Redirect for this URL
                </label>
                <div id="redirect_box" style="display: <?php echo (!empty($edit_page['is_redirect'])) ? 'block' : 'none'; ?>; margin-top:10px;">
                    <label class="form-label" style="color:#92400e;">Destination Redirect URL</label>
                    <input type="text" name="redirect_url" class="form-control" value="<?php echo htmlspecialchars($edit_page['redirect_url'] ?? ''); ?>" placeholder="https://venturesnodes.com/new-service or /services">
                </div>
            </div>

            <!-- Meta Title with Counter -->
            <div style="margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <label class="form-label" style="margin:0;">SEO Meta Title *</label>
                    <span id="title-counter" style="font-size:12px; font-weight:700; color:#16a34a;">0 / 60 chars</span>
                </div>
                <input type="text" name="meta_title" id="input_meta_title" class="form-control" value="<?php echo htmlspecialchars($edit_page['meta_title'] ?? ''); ?>" required placeholder="Keyword-Rich Page Title | Brand Name">
                <div style="height:4px; background:#e2e8f0; border-radius:2px; margin-top:4px; overflow:hidden;">
                    <div id="title-bar" style="height:100%; width:0%; background:#16a34a; transition:all 0.2s;"></div>
                </div>
            </div>

            <!-- Meta Description with Counter -->
            <div style="margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                    <label class="form-label" style="margin:0;">SEO Meta Description *</label>
                    <span id="desc-counter" style="font-size:12px; font-weight:700; color:#16a34a;">0 / 160 chars</span>
                </div>
                <textarea name="meta_description" id="input_meta_desc" rows="3" class="form-control" placeholder="Compelling 140-160 character snippet summarizing this page for search engine users..."><?php echo htmlspecialchars($edit_page['meta_description'] ?? ''); ?></textarea>
                <div style="height:4px; background:#e2e8f0; border-radius:2px; margin-top:4px; overflow:hidden;">
                    <div id="desc-bar" style="height:100%; width:0%; background:#16a34a; transition:all 0.2s;"></div>
                </div>
            </div>

            <!-- SEO Checklist (Rank Math style) -->
            <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:14px; margin-bottom:20px;">
                <div style="font-weight:700; font-size:13px; color:#166534; margin-bottom:8px;">Live On-Page SEO Checklist</div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; font-size:12px;">
                    <div id="chk-title" style="display:flex; align-items:center; gap:6px; color:#64748b;">⚪ Title optimal length (40-60 chars)</div>
                    <div id="chk-desc" style="display:flex; align-items:center; gap:6px; color:#64748b;">⚪ Description optimal length (120-160 chars)</div>
                    <div id="chk-kw-title" style="display:flex; align-items:center; gap:6px; color:#64748b;">⚪ Focus keyword in title</div>
                    <div id="chk-kw-desc" style="display:flex; align-items:center; gap:6px; color:#64748b;">⚪ Focus keyword in description</div>
                </div>
            </div>

            <!-- Technical Settings (Canonical, Robots, Sitemap Priority) -->
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                    <label class="form-label">Canonical URL</label>
                    <input type="text" name="canonical_url" class="form-control" value="<?php echo htmlspecialchars($edit_page['canonical_url'] ?? ''); ?>" placeholder="https://venturesnodes.com/...">
                </div>
                <div>
                    <label class="form-label">Robots Meta Directives</label>
                    <select name="robots_meta" class="form-control">
                        <option value="index, follow" <?php echo ($edit_page['robots_meta'] ?? '') === 'index, follow' ? 'selected' : ''; ?>>index, follow (Standard - Recommended)</option>
                        <option value="noindex, follow" <?php echo ($edit_page['robots_meta'] ?? '') === 'noindex, follow' ? 'selected' : ''; ?>>noindex, follow</option>
                        <option value="noindex, nofollow" <?php echo ($edit_page['robots_meta'] ?? '') === 'noindex, nofollow' ? 'selected' : ''; ?>>noindex, nofollow (Hidden from Search)</option>
                    </select>
                </div>
            </div>

            <!-- Open Graph / Social Sharing -->
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:16px; margin-bottom:16px;">
                <div style="font-weight:700; font-size:13.5px; color:var(--secondary); margin-bottom:12px;">
                    Social Sharing Cards (Open Graph / Twitter / LinkedIn)
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:12px;">
                    <div>
                        <label class="form-label">OG Title</label>
                        <input type="text" name="og_title" class="form-control" value="<?php echo htmlspecialchars($edit_page['og_title'] ?? ''); ?>" placeholder="Leave blank to use Meta Title">
                    </div>
                    <div>
                        <label class="form-label">OG / Social Image URL</label>
                        <input type="text" name="og_image" class="form-control" value="<?php echo htmlspecialchars($edit_page['og_image'] ?? ''); ?>" placeholder="https://venturesnodes.com/images/og-share.jpg">
                    </div>
                </div>
                <div>
                    <label class="form-label">OG Description</label>
                    <textarea name="og_description" rows="2" class="form-control" placeholder="Leave blank to use Meta Description"><?php echo htmlspecialchars($edit_page['og_description'] ?? ''); ?></textarea>
                </div>
            </div>

            <!-- Structured Data Schema & Sitemap -->
            <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:16px; margin-bottom:16px;">
                <div>
                    <label class="form-label">Schema.org Type</label>
                    <select name="schema_type" class="form-control">
                        <option value="WebPage" <?php echo ($edit_page['schema_type'] ?? '') === 'WebPage' ? 'selected' : ''; ?>>WebPage</option>
                        <option value="Service" <?php echo ($edit_page['schema_type'] ?? '') === 'Service' ? 'selected' : ''; ?>>Service</option>
                        <option value="Organization" <?php echo ($edit_page['schema_type'] ?? '') === 'Organization' ? 'selected' : ''; ?>>Organization</option>
                        <option value="LocalBusiness" <?php echo ($edit_page['schema_type'] ?? '') === 'LocalBusiness' ? 'selected' : ''; ?>>LocalBusiness</option>
                        <option value="Article" <?php echo ($edit_page['schema_type'] ?? '') === 'Article' ? 'selected' : ''; ?>>Article / BlogPosting</option>
                        <option value="FAQPage" <?php echo ($edit_page['schema_type'] ?? '') === 'FAQPage' ? 'selected' : ''; ?>>FAQPage</option>
                    </select>
                </div>
                <div>
                    <label class="form-label">Sitemap Priority</label>
                    <select name="priority" class="form-control">
                        <option value="1.0" <?php echo ($edit_page['priority'] ?? '') === '1.0' ? 'selected' : ''; ?>>1.0 (Highest - Homepage)</option>
                        <option value="0.9" <?php echo ($edit_page['priority'] ?? '') === '0.9' ? 'selected' : ''; ?>>0.9 (Core Services)</option>
                        <option value="0.8" <?php echo ($edit_page['priority'] ?? '0.8') === '0.8' ? 'selected' : ''; ?>>0.8 (Standard Pages)</option>
                        <option value="0.6" <?php echo ($edit_page['priority'] ?? '') === '0.6' ? 'selected' : ''; ?>>0.6 (Articles/Legal)</option>
                    </select>
                </div>
                <div>
                    <label class="form-label">Change Frequency</label>
                    <select name="changefreq" class="form-control">
                        <option value="daily" <?php echo ($edit_page['changefreq'] ?? '') === 'daily' ? 'selected' : ''; ?>>daily</option>
                        <option value="weekly" <?php echo ($edit_page['changefreq'] ?? 'weekly') === 'weekly' ? 'selected' : ''; ?>>weekly</option>
                        <option value="monthly" <?php echo ($edit_page['changefreq'] ?? '') === 'monthly' ? 'selected' : ''; ?>>monthly</option>
                    </select>
                </div>
            </div>

            <!-- Custom Head Tags / Custom Schema JSON-LD -->
            <div style="margin-bottom:20px;">
                <label class="form-label">Custom Schema JSON-LD or &lt;head&gt; Injections</label>
                <textarea name="custom_head_tags" rows="3" class="form-control" placeholder='<script type="application/ld+json">{"@context":"https://schema.org", ...}</script>'><?php echo htmlspecialchars($edit_page['custom_head_tags'] ?? ''); ?></textarea>
            </div>

            <button type="submit" class="btn btn-primary" style="width:100%; padding:14px; font-size:15px; font-weight:700;">
                <?php echo $edit_page ? '💾 Save & Update SEO Configuration' : '🚀 Publish SEO Entry'; ?>
            </button>
        </form>
    </div>
</div>

<script>
document.addEventListener('DOMContentLoaded', function() {
    const slugInput = document.getElementById('input_url_slug');
    const titleInput = document.getElementById('input_meta_title');
    const descInput = document.getElementById('input_meta_desc');
    const kwInput = document.getElementById('input_focus_kw');

    const serpUrl = document.getElementById('serp-url');
    const serpTitle = document.getElementById('serp-title');
    const serpDesc = document.getElementById('serp-desc');

    const titleCounter = document.getElementById('title-counter');
    const titleBar = document.getElementById('title-bar');
    const descCounter = document.getElementById('desc-counter');
    const descBar = document.getElementById('desc-bar');

    const chkTitle = document.getElementById('chk-title');
    const chkDesc = document.getElementById('chk-desc');
    const chkKwTitle = document.getElementById('chk-kw-title');
    const chkKwDesc = document.getElementById('chk-kw-desc');

    function updateSerp() {
        const slug = slugInput.value.trim() || '/';
        const title = titleInput.value.trim() || 'VenturesNodes | Startup Consultancy';
        const desc = descInput.value.trim() || 'Add a meta description to see how your page appears in Google search results.';
        const kw = kwInput.value.trim().toLowerCase();

        serpUrl.innerText = 'https://venturesnodes.com' + (slug.startsWith('/') ? slug : '/' + slug);
        serpTitle.innerText = title;
        serpDesc.innerText = desc;

        // Title Counter & Bar
        const tLen = titleInput.value.length;
        titleCounter.innerText = tLen + ' / 60 chars';
        const tPercent = Math.min(100, (tLen / 60) * 100);
        titleBar.style.width = tPercent + '%';
        if (tLen >= 40 && tLen <= 60) {
            titleBar.style.background = '#16a34a';
            titleCounter.style.color = '#16a34a';
            chkTitle.innerHTML = '🟢 Title optimal length (' + tLen + ' chars)';
            chkTitle.style.color = '#166534';
        } else {
            titleBar.style.background = tLen > 60 ? '#dc2626' : '#d97706';
            titleCounter.style.color = tLen > 60 ? '#dc2626' : '#d97706';
            chkTitle.innerHTML = '🔴 Title needs optimization (' + tLen + ' chars, ideal 40-60)';
            chkTitle.style.color = '#991b1b';
        }

        // Desc Counter & Bar
        const dLen = descInput.value.length;
        descCounter.innerText = dLen + ' / 160 chars';
        const dPercent = Math.min(100, (dLen / 160) * 100);
        descBar.style.width = dPercent + '%';
        if (dLen >= 120 && dLen <= 160) {
            descBar.style.background = '#16a34a';
            descCounter.style.color = '#16a34a';
            chkDesc.innerHTML = '🟢 Description optimal length (' + dLen + ' chars)';
            chkDesc.style.color = '#166534';
        } else {
            descBar.style.background = dLen > 160 ? '#dc2626' : '#d97706';
            descCounter.style.color = dLen > 160 ? '#dc2626' : '#d97706';
            chkDesc.innerHTML = '🔴 Description needs optimization (' + dLen + ' chars, ideal 120-160)';
            chkDesc.style.color = '#991b1b';
        }

        // Focus Keyword Check
        if (kw.length > 0) {
            if (title.toLowerCase().includes(kw)) {
                chkKwTitle.innerHTML = '🟢 Focus keyword found in title';
                chkKwTitle.style.color = '#166534';
            } else {
                chkKwTitle.innerHTML = '🔴 Focus keyword missing from title';
                chkKwTitle.style.color = '#991b1b';
            }

            if (desc.toLowerCase().includes(kw)) {
                chkKwDesc.innerHTML = '🟢 Focus keyword found in description';
                chkKwDesc.style.color = '#166534';
            } else {
                chkKwDesc.innerHTML = '🔴 Focus keyword missing from description';
                chkKwDesc.style.color = '#991b1b';
            }
        } else {
            chkKwTitle.innerHTML = '⚪ Enter focus keyword to test title';
            chkKwTitle.style.color = '#64748b';
            chkKwDesc.innerHTML = '⚪ Enter focus keyword to test description';
            chkKwDesc.style.color = '#64748b';
        }
    }

    slugInput.addEventListener('input', updateSerp);
    titleInput.addEventListener('input', updateSerp);
    descInput.addEventListener('input', updateSerp);
    kwInput.addEventListener('input', updateSerp);

    updateSerp();
});
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
