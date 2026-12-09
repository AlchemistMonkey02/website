<?php
$page_title = "Edit Article";
require_once __DIR__ . '/header.php';
require_permission('blogs');

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$blog = null;

if ($id > 0) {
    $stmt = $db->prepare("SELECT * FROM blog_posts WHERE id = ?");
    $stmt->execute([$id]);
    $blog = $stmt->fetch();
    if (!$blog) {
        set_flash_message('danger', 'Article not found.');
        header("Location: blog.php");
        exit;
    }
    $page_title = "Edit Article: " . $blog['title'];
} else {
    $page_title = "Write New Article";
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $slug = trim($_POST['slug'] ?? '');
    $slug = preg_replace('/[^a-z0-9\-_]/', '', strtolower(str_replace(' ', '-', $slug)));
    
    $title = trim($_POST['title'] ?? '');
    $excerpt = trim($_POST['excerpt'] ?? '');
    $content = trim($_POST['content'] ?? '');
    $cover_image = trim($_POST['cover_image'] ?? '');
    $author_name = trim($_POST['author_name'] ?? 'VenturesNodes Team');
    $author_role = trim($_POST['author_role'] ?? 'Startup Advisor');
    $published_date = trim($_POST['published_date'] ?? date('Y-m-d'));
    $category = trim($_POST['category'] ?? 'Government Schemes');
    $is_published = isset($_POST['is_published']) ? 1 : 0;

    if ($id > 0) {
        $stmt = $db->prepare("UPDATE blog_posts SET slug=?, title=?, excerpt=?, content=?, cover_image=?, author_name=?, author_role=?, published_date=?, category=?, is_published=?, updated_at=CURRENT_TIMESTAMP WHERE id=?");
        $stmt->execute([$slug, $title, $excerpt, $content, $cover_image, $author_name, $author_role, $published_date, $category, $is_published, $id]);
        $msg = "Article updated successfully.";
    } else {
        $stmt = $db->prepare("INSERT INTO blog_posts (slug, title, excerpt, content, cover_image, author_name, author_role, published_date, category, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$slug, $title, $excerpt, $content, $cover_image, $author_name, $author_role, $published_date, $category, $is_published]);
        $msg = "New article published successfully.";
    }

    // Simultaneous SEO Metadata Persistence for this Blog Article
    save_seo_for_url($db, '/blog/' . $slug, $_POST);

    sync_all_to_json($db);
    set_flash_message('success', $msg);
    header("Location: blog.php");
    exit;
}
?>

<div style="margin-bottom: 20px;">
    <a href="blog.php" style="color: var(--text-muted); text-decoration: none; font-size: 13.5px; font-weight: 600;">
        &larr; Back to All Articles
    </a>
</div>

<form method="POST" action="blog-edit.php<?php echo $id > 0 ? '?id=' . $id : ''; ?>">
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title"><?php echo $id > 0 ? 'Edit Blog Article' : 'Write New Article'; ?></div>
                <div class="card-subtitle">Format titles, cover visuals, categories, and full article body</div>
            </div>
            <label style="display: flex; align-items: center; gap: 8px; font-weight: 700; cursor: pointer;">
                <input type="checkbox" name="is_published" value="1" <?php echo (!$blog || $blog['is_published'] == 1) ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                Published
            </label>
        </div>

        <div class="form-grid">
            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Article Title</label>
                <input type="text" id="blog_title" name="title" value="<?php echo htmlspecialchars($blog['title'] ?? ''); ?>" required placeholder="How to Secure the Startup India Seed Fund in 2026">
            </div>

            <div class="form-group">
                <label class="form-label">URL Slug</label>
                <input type="text" id="blog_slug" name="slug" value="<?php echo htmlspecialchars($blog['slug'] ?? ''); ?>" required placeholder="secure-startup-india-seed-fund">
            </div>

            <div class="form-group">
                <label class="form-label">Category</label>
                <input type="text" name="category" value="<?php echo htmlspecialchars($blog['category'] ?? 'Government Schemes'); ?>" placeholder="E.g. Government Schemes, MSME, Funding">
            </div>

            <div class="form-group">
                <label class="form-label">Published Date</label>
                <input type="text" name="published_date" value="<?php echo htmlspecialchars($blog['published_date'] ?? date('Y-m-d')); ?>" placeholder="YYYY-MM-DD">
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Article Cover Image URL</label>
                <input type="text" name="cover_image" value="<?php echo htmlspecialchars($blog['cover_image'] ?? 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop'); ?>" placeholder="/images/blog-cover.jpg">
            </div>

            <div class="form-group">
                <label class="form-label">Author Name</label>
                <input type="text" name="author_name" value="<?php echo htmlspecialchars($blog['author_name'] ?? 'VenturesNodes Team'); ?>">
            </div>

            <div class="form-group">
                <label class="form-label">Author Role</label>
                <input type="text" name="author_role" value="<?php echo htmlspecialchars($blog['author_role'] ?? 'Startup Advisor'); ?>">
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Short Excerpt (Summary for Cards & SEO)</label>
                <textarea name="excerpt" rows="2" placeholder="Brief 1-2 sentence overview of the article..."><?php echo htmlspecialchars($blog['excerpt'] ?? ''); ?></textarea>
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Full Article Content (HTML allowed)</label>
                <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 6px;">
                    You can use standard HTML tags like &lt;p&gt;, &lt;h3&gt;, &lt;ul&gt;, &lt;li&gt;, &lt;strong&gt;, &lt;a href="..."&gt;.
                </div>
                <textarea name="content" rows="14" style="font-family: monospace; font-size: 13.5px; line-height: 1.6;" placeholder="<p>Write your article here...</p>"><?php echo htmlspecialchars($blog['content'] ?? ''); ?></textarea>
            </div>
        </div>
    </div>

    <!-- Integrated SEO Suite & SERP Optimizer -->
    <?php 
    $blog_slug_val = $blog['slug'] ?? '';
    $seo_url_slug = '/blog/' . ($blog_slug_val ?: 'article');
    $seo_data = $blog_slug_val ? get_seo_for_url($db, $seo_url_slug) : null;
    $seo_context = [
        'url_slug' => $seo_url_slug,
        'default_title' => ($blog['title'] ?? 'Article Title') . ' | VenturesNodes Insights',
        'default_desc' => $blog['excerpt'] ?? substr(strip_tags($blog['content'] ?? ''), 0, 160),
        'default_image' => $blog['cover_image'] ?? '',
        'default_schema_type' => 'Article'
    ];
    include __DIR__ . '/components/seo_suite.php';
    ?>

    <div style="position: sticky; bottom: 20px; z-index: 30; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(8px); padding: 16px 24px; border-radius: 14px; border: 1px solid var(--border-color); box-shadow: 0 10px 25px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: space-between;">
        <a href="blog.php" class="btn btn-secondary">Cancel</a>
        <button type="submit" class="btn btn-primary" style="padding: 12px 28px; font-size: 15px;">
            Save Article Content & SEO &rarr;
        </button>
    </div>
</form>

<script>
<?php if (!$blog): ?>
document.getElementById('blog_title').addEventListener('input', function() {
    const slugInput = document.getElementById('blog_slug');
    if (!slugInput.dataset.manual) {
        slugInput.value = this.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
});
document.getElementById('blog_slug').addEventListener('input', function() {
    this.dataset.manual = "true";
});
<?php endif; ?>
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

