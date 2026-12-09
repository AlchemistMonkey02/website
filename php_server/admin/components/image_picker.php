<?php
/**
 * VenturesNodes CMS - Universal Image Picker Component & Modal
 * Allows uploading from computer, selecting from Media Library, previewing, and editing image URLs
 */

if (!function_exists('render_image_picker')) {
    function render_image_picker($name, $label, $current_value = '', $options = []) {
        $id = preg_replace('/[^a-zA-Z0-9_]/', '_', $name);
        $placeholder = $options['placeholder'] ?? 'https://... or /uploads/...';
        $hint = $options['hint'] ?? '';
        $aspect = $options['aspect'] ?? 'video'; // video, square, auto
        $val = trim($current_value ?? '');
        $has_image = !empty($val);

        $preview_w = ($aspect === 'square') ? '80px' : '120px';
        $preview_h = ($aspect === 'square') ? '80px' : '75px';

        ob_start();
        ?>
        <div class="form-group image-picker-wrapper" style="grid-column: 1 / -1; margin-bottom: 20px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;">
                <label class="form-label" style="margin: 0; font-weight: 700; color: #0E173C; font-size: 13.5px;">
                    <?php echo htmlspecialchars($label); ?>
                </label>
                <?php if (!empty($hint)): ?>
                    <span style="font-size: 11.5px; color: #64748b;"><?php echo htmlspecialchars($hint); ?></span>
                <?php endif; ?>
            </div>

            <div style="display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; border: 1.5px dashed #cbd5e1; border-radius: 12px; padding: 14px; flex-wrap: wrap;">
                <!-- Thumbnail Preview Container -->
                <div style="width: <?php echo $preview_w; ?>; height: <?php echo $preview_h; ?>; border-radius: 8px; overflow: hidden; background: #e2e8f0; border: 1px solid #cbd5e1; flex-shrink: 0; display: flex; align-items: center; justify-content: center; position: relative;">
                    <img id="img_preview_<?php echo $id; ?>" 
                         src="<?php echo htmlspecialchars($val ?: '/logo.png'); ?>" 
                         alt="Preview" 
                         style="width: 100%; height: 100%; object-fit: cover; display: <?php echo $has_image ? 'block' : 'none'; ?>;" 
                         onerror="this.style.display='none'; document.getElementById('img_placeholder_<?php echo $id; ?>').style.display='flex';">
                    
                    <div id="img_placeholder_<?php echo $id; ?>" 
                         style="display: <?php echo $has_image ? 'none' : 'flex'; ?>; flex-direction: column; align-items: center; justify-content: center; color: #94a3b8; font-size: 11px; text-align: center; padding: 4px;">
                        <span style="font-size: 20px; line-height: 1;">🖼️</span>
                        <span>No image</span>
                    </div>
                </div>

                <!-- Input & Action Controls -->
                <div style="flex: 1; min-width: 260px;">
                    <div style="display: flex; gap: 8px; margin-bottom: 10px;">
                        <input type="text" 
                               name="<?php echo htmlspecialchars($name); ?>" 
                               id="img_input_<?php echo $id; ?>" 
                               value="<?php echo htmlspecialchars($val); ?>" 
                               class="form-control" 
                               placeholder="<?php echo htmlspecialchars($placeholder); ?>" 
                               oninput="syncImagePreview('img_input_<?php echo $id; ?>', 'img_preview_<?php echo $id; ?>', 'img_placeholder_<?php echo $id; ?>')" 
                               style="font-size: 13px; font-weight: 500;">

                        <button type="button" 
                                class="btn btn-outline" 
                                onclick="clearImagePickerField('img_input_<?php echo $id; ?>', 'img_preview_<?php echo $id; ?>', 'img_placeholder_<?php echo $id; ?>')" 
                                title="Clear Image" 
                                style="padding: 0 12px; font-size: 13px; color: #dc2626; border-color: #cbd5e1; background: #ffffff;">
                            &times;
                        </button>
                    </div>

                    <!-- Upload & Pick Buttons -->
                    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                        <label class="btn btn-sm btn-primary" style="margin: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size: 12px; padding: 7px 14px;">
                            <span>⬆ Upload from Computer</span>
                            <input type="file" 
                                   accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif" 
                                   style="display: none;" 
                                   onchange="uploadImageInline(this, 'img_input_<?php echo $id; ?>', 'img_preview_<?php echo $id; ?>', 'img_placeholder_<?php echo $id; ?>')">
                        </label>

                        <button type="button" 
                                class="btn btn-sm btn-secondary" 
                                onclick="openImagePickerModal('img_input_<?php echo $id; ?>', 'img_preview_<?php echo $id; ?>', 'img_placeholder_<?php echo $id; ?>')" 
                                style="display: inline-flex; align-items: center; gap: 6px; font-size: 12px; padding: 7px 14px;">
                            <span>🖼️ Choose from Media Library</span>
                        </button>

                        <span id="img_upload_status_<?php echo $id; ?>" style="font-size: 12px; color: #0284c7; font-weight: 600; display: none; align-items: center;">
                            Uploading...
                        </span>
                    </div>
                </div>
            </div>
        </div>
        <?php
        return ob_get_clean();
    }
}
?>

