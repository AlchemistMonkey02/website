<?php
$page_title = "Dashboard Overview";
require_once __DIR__ . '/header.php';

// Fetch quick stats
$total_leads = $db->query("SELECT COUNT(*) FROM leads")->fetchColumn();
$new_leads = $db->query("SELECT COUNT(*) FROM leads WHERE status = 'New'")->fetchColumn();
$total_services = $db->query("SELECT COUNT(*) FROM services")->fetchColumn();
$total_blogs = $db->query("SELECT COUNT(*) FROM blog_posts")->fetchColumn();
$total_faqs = $db->query("SELECT COUNT(*) FROM faqs")->fetchColumn();
$total_media = $db->query("SELECT COUNT(*) FROM media")->fetchColumn();

// Fetch recent 5 leads
$recent_leads = $db->query("SELECT * FROM leads ORDER BY created_at DESC LIMIT 6")->fetchAll();
?>

<style>
    .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 20px;
        margin-bottom: 28px;
    }
    .stat-card {
        background: #ffffff;
        border: 1px solid var(--border-color);
        border-radius: 16px;
        padding: 22px;
        display: flex;
        align-items: center;
        gap: 16px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .stat-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
    }
    .stat-icon {
        width: 52px;
        height: 52px;
        border-radius: 14px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        flex-shrink: 0;
    }
    .stat-icon.cyan { background: rgba(5, 165, 199, 0.12); color: #05A5C7; }
    .stat-icon.red { background: rgba(239, 68, 68, 0.12); color: #ef4444; }
    .stat-icon.purple { background: rgba(168, 85, 247, 0.12); color: #a855f7; }
    .stat-icon.blue { background: rgba(59, 130, 246, 0.12); color: #3b82f6; }
    .stat-icon.amber { background: rgba(245, 158, 11, 0.12); color: #f59e0b; }
    .stat-value {
        font-size: 26px;
        font-weight: 800;
        color: var(--secondary);
        line-height: 1.1;
    }
    .stat-label {
        font-size: 13px;
        color: var(--text-muted);
        margin-top: 4px;
        font-weight: 500;
    }

    .quick-actions {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 14px;
        margin-bottom: 28px;
    }
    .action-tile {
        background: #ffffff;
        border: 1px solid var(--border-color);
        padding: 16px 20px;
        border-radius: 12px;
        text-decoration: none;
        color: var(--secondary);
        font-weight: 700;
        font-size: 14px;
        display: flex;
        align-items: center;
        gap: 12px;
        transition: all 0.2s ease;
    }
    .action-tile:hover {
        border-color: var(--primary);
        color: var(--primary);
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(5, 165, 199, 0.1);
    }
</style>

<!-- Stat Cards -->
<div class="stats-grid">
    <div class="stat-card">
        <div class="stat-icon red">📬</div>
        <div>
            <div class="stat-value"><?php echo $new_leads; ?> <span style="font-size: 13px; font-weight: 600; color: #ef4444;">(<?php echo $total_leads; ?> Total)</span></div>
            <div class="stat-label">New Inquiries / Leads</div>
        </div>
    </div>
    <div class="stat-card">
        <div class="stat-icon cyan">💼</div>
        <div>
            <div class="stat-value"><?php echo $total_services; ?></div>
            <div class="stat-label">Services Configured</div>
        </div>
    </div>
    <div class="stat-card">
        <div class="stat-icon purple">📝</div>
        <div>
            <div class="stat-value"><?php echo $total_blogs; ?></div>
            <div class="stat-label">Blog Articles</div>
        </div>
    </div>
    <div class="stat-card">
        <div class="stat-icon amber">❓</div>
        <div>
            <div class="stat-value"><?php echo $total_faqs; ?></div>
            <div class="stat-label">Active FAQs</div>
        </div>
    </div>
    <div class="stat-card">
        <div class="stat-icon blue">🖼️</div>
        <div>
            <div class="stat-value"><?php echo $total_media; ?></div>
            <div class="stat-label">Media Files</div>
        </div>
    </div>
</div>

<!-- Quick Shortcuts -->
<div class="card" style="padding: 20px 24px; margin-bottom: 28px;">
    <div style="font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin-bottom: 14px;">
        Quick Management Shortcuts
    </div>
    <div class="quick-actions">
        <?php if (has_permission('pages')): ?>
        <a href="pages.php?page=home" class="action-tile">
            <span>🏠</span> Edit Home Page
        </a>
        <a href="pages.php?page=about" class="action-tile">
            <span>ℹ️</span> Edit About Page
        </a>
        <?php endif; ?>

        <?php if (has_permission('services')): ?>
        <a href="service-edit.php" class="action-tile">
            <span>➕</span> Add New Service
        </a>
        <?php endif; ?>

        <?php if (has_permission('blogs')): ?>
        <a href="blog-edit.php" class="action-tile">
            <span>✍️</span> Write Blog Post
        </a>
        <?php endif; ?>

        <?php if (has_permission('seo')): ?>
        <a href="seo.php" class="action-tile">
            <span>🌐</span> SEO Suite & Meta
        </a>
        <a href="sitemap.php" class="action-tile">
            <span>🗺️</span> XML Sitemap
        </a>
        <a href="robots.php" class="action-tile">
            <span>🤖</span> Robots.txt
        </a>
        <?php endif; ?>

        <?php if (has_permission('users')): ?>
        <a href="users.php" class="action-tile">
            <span>👤</span> Manage Users
        </a>
        <?php endif; ?>

        <?php if (has_permission('settings')): ?>
        <a href="site-settings.php" class="action-tile">
            <span>⚙️</span> Site Settings
        </a>
        <?php endif; ?>

        <?php if (has_permission('leads')): ?>
        <a href="leads.php" class="action-tile">
            <span>📋</span> View Inquiries
        </a>
        <?php endif; ?>
    </div>
</div>

<div class="form-grid-2">
    <!-- Recent Inquiries Table (if permitted) -->
    <?php if (has_permission('leads')): ?>
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Recent Inquiries & Leads</div>
                <div class="card-subtitle">Form submissions from contact and assessment modules</div>
            </div>
            <a href="leads.php" class="btn btn-sm btn-secondary">View All &rarr;</a>
        </div>

        <?php if (empty($recent_leads)): ?>
            <div style="padding: 40px 20px; text-align: center; color: var(--text-muted);">
                <p>No inquiries submitted yet. When users submit forms, they will show up here in real-time.</p>
            </div>
        <?php else: ?>
            <div class="table-responsive">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Sender</th>
                            <th>Contact</th>
                            <th>Source</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach ($recent_leads as $lead): ?>
                            <tr>
                                <td>
                                    <strong><?php echo htmlspecialchars($lead['name'] ?: ($lead['first_name'] . ' ' . $lead['last_name']) ?: 'Anonymous'); ?></strong>
                                    <?php if ($lead['subject']): ?>
                                        <div style="font-size: 12px; color: var(--text-muted);"><?php echo htmlspecialchars($lead['subject']); ?></div>
                                    <?php endif; ?>
                                </td>
                                <td>
                                    <div><a href="mailto:<?php echo htmlspecialchars($lead['email']); ?>" style="color: var(--primary); text-decoration: none;"><?php echo htmlspecialchars($lead['email']); ?></a></div>
                                    <div style="font-size: 12px; color: var(--text-muted);"><?php echo htmlspecialchars($lead['phone']); ?></div>
                                </td>
                                <td><span class="badge badge-gray"><?php echo htmlspecialchars($lead['source']); ?></span></td>
                                <td>
                                    <?php if ($lead['status'] === 'New'): ?>
                                        <span class="badge badge-yellow">New</span>
                                    <?php elseif ($lead['status'] === 'Contacted'): ?>
                                        <span class="badge badge-blue">Contacted</span>
                                    <?php else: ?>
                                        <span class="badge badge-green"><?php echo htmlspecialchars($lead['status']); ?></span>
                                    <?php endif; ?>
                                </td>
                                <td style="font-size: 12px; color: var(--text-muted); white-space: nowrap;">
                                    <?php echo date('M d, Y', strtotime($lead['created_at'])); ?>
                                </td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>
        <?php endif; ?>
    </div>
    <?php endif; ?>

    <!-- System Status & Quick Sync -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">CMS System Status</div>
                <div class="card-subtitle">Database and real-time synchronization state</div>
            </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 16px;">
            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
                <div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--secondary);">SQLite CMS Database</div>
                    <div style="font-size: 12px; color: var(--text-muted);">High-concurrency WAL mode enabled</div>
                </div>
                <span class="badge badge-green">Connected</span>
            </div>

            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
                <div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--secondary);">Static Export Cache</div>
                    <div style="font-size: 12px; color: var(--text-muted);">JSON content files for Next.js builds</div>
                </div>
                <span class="badge badge-blue">Synced</span>
            </div>

            <div style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: space-between;">
                <div>
                    <div style="font-weight: 700; font-size: 14px; color: var(--secondary);">Dynamic Router (index.php)</div>
                    <div style="font-size: 12px; color: var(--text-muted);">Active SEO injection & real-time hydration</div>
                </div>
                <span class="badge badge-green">Active</span>
            </div>

            <div style="margin-top: 10px; padding: 18px; background: rgba(5, 165, 199, 0.06); border: 1px solid rgba(5, 165, 199, 0.2); border-radius: 12px;">
                <div style="font-weight: 700; font-size: 14px; color: var(--secondary); margin-bottom: 6px;">
                    Instant Live Publishing
                </div>
                <p style="font-size: 13px; color: #475569; line-height: 1.5; margin-bottom: 12px;">
                    All changes saved in this CMS take effect immediately on your website upon page refresh. Click "Sync Cache" anytime you want to export the latest data for local Next.js rebuilds.
                </p>
                <a href="sync.php" class="btn btn-sm btn-primary">Sync All JSON Files Now</a>
            </div>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

