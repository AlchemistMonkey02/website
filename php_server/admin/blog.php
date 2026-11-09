<?php
$page_title = "Blog Articles Manager";
require_once __DIR__ . '/header.php';
require_permission('blogs');

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("DELETE FROM blog_posts WHERE id = ?");
    $stmt->execute([$del_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'Article deleted successfully.');
    header("Location: blog.php");
    exit;
}

// Handle Toggle Status
if (isset($_GET['toggle'])) {
    $t_id = (int)$_GET['toggle'];
    $stmt = $db->prepare("UPDATE blog_posts SET is_published = CASE WHEN is_published = 1 THEN 0 ELSE 1 END WHERE id = ?");
    $stmt->execute([$t_id]);
    sync_all_to_json($db);
    set_flash_message('success', 'Article publish status updated.');
    header("Location: blog.php");
    exit;
}

$blogs = $db->query("SELECT * FROM blog_posts ORDER BY published_date DESC, id DESC")->fetchAll();
?>

<div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 24px;">
    <div>
        <h2 style="font-size: 18px; font-weight: 700; color: var(--secondary);">Blog Articles (<?php echo count($blogs); ?>)</h2>
        <div style="font-size: 13px; color: var(--text-muted);">Manage educational guides, grant articles, and founder resources</div>
    </div>
    <a href="blog-edit.php" class="btn btn-primary">
        <span>➕</span> Write New Article
    </a>
</div>

<div class="card" style="padding: 0; overflow: hidden;">
    <div class="table-responsive">
        <table class="data-table">
            <thead>
                <tr>
                    <th style="width: 60px;">Image</th>
                    <th>Article Title</th>
                    <th>Slug</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th style="text-align: right;">Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php if (empty($blogs)): ?>
                    <tr>
                        <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                            No articles created yet. Click "Write New Article" above to create one.
                        </td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($blogs as $b): ?>
                        <tr>
                            <td>
                                <?php if (!empty($b['cover_image'])): ?>
                                    <img src="<?php echo htmlspecialchars($b['cover_image']); ?>" style="width: 50px; height: 36px; border-radius: 6px; object-fit: cover;" alt="">
                                <?php else: ?>
                                    <div style="width: 50px; height: 36px; border-radius: 6px; background: #e2e8f0; display: flex; align-items: center; justify-content: center; font-size: 14px;">📝</div>
                                <?php endif; ?>
                            </td>
                            <td>
                                <strong style="color: var(--secondary); font-size: 14px;"><?php echo htmlspecialchars($b['title']); ?></strong>
                                <div style="font-size: 12px; color: var(--text-muted); max-width: 360px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                                    <?php echo htmlspecialchars($b['excerpt']); ?>
                                </div>
                            </td>
                            <td>
                                <a href="../blog/<?php echo urlencode($b['slug']); ?>/" target="_blank" style="color: var(--primary); text-decoration: none; font-size: 12.5px; font-weight: 600;">
                                    /blog/<?php echo htmlspecialchars($b['slug']); ?>/ ↗
                                </a>
                            </td>
                            <td>
                                <span class="badge badge-gray"><?php echo htmlspecialchars($b['category']); ?></span>
                            </td>
                            <td style="font-size: 12px; color: var(--text-muted); white-space: nowrap;">
                                <?php echo htmlspecialchars($b['published_date']); ?>
                            </td>
                            <td>
                                <a href="blog.php?toggle=<?php echo $b['id']; ?>" style="text-decoration: none;">
                                    <?php if ($b['is_published'] == 1): ?>
                                        <span class="badge badge-green">Published</span>
                                    <?php else: ?>
                                        <span class="badge badge-gray">Draft</span>
                                    <?php endif; ?>
                                </a>
                            </td>
                            <td style="text-align: right; white-space: nowrap;">
                                <a href="blog-edit.php?id=<?php echo $b['id']; ?>" class="btn btn-sm btn-secondary" style="margin-right: 6px;">Edit</a>
                                <a href="blog.php?delete=<?php echo $b['id']; ?>" class="btn btn-sm btn-danger" onclick="return confirm('Are you sure you want to delete this article?');">Delete</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>
</div>

<?php require_once __DIR__ . '/footer.php'; ?>