<!-- Global Image Picker Modal (Rendered Once in DOM) -->
<div id="image_picker_modal" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(5px); z-index: 99999; align-items: center; justify-content: center; padding: 20px;">
    <div style="background: #ffffff; border-radius: 18px; width: 100%; max-width: 850px; max-height: 85vh; display: flex; flex-direction: column; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35); overflow: hidden; border: 1px solid #e2e8f0;">
        <!-- Modal Header -->
        <div style="padding: 18px 24px; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; background: #0E173C; color: #ffffff;">
            <div style="display: flex; align-items: center; gap: 10px;">
                <div style="width: 32px; height: 32px; border-radius: 8px; background: rgba(255,255,255,0.15); display: flex; align-items: center; justify-content: center; font-size: 18px;">
                    🖼️
                </div>
                <div>
                    <h3 style="margin: 0; font-size: 16px; font-weight: 800; color: #ffffff;">Website Media &amp; Image Library</h3>
                    <p style="margin: 2px 0 0 0; font-size: 11.5px; color: rgba(255,255,255,0.75);">Select any existing image or upload a new one directly</p>
                </div>
            </div>
            <button type="button" onclick="closeImagePickerModal()" style="background: none; border: none; font-size: 24px; color: rgba(255,255,255,0.8); cursor: pointer; line-height: 1;">&times;</button>
        </div>

        <!-- Search & Filter Bar -->
        <div style="padding: 14px 24px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; gap: 14px; flex-wrap: wrap;">
            <div style="position: relative; flex: 1; min-width: 240px;">
                <input type="text" id="modal_image_search" placeholder="Search images by name or title..." oninput="filterModalImages()" class="form-control" style="font-size: 13px; padding-left: 32px; margin: 0;">
                <span style="position: absolute; left: 10px; top: 50%; transform: translateY(-50%); font-size: 14px; color: #94a3b8;">🔍</span>
            </div>

            <!-- Upload within modal -->
            <label class="btn btn-sm btn-primary" style="margin: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; padding: 8px 16px;">
                <span>⬆ Upload New Image</span>
                <input type="file" accept="image/jpeg,image/png,image/webp,image/svg+xml,image/gif" style="display: none;" onchange="uploadImageFromModal(this)">
            </label>
        </div>

        <!-- Image Gallery Grid -->
        <div id="modal_image_grid" style="flex: 1; overflow-y: auto; padding: 20px 24px; display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 16px; background: #f8fafc; min-height: 300px;">
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px; color: #64748b;">
                Loading media library...
            </div>
        </div>

        <!-- Modal Footer -->
        <div style="padding: 14px 24px; border-top: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; background: #ffffff;">
            <span id="modal_image_count" style="font-size: 12px; color: #64748b; font-weight: 600;">0 images available</span>
            <button type="button" class="btn btn-secondary" onclick="closeImagePickerModal()" style="font-size: 12.5px; padding: 8px 18px;">Close</button>
        </div>
    </div>
</div>

<script>
// Image Picker Engine
let currentTargetInputId = null;
let currentTargetPreviewId = null;
let currentTargetPlaceholderId = null;
let cachedLibraryImages = [];

function syncImagePreview(inputId, previewId, placeholderId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    const placeholder = document.getElementById(placeholderId);
    if (!input || !preview) return;

    const val = input.value.trim();
    if (val) {
        preview.src = val;
        preview.style.display = 'block';
        if (placeholder) placeholder.style.display = 'none';
    } else {
        preview.style.display = 'none';
        if (placeholder) placeholder.style.display = 'flex';
    }
}

function clearImagePickerField(inputId, previewId, placeholderId) {
    const input = document.getElementById(inputId);
    if (input) {
        input.value = '';
        syncImagePreview(inputId, previewId, placeholderId);
    }
}

function uploadImageInline(fileInput, targetInputId, previewImgId, placeholderId) {
    if (!fileInput.files || !fileInput.files[0]) return;
    const file = fileInput.files[0];
    const statusEl = document.getElementById(targetInputId.replace('img_input_', 'img_upload_status_'));
    if (statusEl) {
        statusEl.style.display = 'inline-flex';
        statusEl.innerText = 'Uploading...';
    }

    const formData = new FormData();
    formData.append('image', file);
    formData.append('title', file.name.replace(/\.[^/.]+$/, ""));

    fetch('../api/media-images.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (statusEl) statusEl.style.display = 'none';
        if (data.success && data.file_path) {
            const input = document.getElementById(targetInputId);
            if (input) {
                input.value = data.file_path;
                syncImagePreview(targetInputId, previewImgId, placeholderId);
            }
        } else {
            alert('Upload error: ' + (data.message || 'Unknown error'));
        }
    })
    .catch(err => {
        if (statusEl) statusEl.style.display = 'none';
        alert('Network error while uploading image. Please check permissions.');
    });
}

