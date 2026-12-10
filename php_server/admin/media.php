<?php
$page_title = "Media & Service Documents Library";
require_once __DIR__ . '/header.php';
require_permission('media');

$upload_dir = dirname(__DIR__) . '/uploads';
if (!is_dir($upload_dir)) {
    @mkdir($upload_dir, 0755, true);
}

$active_tab = $_GET['tab'] ?? 'all';

// Fetch all services for direct PDF connection dropdown
$all_services = $db->query("SELECT slug, title, brochure_pdf_url FROM services ORDER BY title ASC")->fetchAll();
$services_map = [];
foreach ($all_services as $srv) {
    $services_map[$srv['slug']] = $srv['title'];
}

// Handle Attach PDF to Service
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'attach_pdf_service') {
    $media_id = (int)($_POST['media_id'] ?? 0);
    $srv_slug = trim($_POST['service_slug'] ?? '');
    
    $m_stmt = $db->prepare("SELECT * FROM media WHERE id = ?");
    $m_stmt->execute([$media_id]);
    $m_item = $m_stmt->fetch();
    
    if ($m_item) {
        $doc_title = !empty($m_item['document_title']) ? $m_item['document_title'] : $m_item['original_name'];
        
        // Update media record
        $db->prepare("UPDATE media SET attached_service_slug = ?, document_title = ? WHERE id = ?")->execute([$srv_slug, $doc_title, $media_id]);
        
        // Update service record if assigned
        if (!empty($srv_slug)) {
            $db->prepare("UPDATE services SET brochure_pdf_url = ?, brochure_pdf_name = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?")->execute([$m_item['file_path'], $doc_title, $srv_slug]);
            sync_all_to_json($db);
            set_flash_message('success', "PDF document '{$doc_title}' was successfully connected to " . ($services_map[$srv_slug] ?? $srv_slug) . "!");
        } else {
            set_flash_message('success', 'PDF detached from service.');
        }
    }
    echo '<script>window.location.href="media.php?tab=pdf";</script>';
    exit;
}

// Handle Upload
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['file'])) {
    $file = $_FILES['file'];
    if ($file['error'] === UPLOAD_ERR_OK) {
        $allowed = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif', 'pdf'];
        $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

        if (in_array($ext, $allowed)) {
            $safe_name = preg_replace('/[^a-zA-Z0-9_\-\.]/', '', pathinfo($file['name'], PATHINFO_FILENAME));
            $filename = time() . '_' . $safe_name . '.' . $ext;
            $dest = $upload_dir . '/' . $filename;

            $doc_title = trim($_POST['document_title'] ?? '');
            if (empty($doc_title)) {
                $doc_title = pathinfo($file['name'], PATHINFO_FILENAME);
            }
            $attach_slug = trim($_POST['attached_service_slug'] ?? '');

            if (move_uploaded_file($file['tmp_name'], $dest)) {
                $conv = convert_upload_to_webp($dest, $ext);
                $dest = $conv['path'];
                $filename = $conv['filename'];
                $ext = $conv['ext'];
                $file_path = '/uploads/' . $filename;
                $mime = ($ext === 'webp') ? 'image/webp' : $file['type'];
                $fsize = file_exists($dest) ? filesize($dest) : $file['size'];

                // Mirror to public/uploads/ and out/uploads/ for Next.js dev server & static build
                $public_dir = dirname(__DIR__, 2) . '/public/uploads';
                if (!is_dir($public_dir)) @mkdir($public_dir, 0755, true);
                @copy($dest, $public_dir . '/' . $filename);

                $out_dir = dirname(__DIR__, 2) . '/out/uploads';
                if (is_dir($out_dir)) {
                    @copy($dest, $out_dir . '/' . $filename);
                }

                $stmt = $db->prepare("INSERT INTO media (filename, original_name, file_path, file_size, file_type, document_title, attached_service_slug) VALUES (?, ?, ?, ?, ?, ?, ?)");
                $stmt->execute([$filename, $file['name'], $file_path, $fsize, $mime, $doc_title, $attach_slug]);

                // If attached to a service, update services table immediately
                if (!empty($attach_slug) && $ext === 'pdf') {
                    $srv_upd = $db->prepare("UPDATE services SET brochure_pdf_url = ?, brochure_pdf_name = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?");
                    $srv_upd->execute([$file_path, $doc_title, $attach_slug]);
                    sync_all_to_json($db);
                }

                set_flash_message('success', 'File uploaded successfully!' . (!empty($attach_slug) ? ' And connected to service.' : ''));
                echo '<script>window.location.href="media.php' . ($ext === 'pdf' ? '?tab=pdf' : '') . '";</script>';
                exit;
            } else {
                set_flash_message('danger', 'Failed to move uploaded file. Check folder permissions.');
            }
        } else {
            set_flash_message('danger', 'Invalid file type. Allowed: JPG, PNG, WEBP, SVG, GIF, PDF.');
        }
    } else {
        set_flash_message('danger', 'File upload error code: ' . $file['error']);
    }
}

