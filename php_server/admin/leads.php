<?php
$page_title = "Leads & Inquiries";
require_once __DIR__ . '/header.php';
require_permission('leads');

// Export CSV
if (isset($_GET['export']) && $_GET['export'] === 'csv') {
    $rows = $db->query("SELECT * FROM leads ORDER BY created_at DESC")->fetchAll();
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename=venturesnodes_leads_' . date('Y-m-d') . '.csv');
    $output = fopen('php://output', 'w');
    fputcsv($output, ['ID', 'Date', 'Source / Service', 'Full Name', 'Phone', 'Email', 'Company / Business', 'Entity Type', 'City / State', 'Funding Required', 'Subject', 'Message', 'Status']);
    foreach ($rows as $r) {
        // Parse extra details
        $extra = [];
        if (!empty($r['extra_details'])) {
            $parts = explode(' | ', $r['extra_details']);
            foreach ($parts as $p) {
                $kv = explode(': ', $p, 2);
                if (count($kv) === 2) {
                    $extra[strtolower(trim($kv[0]))] = trim($kv[1]);
                }
            }
        }
        $company = $extra['companyname'] ?? $r['company_stage'] ?? '';
        $entity = $extra['entitytype'] ?? '';
        $city = $extra['citystate'] ?? '';
        $funding = $extra['fundingrequired'] ?? $r['goals'] ?? '';

        fputcsv($output, [
            $r['id'],
            $r['created_at'],
            $r['source'],
            $r['name'] ?: ($r['first_name'] . ' ' . $r['last_name']),
            $r['phone'],
            $r['email'],
            $company,
            $entity,
            $city,
            $funding,
            $r['subject'],
            $r['message'],
            $r['status']
        ]);
    }
    fclose($output);
    exit;
}

// Update Status
if (isset($_POST['update_status'])) {
    $lead_id = (int)$_POST['lead_id'];
    $new_status = $_POST['status'] ?? 'New';
    $stmt = $db->prepare("UPDATE leads SET status = ? WHERE id = ?");
    $stmt->execute([$new_status, $lead_id]);
    set_flash_message('success', 'Lead status updated.');
    header("Location: leads.php");
    exit;
}

// Delete Lead
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM leads WHERE id = ?");
    $stmt->execute([$del_id]);
    set_flash_message('success', 'Lead record removed.');
    header("Location: leads.php");
    exit;
}

// Filters
$status_filter = $_GET['status'] ?? '';
$search = trim($_GET['q'] ?? '');

$sql = "SELECT * FROM leads WHERE 1=1";
$params = [];

if (!empty($status_filter)) {
    $sql .= " AND status = ?";
    $params[] = $status_filter;
}

if (!empty($search)) {
    $sql .= " AND (name LIKE ? OR first_name LIKE ? OR last_name LIKE ? OR email LIKE ? OR phone LIKE ? OR message LIKE ?)";
    for ($i = 0; $i < 6; $i++) $params[] = "%$search%";
}

$sql .= " ORDER BY created_at DESC";
$stmt = $db->prepare($sql);
$stmt->execute($params);
$leads = $stmt->fetchAll();
?>

<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px; flex-wrap: wrap; gap: 14px;">
    <div>
        <h2 style="font-size: 18px; font-weight: 700; color: var(--secondary);">Customer Inquiries & Form Leads (<?php echo count($leads); ?>)</h2>
        <div style="font-size: 13px; color: var(--text-muted);">Real-time submissions from contact forms, service applications, and assessment quizzes</div>
    </div>
    <div style="display: flex; gap: 10px; align-items: center;">
        <a href="leads.php?export=csv" class="btn btn-primary" style="background: #10B981; border-color: #10B981; font-weight: 700; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.25);">
            <span>📥</span> Download Leads CSV
        </a>
        <a href="../leads.csv" target="_blank" download class="btn btn-secondary" style="font-weight: 600;">
            <span>📄</span> Raw leads.csv
        </a>
    </div>
</div>