function openImagePickerModal(targetInputId, previewImgId, placeholderId) {
    currentTargetInputId = targetInputId;
    currentTargetPreviewId = previewImgId;
    currentTargetPlaceholderId = placeholderId;

    const modal = document.getElementById('image_picker_modal');
    if (modal) modal.style.display = 'flex';

    loadMediaLibraryImages();
}

function closeImagePickerModal() {
    const modal = document.getElementById('image_picker_modal');
    if (modal) modal.style.display = 'none';
}

function loadMediaLibraryImages() {
    const grid = document.getElementById('modal_image_grid');
    const countEl = document.getElementById('modal_image_count');

    fetch('../api/media-images.php', { credentials: 'same-origin' })
        .then(res => res.json())
        .then(data => {
            if (data.success && data.images) {
                cachedLibraryImages = data.images;
                renderModalGrid(cachedLibraryImages);
                if (countEl) countEl.innerText = cachedLibraryImages.length + ' images available in library';
            } else {
                grid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #ef4444;">Failed to load media images.</div>';
            }
        })
        .catch(() => {
            grid.innerHTML = '<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: #ef4444;">Error connecting to media library API.</div>';
        });
}

function renderModalGrid(images) {
    const grid = document.getElementById('modal_image_grid');
    grid.innerHTML = '';

    if (images.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 50px 20px;">
                <div style="font-size: 36px; margin-bottom: 8px;">📷</div>
                <div style="font-weight: 700; color: #334155; margin-bottom: 4px;">No Images Found</div>
                <p style="font-size: 12px; color: #64748b;">Upload a new image using the button above.</p>
            </div>
        `;
        return;
    }

    images.forEach(img => {
        const card = document.createElement('div');
        card.style = 'background: #ffffff; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; display: flex; flex-direction: column; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 1px 3px rgba(0,0,0,0.05);';
        card.onmouseenter = () => { card.style.transform = 'translateY(-2px)'; card.style.boxShadow = '0 8px 16px rgba(0,0,0,0.08)'; card.style.borderColor = '#008EA7'; };
        card.onmouseleave = () => { card.style.transform = 'none'; card.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)'; card.style.borderColor = '#e2e8f0'; };

        const title = img.document_title || img.original_name || img.filename;
        const src = img.file_path.startsWith('/') ? '..' + img.file_path : img.file_path;

        card.innerHTML = `
            <div style="width: 100%; aspect-ratio: 16/10; background: #f1f5f9; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                <img src="${src}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='/logo.png';">
            </div>
            <div style="padding: 10px; flex: 1; display: flex; flex-direction: column; justify-content: space-between;">
                <div style="font-size: 11.5px; font-weight: 700; color: #0E173C; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 8px;" title="${title}">
                    ${title}
                </div>
                <button type="button" class="btn btn-sm btn-primary" onclick="selectImage('${img.file_path}')" style="width: 100%; padding: 4px 8px; font-size: 11px;">
                    Select Image
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function selectImage(filePath) {
    if (currentTargetInputId) {
        const input = document.getElementById(currentTargetInputId);
        if (input) {
            input.value = filePath;
            syncImagePreview(currentTargetInputId, currentTargetPreviewId, currentTargetPlaceholderId);
            input.dispatchEvent(new Event('input', { bubbles: true }));
        }
    }
    if (typeof window._activeBlockIdx === 'number' && typeof updateBlockField === 'function') {
        updateBlockField(window._activeBlockIdx, 'imageUrl', filePath);
        window._activeBlockIdx = null;
    }
    closeImagePickerModal();
}

function filterModalImages() {
    const q = (document.getElementById('modal_image_search')?.value || '').toLowerCase().trim();
    if (!q) {
        renderModalGrid(cachedLibraryImages);
        return;
    }
    const filtered = cachedLibraryImages.filter(img => {
        const title = (img.document_title || img.original_name || img.filename || '').toLowerCase();
        return title.includes(q);
    });
    renderModalGrid(filtered);
}

function uploadImageFromModal(fileInput) {
    if (!fileInput.files || !fileInput.files[0]) return;
    const file = fileInput.files[0];

    const formData = new FormData();
    formData.append('image', file);
    formData.append('title', file.name.replace(/\.[^/.]+$/, ""));

    fetch('../api/media-images.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        if (data.success && data.file_path) {
            // Automatically select uploaded image
            selectImage(data.file_path);
        } else {
            alert('Upload error: ' + (data.message || 'Unknown error'));
        }
    })
    .catch(() => {
        alert('Network error while uploading image.');
    });
}
</script>