// Handle Delete
if (isset($_GET['delete'])) {
    $del_id = (int)$_GET['delete'];
    $stmt = $db->prepare("SELECT * FROM media WHERE id = ?");
    $stmt->execute([$del_id]);
    $item = $stmt->fetch();
    if ($item) {
        $full_path = $upload_dir . '/' . $item['filename'];
        if (file_exists($full_path)) {
            @unlink($full_path);
        }
        $pub_f = dirname(__DIR__, 2) . '/public/uploads/' . $item['filename'];
        if (file_exists($pub_f)) @unlink($pub_f);
        $out_f = dirname(__DIR__, 2) . '/out/uploads/' . $item['filename'];
        if (file_exists($out_f)) @unlink($out_f);
        $db->prepare("DELETE FROM media WHERE id = ?")->execute([$del_id]);

        // If this PDF was attached to a service, clear it
        if (!empty($item['attached_service_slug'])) {
            $db->prepare("UPDATE services SET brochure_pdf_url = '', brochure_pdf_name = '' WHERE slug = ? AND brochure_pdf_url = ?")->execute([$item['attached_service_slug'], $item['file_path']]);
            sync_all_to_json($db);
        }

        set_flash_message('success', 'Media file deleted.');
    }
    echo '<script>window.location.href="media.php' . ($active_tab === 'pdf' ? '?tab=pdf' : '') . '";</script>';
    exit;
}

// Fetch all media items
$media_items = $db->query("SELECT * FROM media ORDER BY created_at DESC")->fetchAll();

$all_count = count($media_items);
$img_count = 0;
$pdf_count = 0;

foreach ($media_items as $m) {
    $ext = strtolower(pathinfo($m['filename'], PATHINFO_EXTENSION));
    if ($ext === 'pdf') {
        $pdf_count++;
    } else {
        $img_count++;
    }
}

// Filter items according to active tab
$filtered_items = [];
foreach ($media_items as $m) {
    $ext = strtolower(pathinfo($m['filename'], PATHINFO_EXTENSION));
    if ($active_tab === 'pdf') {
        if ($ext === 'pdf') $filtered_items[] = $m;
    } elseif ($active_tab === 'images') {
        if ($ext !== 'pdf') $filtered_items[] = $m;
    } else {
        $filtered_items[] = $m;
    }
}
?>

<!-- Tab Filter Navigation -->
<div class="tabs" style="display: flex; gap: 8px; margin-bottom: 24px;">
    <a href="media.php?tab=all" class="tab-item <?php echo $active_tab === 'all' ? 'active' : ''; ?>">
        📁 All Media Files (<?php echo $all_count; ?>)
    </a>
    <a href="media.php?tab=images" class="tab-item <?php echo $active_tab === 'images' ? 'active' : ''; ?>">
        🖼️ Images & Graphics (<?php echo $img_count; ?>)
    </a>
    <a href="media.php?tab=pdf" class="tab-item <?php echo $active_tab === 'pdf' ? 'active' : ''; ?>" style="font-weight: 700; color: #dc2626;">
        📑 Service PDFs & Brochures (<?php echo $pdf_count; ?>)
    </a>
</div>

<!-- Upload Cards -->
<?php if ($active_tab === 'pdf'): ?>
    <!-- SPECIAL SERVICE PDF UPLOADER -->
    <div class="card" style="padding: 24px; border: 2px solid #ef4444; background: #fffafb; margin-bottom: 24px;">
        <div class="card-header" style="margin-bottom: 16px; border-bottom: 1px solid #fee2e2; padding-bottom: 12px;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">📑</span>
                <div>
                    <div class="card-title" style="color: #991b1b; font-size: 17px;">Upload Service PDF Brochure & Guidelines</div>
                    <div class="card-subtitle" style="color: #b91c1c;">Upload scheme guidelines, brochures, or pitch checklists and optionally connect them directly to a service so clients can download them.</div>
                </div>
            </div>
        </div>

        <form method="POST" action="media.php?tab=pdf" enctype="multipart/form-data">
            <div class="form-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 16px;">
                <div class="form-group">
                    <label class="form-label" style="font-weight: 700;">Select PDF Document (.pdf) <span style="color: red;">*</span></label>
                    <input type="file" name="file" accept=".pdf" required style="padding: 9px; border: 1px dashed #f87171; border-radius: 8px; width: 100%; background: #ffffff;">
                </div>
                <div class="form-group">
                    <label class="form-label" style="font-weight: 700;">Document Title / Display Name</label>
                    <input type="text" name="document_title" placeholder="e.g. Startup India Seed Fund Detailed Guide 2026" style="width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                </div>
                <div class="form-group">
                    <label class="form-label" style="font-weight: 700;">Connect Directly to Service (Optional)</label>
                    <select name="attached_service_slug" style="width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        <option value="">-- Do not attach yet (save to library) --</option>
                        <?php foreach ($all_services as $srv): ?>
                            <option value="<?php echo htmlspecialchars($srv['slug']); ?>">
                                <?php echo htmlspecialchars($srv['title']); ?>
                            </option>
                        <?php endforeach; ?>
                    </select>
                </div>
            </div>

            <div style="display: flex; justify-content: flex-end;">
                <button type="submit" class="btn btn-primary" style="background: #dc2626; border-color: #b91c1c; padding: 10px 24px; font-weight: 700;">
                    <span>⬆</span> Upload & Connect PDF
                </button>
            </div>
        </form>
    </div>
