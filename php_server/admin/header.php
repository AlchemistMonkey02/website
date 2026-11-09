<?php
require_once __DIR__ . '/auth_check.php';
require_admin_login();
require_once dirname(__DIR__) . '/db.php';
$db = get_db_connection();

$current_page = basename($_SERVER['PHP_SELF']);
$flash = get_flash_message();

// Get counts for sidebar badges
$leads_count = $db->query("SELECT COUNT(*) FROM leads WHERE status = 'New'")->fetchColumn();
$services_count = $db->query("SELECT COUNT(*) FROM services WHERE is_active = 1")->fetchColumn();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($page_title) ? htmlspecialchars($page_title) . ' - ' : ''; ?>VenturesNodes CMS</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary: #2563EB;
            --primary-hover: #1D4ED8;
            --secondary: #0A192F;
            --bg-body: #f8fafc;
            --bg-card: #ffffff;
            --border-color: #e2e8f0;
            --text-main: #0f172a;
            --text-muted: #64748b;
            --sidebar-bg: #0A192F;
            --sidebar-active: #2563EB;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; }
        body { background-color: var(--bg-body); color: var(--text-main); min-height: 100vh; display: flex; }
        
        /* Sidebar */
        .sidebar {
            width: 270px;
            background: var(--sidebar-bg);
            color: #94a3b8;
            flex-shrink: 0;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            position: sticky;
            top: 0;
            border-right: 1px solid rgba(255, 255, 255, 0.07);
            z-index: 50;
        }
        .sidebar-brand {
            padding: 24px 20px;
            display: flex;
            align-items: center;
            gap: 12px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .sidebar-brand-text {
            color: #ffffff;
            font-size: 18px;
            font-weight: 800;
            letter-spacing: -0.02em;
        }
        .sidebar-brand-text span { color: var(--primary); }
        .sidebar-brand-badge {
            font-size: 10px;
            text-transform: uppercase;
            background: rgba(5, 165, 199, 0.2);
            color: #38bdf8;
            padding: 2px 7px;
            border-radius: 6px;
            font-weight: 700;
            margin-left: auto;
        }
        .sidebar-nav {
            padding: 20px 12px;
            flex: 1;
            overflow-y: auto;
        }
        .nav-section-title {
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: #475569;
            padding: 10px 12px 6px;
        }
        .nav-link {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px 14px;
            color: #94a3b8;
            text-decoration: none;
            border-radius: 10px;
            font-size: 13.5px;
            font-weight: 600;
            transition: all 0.15s ease;
            margin-bottom: 4px;
        }
        .nav-link:hover {
            color: #ffffff;
            background: rgba(255, 255, 255, 0.06);
        }
        .nav-link.active {
            color: #ffffff;
            background: linear-gradient(135deg, rgba(5, 165, 199, 0.25) 0%, rgba(2, 132, 199, 0.15) 100%);
            border: 1px solid rgba(5, 165, 199, 0.35);
            font-weight: 700;
        }
        .nav-badge {
            margin-left: auto;
            background: #ef4444;
            color: white;
            font-size: 11px;
            font-weight: 700;
            padding: 1px 7px;
            border-radius: 100px;
        }
        .nav-badge.blue { background: #0284c7; }
        .sidebar-footer {
            padding: 16px 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            display: flex;
            align-items: center;
            justify-content: space-between;
            font-size: 13px;
        }
        .sidebar-footer a { color: #f87171; text-decoration: none; font-weight: 600; }
        .sidebar-footer a:hover { text-decoration: underline; }

        /* Main Content */
        .main-wrapper {
            flex: 1;
            display: flex;
            flex-direction: column;
            min-width: 0;
        }
        .topbar {
            height: 68px;
            background: #ffffff;
            border-bottom: 1px solid var(--border-color);
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 0 32px;
            position: sticky;
            top: 0;
            z-index: 40;
        }
        .topbar-title {
            font-size: 20px;
            font-weight: 700;
            color: var(--secondary);
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .topbar-actions {
            display: flex;
            align-items: center;
            gap: 14px;
        }
        .btn-view-site {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 16px;
            background: #f1f5f9;
            color: #334155;
            text-decoration: none;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 600;
            border: 1px solid #e2e8f0;
            transition: all 0.2s ease;
        }
        .btn-view-site:hover {
            background: #e2e8f0;
            color: #0f172a;
        }
        .btn-sync {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 16px;
            background: linear-gradient(135deg, #05A5C7 0%, #0284c7 100%);
            color: #ffffff;
            text-decoration: none;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 700;
            border: none;
            cursor: pointer;
            box-shadow: 0 4px 10px rgba(5, 165, 199, 0.25);
            transition: all 0.2s ease;
        }
        .btn-sync:hover { opacity: 0.95; transform: translateY(-1px); }

        .content-area {
            padding: 32px;
            flex: 1;
            max-width: 1400px;
            width: 100%;
            margin: 0 auto;
        }

        /* Generic Admin UI Components */
        .card {
            background: #ffffff;
            border: 1px solid var(--border-color);
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.05);
            margin-bottom: 24px;
        }
        .card-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 20px;
            padding-bottom: 14px;
            border-bottom: 1px solid var(--border-color);
        }
        .card-title {
            font-size: 17px;
            font-weight: 700;
            color: var(--secondary);
        }
        .card-subtitle {
            font-size: 13px;
            color: var(--text-muted);
            margin-top: 2px;
        }

        /* Flash Message */
        .alert {
            padding: 14px 20px;
            border-radius: 12px;
            font-size: 14px;
            font-weight: 500;
            margin-bottom: 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .alert-success { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
        .alert-danger { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }
        .alert-info { background: #e0f2fe; color: #075985; border: 1px solid #bae6fd; }

        /* Forms */
        .form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
        .form-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .form-group { margin-bottom: 18px; }
        label.form-label {
            display: block;
            margin-bottom: 6px;
            font-size: 13px;
            font-weight: 600;
            color: #334155;
        }
        .form-hint { font-size: 12px; color: #64748b; margin-top: 4px; }
        input[type="text"], input[type="email"], input[type="number"], input[type="url"], select, textarea {
            width: 100%;
            padding: 10px 14px;
            border: 1px solid var(--border-color);
            border-radius: 10px;
            font-size: 14px;
            color: #0f172a;
            background: #ffffff;
            outline: none;
            transition: all 0.15s ease;
        }
        input:focus, select:focus, textarea:focus {
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(5, 165, 199, 0.15);
        }
        textarea { resize: vertical; min-height: 90px; }
        
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 10px 20px;
            border-radius: 10px;
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            text-decoration: none;
            transition: all 0.2s ease;
            border: none;
        }
        .btn-primary {
            background: var(--primary);
            color: #ffffff;
            box-shadow: 0 4px 12px rgba(5, 165, 199, 0.25);
        }
        .btn-primary:hover { background: var(--primary-hover); transform: translateY(-1px); }
        .btn-secondary { background: #e2e8f0; color: #1e293b; }
        .btn-secondary:hover { background: #cbd5e1; }
        .btn-danger { background: #ef4444; color: #ffffff; }
        .btn-danger:hover { background: #dc2626; }
        .btn-sm { padding: 6px 12px; font-size: 12.5px; border-radius: 8px; }

        /* Tables */
        .table-responsive { width: 100%; overflow-x: auto; }
        table.data-table {
            width: 100%;
            border-collapse: separate;
            border-spacing: 0;
            font-size: 13.5px;
        }
        table.data-table th {
            background: #f8fafc;
            padding: 12px 16px;
            text-align: left;
            font-weight: 700;
            color: #475569;
            border-bottom: 2px solid var(--border-color);
        }
        table.data-table td {
            padding: 14px 16px;
            border-bottom: 1px solid var(--border-color);
            vertical-align: middle;
        }
        table.data-table tr:hover td { background: #f8fafc; }

        .badge {
            display: inline-flex;
            align-items: center;
            padding: 3px 10px;
            border-radius: 100px;
            font-size: 11.5px;
            font-weight: 700;
        }
        .badge-green { background: #dcfce7; color: #15803d; }
        .badge-blue { background: #e0f2fe; color: #0369a1; }
        .badge-yellow { background: #fef9c3; color: #a16207; }
        .badge-gray { background: #f1f5f9; color: #475569; }

        /* Tab Navigation */
        .tabs {
            display: flex;
            gap: 8px;
            border-bottom: 1px solid var(--border-color);
            margin-bottom: 24px;
            overflow-x: auto;
            padding-bottom: 2px;
        }
        .tab-item {
            padding: 10px 18px;
            font-size: 14px;
            font-weight: 600;
            color: #64748b;
            text-decoration: none;
            border-radius: 8px 8px 0 0;
            border-bottom: 2px solid transparent;
            transition: all 0.15s ease;
            white-space: nowrap;
        }
        .tab-item:hover { color: var(--secondary); background: #f1f5f9; }
        .tab-item.active {
            color: var(--primary);
            border-bottom-color: var(--primary);
            font-weight: 700;
        }
    </style>
</head>
<body>
    <!-- Sidebar -->
    <aside class="sidebar">
        <div class="sidebar-brand">
            <div>
                <div class="sidebar-brand-text">Ventures<span>Nodes</span></div>
                <div style="font-size: 11px; color: #64748b;">Enterprise PHP CMS</div>
            </div>
            <span class="sidebar-brand-badge">PRO</span>
        </div>

        <?php
        $user_data = get_current_user_data();
        $role_presets = function_exists('get_role_presets') ? get_role_presets() : [];
        $role_info = $role_presets[$user_data['role']] ?? [
            'name' => ucfirst(str_replace('_', ' ', $user_data['role'])),
            'badge' => 'background:#334155;color:#f8fafc;'
        ];
        ?>
        <div class="sidebar-nav">
            <div class="nav-section-title">Overview</div>
            <a href="index.php" class="nav-link <?php echo $current_page === 'index.php' ? 'active' : ''; ?>">
                <span>📊</span> Dashboard
            </a>

            <?php if (has_permission(['pages', 'services', 'blogs', 'faqs', 'pricing', 'team', 'legal'])): ?>
            <div class="nav-section-title" style="margin-top: 14px;">Content Management</div>
            <?php if (has_permission('pages')): ?>
            <a href="pages.php" class="nav-link <?php echo in_array($current_page, ['pages.php', 'page-edit.php']) ? 'active' : ''; ?>">
                <span>📄</span> Page Contents
            </a>
            <?php endif; ?>

            <?php if (has_permission('services')): ?>
            <a href="services.php" class="nav-link <?php echo in_array($current_page, ['services.php', 'service-edit.php']) ? 'active' : ''; ?>">
                <span>💼</span> Services Catalog
                <span class="nav-badge blue"><?php echo $services_count; ?></span>
            </a>
            <a href="categories.php" class="nav-link <?php echo $current_page === 'categories.php' ? 'active' : ''; ?>">
                <span>🏷️</span> Service Categories
            </a>
            <?php endif; ?>

            <?php if (has_permission('blogs')): ?>
            <a href="blog.php" class="nav-link <?php echo in_array($current_page, ['blog.php', 'blog-edit.php']) ? 'active' : ''; ?>">
                <span>📝</span> Blog Articles
            </a>
            <?php endif; ?>

            <?php if (has_permission('faqs')): ?>
            <a href="faqs.php" class="nav-link <?php echo $current_page === 'faqs.php' ? 'active' : ''; ?>">
                <span>❓</span> FAQs
            </a>
            <?php endif; ?>

            <?php if (has_permission('pricing')): ?>
            <a href="pricing.php" class="nav-link <?php echo $current_page === 'pricing.php' ? 'active' : ''; ?>">
                <span>🏷️</span> Pricing Plans
            </a>
            <?php endif; ?>

            <?php if (has_permission('team')): ?>
            <a href="team.php" class="nav-link <?php echo in_array($current_page, ['team.php', 'team-edit.php']) ? 'active' : ''; ?>">
                <span>👥</span> Team Directory
            </a>
            <?php endif; ?>

            <?php if (has_permission('legal')): ?>
            <a href="legal.php" class="nav-link <?php echo $current_page === 'legal.php' ? 'active' : ''; ?>">
                <span>⚖️</span> Legal & Policies
            </a>
            <?php endif; ?>
            <?php endif; ?>

            <?php if (has_permission('seo')): ?>
            <div class="nav-section-title" style="margin-top: 14px;">SEO & Visibility</div>
            <a href="seo.php" class="nav-link <?php echo in_array($current_page, ['seo.php', 'seo-edit.php']) ? 'active' : ''; ?>">
                <span>🌐</span> SEO Suite & Meta
            </a>
            <a href="tracking.php" class="nav-link <?php echo $current_page === 'tracking.php' ? 'active' : ''; ?>">
                <span>📊</span> Google Console & GTM
            </a>
            <a href="sitemap.php" class="nav-link <?php echo $current_page === 'sitemap.php' ? 'active' : ''; ?>">
                <span>🗺️</span> XML Sitemap
            </a>
            <a href="robots.php" class="nav-link <?php echo $current_page === 'robots.php' ? 'active' : ''; ?>">
                <span>🤖</span> Robots.txt Editor
            </a>
            <?php endif; ?>

            <?php if (has_permission(['leads', 'media'])): ?>
            <div class="nav-section-title" style="margin-top: 14px;">CRM & Assets</div>
            <?php if (has_permission('leads')): ?>
            <a href="leads.php" class="nav-link <?php echo $current_page === 'leads.php' ? 'active' : ''; ?>">
                <span>📬</span> Inquiries & Leads
                <?php if ($leads_count > 0): ?>
                    <span class="nav-badge"><?php echo $leads_count; ?></span>
                <?php endif; ?>
            </a>
            <?php endif; ?>

            <?php if (has_permission('media')): ?>
            <a href="media.php" class="nav-link <?php echo $current_page === 'media.php' ? 'active' : ''; ?>">
                <span>🖼️</span> Media Library
            </a>
            <?php endif; ?>
            <?php endif; ?>

            <?php if (has_permission(['settings', 'users'])): ?>
            <div class="nav-section-title" style="margin-top: 14px;">Administration</div>
            <?php if (has_permission('settings')): ?>
            <a href="site-settings.php" class="nav-link <?php echo $current_page === 'site-settings.php' ? 'active' : ''; ?>">
                <span>⚙️</span> Site Settings
            </a>
            <?php endif; ?>

            <?php if (has_permission('users')): ?>
            <a href="users.php" class="nav-link <?php echo in_array($current_page, ['users.php', 'user-edit.php']) ? 'active' : ''; ?>">
                <span>👤</span> User Management
            </a>
            <?php endif; ?>

            <?php if (has_permission('settings')): ?>
            <a href="sync.php" class="nav-link <?php echo $current_page === 'sync.php' ? 'active' : ''; ?>">
                <span>🔄</span> Sync JSON Cache
            </a>
            <?php endif; ?>
            <?php endif; ?>
        </div>

        <div class="sidebar-footer" style="flex-direction: column; align-items: flex-start; gap: 8px;">
            <div style="display:flex;align-items:center;justify-content:space-between;width:100%;">
                <div>
                    <div style="color: #ffffff; font-weight: 700; font-size: 13.5px;"><?php echo htmlspecialchars($user_data['full_name']); ?></div>
                    <div style="font-size: 11px; color: #94a3b8;">@<?php echo htmlspecialchars($user_data['username']); ?></div>
                </div>
                <a href="logout.php" title="Sign out" style="color:#f87171;font-size:12px;text-decoration:none;font-weight:600;padding:4px 8px;background:rgba(239,68,68,0.1);border-radius:6px;">Exit &rarr;</a>
            </div>
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.05em;padding:2px 8px;border-radius:999px;font-weight:700;background:rgba(5,165,199,0.15);color:#38bdf8;border:1px solid rgba(56,189,248,0.25);">
                <?php echo htmlspecialchars($role_info['name']); ?>
            </div>
        </div>
    </aside>

    <!-- Main Wrapper -->
    <div class="main-wrapper">
        <header class="topbar">
            <div class="topbar-title">
                <?php echo isset($page_title) ? htmlspecialchars($page_title) : 'Dashboard'; ?>
            </div>
            <div class="topbar-actions">
                <a href="../" target="_blank" class="btn-view-site">
                    <span>↗</span> View Site
                </a>
                <?php if (has_permission('settings')): ?>
                <a href="sync.php" class="btn-sync">
                    <span>🔄</span> Sync Cache
                </a>
                <?php endif; ?>
                <a href="change-password.php" style="color: #64748b; text-decoration: none; font-size: 13px; font-weight: 600; padding: 6px 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
                    Change Password
                </a>
            </div>
        </header>

        <main class="content-area">
            <?php if ($flash): ?>
                <div class="alert alert-<?php echo htmlspecialchars($flash['type']); ?>">
                    <span><?php echo htmlspecialchars($flash['message']); ?></span>
                    <button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;font-size:16px;">&times;</button>
                </div>
            <?php endif; ?>