<!-- Filters Bar -->
<div class="card" style="padding: 16px 20px; margin-bottom: 20px;">
    <form method="GET" action="leads.php" style="display: flex; gap: 14px; align-items: center; flex-wrap: wrap;">
        <input type="text" name="q" value="<?php echo htmlspecialchars($search); ?>" placeholder="Search by name, email, or phone..." style="flex: 1; min-width: 220px; margin: 0;">
        
        <select name="status" style="width: auto; min-width: 160px; margin: 0;">
            <option value="">All Statuses</option>
            <option value="New" <?php echo $status_filter === 'New' ? 'selected' : ''; ?>>New</option>
            <option value="Contacted" <?php echo $status_filter === 'Contacted' ? 'selected' : ''; ?>>Contacted</option>
            <option value="Qualified" <?php echo $status_filter === 'Qualified' ? 'selected' : ''; ?>>Qualified</option>
            <option value="Closed" <?php echo $status_filter === 'Closed' ? 'selected' : ''; ?>>Closed</option>
        </select>

        <button type="submit" class="btn btn-secondary btn-sm" style="height: 42px;">Filter</button>
        <?php if (!empty($search) || !empty($status_filter)): ?>
            <a href="leads.php" class="btn btn-sm" style="color: var(--text-muted);">Reset</a>
        <?php endif; ?>
    </form>
</div>

<!-- Leads Table -->
<div class="card" style="padding: 0; overflow: hidden;">
    <div class="table-responsive">
        <table class="data-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Name</th>
                    <th>Contact Info</th>
                    <th>Source</th>
                    <th>Subject / Goals</th>
                    <th>Status</th>
                    <th style="text-align: right;">Action</th>
                </tr>
            </thead>
            <tbody>
                <?php if (empty($leads)): ?>
                    <tr>
                        <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                            No inquiries recorded matching your filter.
                        </td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($leads as $l): ?>
                        <tr>
                            <td style="white-space: nowrap; font-size: 12px; color: var(--text-muted);">
                                <?php echo date('M d, Y h:i A', strtotime($l['created_at'])); ?>
                            </td>
                            <td>
                                <strong style="color: var(--secondary); font-size: 14px;">
                                    <?php echo htmlspecialchars($l['name'] ?: ($l['first_name'] . ' ' . $l['last_name']) ?: 'Unknown'); ?>
                                </strong>
                                <?php if ($l['company_stage']): ?>
                                    <div style="font-size: 11px; color: var(--primary); font-weight: 700; text-transform: uppercase;">
                                        Stage: <?php echo htmlspecialchars($l['company_stage']); ?>
                                    </div>
                                <?php endif; ?>
                            </td>
                            <td>
                                <div><a href="mailto:<?php echo htmlspecialchars($l['email']); ?>" style="color: var(--primary); text-decoration: none; font-weight: 600;"><?php echo htmlspecialchars($l['email']); ?></a></div>
                                <div style="font-size: 12px; color: var(--text-muted);"><a href="tel:<?php echo htmlspecialchars($l['phone']); ?>" style="color: inherit; text-decoration: none;"><?php echo htmlspecialchars($l['phone']); ?></a></div>
                            </td>
                            <td>
                                <span class="badge badge-gray"><?php echo htmlspecialchars($l['source']); ?></span>
                            </td>
                            <td>
                                <?php if ($l['subject']): ?>
                                    <div style="font-weight: 600; color: var(--secondary);"><?php echo htmlspecialchars($l['subject']); ?></div>
                                <?php endif; ?>
                                <?php if ($l['goals']): ?>
                                    <div style="font-size: 12px; color: var(--text-muted);"><?php echo htmlspecialchars($l['goals']); ?></div>
                                <?php endif; ?>
                                <?php if ($l['message']): ?>
                                    <div style="font-size: 12px; color: var(--text-muted); max-width: 280px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                        <?php echo htmlspecialchars($l['message']); ?>
                                    </div>
                                <?php endif; ?>
                            </td>
                            <td>
                                <form method="POST" action="leads.php" style="margin: 0;">
                                    <input type="hidden" name="update_status" value="1">
                                    <input type="hidden" name="lead_id" value="<?php echo $l['id']; ?>">
                                    <select name="status" onchange="this.form.submit()" style="padding: 4px 8px; font-size: 12px; border-radius: 6px; width: auto;">
                                        <option value="New" <?php echo $l['status'] === 'New' ? 'selected' : ''; ?>>New</option>
                                        <option value="Contacted" <?php echo $l['status'] === 'Contacted' ? 'selected' : ''; ?>>Contacted</option>
                                        <option value="Qualified" <?php echo $l['status'] === 'Qualified' ? 'selected' : ''; ?>>Qualified</option>
                                        <option value="Closed" <?php echo $l['status'] === 'Closed' ? 'selected' : ''; ?>>Closed</option>
                                    </select>
                                </form>
                            </td>
                            <td style="text-align: right; white-space: nowrap;">
                                <a href="leads.php?delete=<?php echo $l['id']; ?>" class="btn btn-sm btn-danger" onclick="return confirm('Delete this record?');">&times;</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