<?php else: ?>
    <!-- GENERAL MEDIA UPLOADER -->
    <div class="card" style="padding: 24px; margin-bottom: 24px;">
        <div class="card-header" style="margin-bottom: 16px;">
            <div>
                <div class="card-title">Upload New Media</div>
                <div class="card-subtitle">Upload photos, badges, certificates, pitch decks, PDFs, and graphics</div>
            </div>
        </div>

        <form method="POST" action="media.php<?php echo $active_tab !== 'all' ? '?tab=' . urlencode($active_tab) : ''; ?>" enctype="multipart/form-data" style="display: flex; gap: 14px; align-items: center; flex-wrap: wrap;">
            <input type="file" name="file" required style="padding: 8px; border: 1px dashed var(--border-color); border-radius: 10px; flex: 1; min-width: 250px;">
            <button type="submit" class="btn btn-primary">
                <span>⬆</span> Upload Media File
            </button>
        </form>
    </div>
<?php endif; ?>

<!-- Section Header -->
<div style="margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
    <div>
        <h2 style="font-size: 18px; font-weight: 700; color: var(--secondary);">
            <?php 
            if ($active_tab === 'pdf') echo "Service PDF Documents & Brochures ({$pdf_count})";
            elseif ($active_tab === 'images') echo "Images & Graphics ({$img_count})";
            else echo "Uploaded Media Library ({$all_count})";
            ?>
        </h2>
        <div style="font-size: 13px; color: var(--text-muted);">
            <?php echo $active_tab === 'pdf' ? 'Manage detailed PDFs that clients can download under individual services.' : 'Click "Copy Link" to quickly paste image URLs into service banners, blogs, and settings.'; ?>
        </div>
    </div>
</div>

<style>
    .media-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 20px;
    }
    .media-card {
        background: #ffffff;
        border: 1px solid var(--border-color);
        border-radius: 14px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .media-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
    }
    .media-preview {
        height: 140px;
        background: #f1f5f9;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
    }
    .media-preview img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    .media-info {
        padding: 14px;
        flex: 1;
        display: flex;
        flex-direction: column;
    }
    .media-name {
        font-size: 13.5px;
        font-weight: 700;
        color: var(--secondary);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        margin-bottom: 4px;
    }
    .media-meta {
        font-size: 11px;
        color: var(--text-muted);
        margin-bottom: 8px;
    }
    .pdf-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: #fee2e2;
        color: #dc2626;
        padding: 2px 8px;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 700;
        margin-bottom: 8px;
        width: fit-content;
    }
    .attached-badge {
        font-size: 11px;
        background: #f0fdf4;
        color: #166534;
        border: 1px solid #bbf7d0;
        padding: 4px 8px;
        border-radius: 6px;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 4px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
</style>

<?php if (empty($filtered_items)): ?>
    <div class="card" style="text-align: center; padding: 50px 20px; color: var(--text-muted);">
        <div style="font-size: 38px; margin-bottom: 10px;">
            <?php echo $active_tab === 'pdf' ? '📑' : '📁'; ?>
        </div>
        <div style="font-weight: 700; font-size: 16px; color: var(--secondary); margin-bottom: 6px;">
            <?php echo $active_tab === 'pdf' ? 'No PDF Documents Uploaded Yet' : 'No Media Uploaded Yet'; ?>
        </div>
        <p style="font-size: 13px;">
            <?php echo $active_tab === 'pdf' ? 'Use the red upload box above to add your first service brochure PDF.' : 'Use the upload box above to add your first image or PDF document.'; ?>
        </p>
    </div>
<?php else: ?>
    <div class="media-grid">
        <?php foreach ($filtered_items as $item): ?>
            <?php 
            $ext = strtolower(pathinfo($item['filename'], PATHINFO_EXTENSION));
            $is_pdf = ($ext === 'pdf');
            $display_title = !empty($item['document_title']) ? $item['document_title'] : $item['original_name'];
            ?>
            <div class="media-card" style="<?php echo $is_pdf ? 'border-top: 4px solid #dc2626;' : ''; ?>">
                <div class="media-preview" style="<?php echo $is_pdf ? 'background: #fef2f2;' : ''; ?>">
                    <?php if (!$is_pdf): ?>
                        <img src="..<?php echo htmlspecialchars($item['file_path']); ?>" alt="" onerror="this.src='/logo.png'">
                    <?php else: ?>
                        <div style="text-align: center;">
                            <div style="font-size: 44px; line-height: 1;">📑</div>
                            <span style="font-size: 11px; font-weight: 800; color: #dc2626; text-transform: uppercase; letter-spacing: 0.05em; margin-top: 4px; display: block;">PDF DOCUMENT</span>
                        </div>
                    <?php endif; ?>
                </div>

                <div class="media-info">
                    <?php if ($is_pdf): ?>
                        <div class="pdf-badge">PDF &bull; <?php echo round($item['file_size'] / 1024, 1); ?> KB</div>
                    <?php endif; ?>

                    <div class="media-name" title="<?php echo htmlspecialchars($display_title); ?>">
                        <?php echo htmlspecialchars($display_title); ?>
                    </div>
                    
                    <div class="media-meta">
                        <?php echo round($item['file_size'] / 1024, 1); ?> KB &bull; <?php echo date('M d, Y', strtotime($item['created_at'])); ?>
                    </div>

                    <?php if ($is_pdf): ?>
                        <?php if (!empty($item['attached_service_slug'])): ?>
                            <div class="attached-badge" title="Attached to: <?php echo htmlspecialchars($services_map[$item['attached_service_slug']] ?? $item['attached_service_slug']); ?>">
                                <span>🔗</span>
                                <span style="overflow: hidden; text-overflow: ellipsis;"><?php echo htmlspecialchars($services_map[$item['attached_service_slug']] ?? $item['attached_service_slug']); ?></span>
                            </div>
                        <?php else: ?>
                            <div style="font-size: 11px; color: #94a3b8; margin-bottom: 8px; font-style: italic;">
                                Not attached to any service yet
                            </div>
                        <?php endif; ?>

                        <!-- Quick Attach Dropdown -->
                        <form method="POST" action="media.php?tab=pdf" style="margin-bottom: 10px;">
                            <input type="hidden" name="action" value="attach_pdf_service">
                            <input type="hidden" name="media_id" value="<?php echo $item['id']; ?>">
                            <div style="display: flex; gap: 4px;">
                                <select name="service_slug" style="font-size: 11px; padding: 4px 6px; border-radius: 6px; border: 1px solid #cbd5e1; flex: 1;" onchange="this.form.submit()">
                                    <option value="">-- Attach to Service --</option>
                                    <?php foreach ($all_services as $srv): ?>
                                        <option value="<?php echo htmlspecialchars($srv['slug']); ?>" <?php echo ($item['attached_service_slug'] === $srv['slug']) ? 'selected' : ''; ?>>
                                            <?php echo htmlspecialchars($srv['title']); ?>
                                        </option>
                                    <?php endforeach; ?>
                                </select>
                            </div>
                        </form>
                    <?php endif; ?>

                    <div style="margin-top: auto; display: flex; gap: 6px;">
                        <button type="button" class="btn btn-sm btn-secondary" style="flex: 1; font-size: 11.5px; padding: 6px;" onclick="copyToClipboard('<?php echo htmlspecialchars($item['file_path']); ?>', this)">
                            📋 Copy Link
                        </button>
                        <a href="..<?php echo htmlspecialchars($item['file_path']); ?>" target="_blank" download class="btn btn-sm btn-secondary" title="View / Download File" style="padding: 6px 10px; font-size: 11.5px;">
                            👁️
                        </a>
                        <a href="media.php?delete=<?php echo $item['id']; ?>&tab=<?php echo urlencode($active_tab); ?>" class="btn btn-sm btn-danger" onclick="return confirm('Delete this file permanently?');" style="padding: 6px 10px; font-size: 11.5px;">
                            &times;
                        </a>
                    </div>
                </div>
            </div>
        <?php endforeach; ?>
    </div>
<?php endif; ?>

<script>
function copyToClipboard(text, btn) {
    navigator.clipboard.writeText(text).then(function() {
        const orig = btn.innerText;
        btn.innerText = '✔ Copied!';
        btn.style.background = '#dcfce7';
        btn.style.color = '#15803d';
        setTimeout(function() {
            btn.innerText = orig;
            btn.style.background = '';
            btn.style.color = '';
        }, 1500);
    });
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>
