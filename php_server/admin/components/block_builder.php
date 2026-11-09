<?php
/**
 * Modular Page Elements & Block Builder Component
 * Used across admin/pages.php and admin/service-edit.php
 * Expects $current_page_blocks to be an array of block objects (or defaults to []).
 */
$existing_blocks = isset($current_page_blocks) && is_array($current_page_blocks) ? $current_page_blocks : [];
?>

<div class="card" id="modular_blocks_builder_section" style="border: 2px solid #05A5C7; background: #ffffff; box-shadow: 0 10px 30px rgba(5, 165, 199, 0.08); margin-top: 30px; border-radius: 16px;">
    <div class="card-header" style="background: linear-gradient(135deg, #09101f 0%, #0F172A 100%); color: #ffffff; padding: 22px 24px; border-radius: 14px 14px 0 0; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 16px;">
        <div>
            <div style="display: flex; align-items: center; gap: 10px;">
                <span style="font-size: 24px;">🧩</span>
                <div>
                    <h3 style="margin: 0; font-size: 18px; font-weight: 800; color: #ffffff; letter-spacing: -0.01em;">Modular Page Elements & Custom Blocks</h3>
                    <p style="margin: 3px 0 0 0; font-size: 12.5px; color: #94a3b8;">Add, reorder, and fully customize any sections on this page (Headings, Paragraphs, Images, CTAs, Cards, Videos, etc.)</p>
                </div>
            </div>
        </div>
        <div style="display: flex; align-items: center; gap: 8px;">
            <span class="badge" style="background: rgba(5, 165, 199, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.3); padding: 5px 12px; border-radius: 20px; font-weight: 700; font-size: 12px;">
                <span id="blocks_count_badge"><?php echo count($existing_blocks); ?></span> Elements Active
            </span>
        </div>
    </div>

    <!-- Quick Add Toolbar -->
    <div style="background: #f1f5f9; padding: 14px 20px; border-bottom: 1px solid #e2e8f0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px;">
        <span style="font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase; letter-spacing: 0.05em; margin-right: 4px;">+ Add Element:</span>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('heading')" style="background: #ffffff; color: #0284c7; border: 1px solid #bae6fd; font-weight: 600;">🔤 Heading</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('paragraph')" style="background: #ffffff; color: #334155; border: 1px solid #cbd5e1; font-weight: 600;">📄 Text / Paragraph</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('image')" style="background: #ffffff; color: #059669; border: 1px solid #a7f3d0; font-weight: 600;">🖼️ Full Image</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('image_text')" style="background: #ffffff; color: #7c3aed; border: 1px solid #ddd6fe; font-weight: 600;">🌓 Image + Text</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('cta')" style="background: #ffffff; color: #ea580c; border: 1px solid #fed7aa; font-weight: 600;">📣 Call to Action (CTA)</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('cards_grid')" style="background: #ffffff; color: #0284c7; border: 1px solid #bae6fd; font-weight: 600;">🗂️ Cards Grid</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('notice')" style="background: #ffffff; color: #ca8a04; border: 1px solid #fef08a; font-weight: 600;">💡 Callout Box</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('video')" style="background: #ffffff; color: #dc2626; border: 1px solid #fecaca; font-weight: 600;">🎥 Video Embed</button>
        <button type="button" class="btn btn-sm btn-secondary" onclick="addNewBlock('raw_html')" style="background: #ffffff; color: #475569; border: 1px solid #cbd5e1; font-weight: 600;">💻 Custom HTML</button>
    </div>

    <!-- Hidden input to store serialized JSON -->
    <input type="hidden" name="custom_blocks_json" id="custom_blocks_json" value="<?php echo htmlspecialchars(json_encode($existing_blocks, JSON_UNESCAPED_UNICODE)); ?>">

    <!-- Elements Container -->
    <div style="padding: 20px;">
        <div id="blocks_list_container" style="display: flex; flex-direction: column; gap: 16px;">
            <!-- Rendered via JavaScript -->
        </div>

        <!-- Empty State -->
        <div id="blocks_empty_state" style="<?php echo !empty($existing_blocks) ? 'display: none;' : 'display: block;'; ?> text-align: center; padding: 48px 20px; background: #f8fafc; border: 2px dashed #cbd5e1; border-radius: 12px; margin-top: 6px;">
            <div style="font-size: 38px; margin-bottom: 12px;">🧩</div>
            <h4 style="font-size: 16px; font-weight: 700; color: #334155; margin-bottom: 6px;">No Custom Elements Added Yet</h4>
            <p style="font-size: 13px; color: #64748b; max-width: 500px; margin: 0 auto 18px;">Customize this page by adding headings, rich paragraphs, high-converting CTAs, 2-column feature splits, or media embeds using the buttons above.</p>
            <div style="display: flex; justify-content: center; gap: 8px; flex-wrap: wrap;">
                <button type="button" class="btn btn-sm btn-primary" onclick="addNewBlock('heading')">+ Add Heading</button>
                <button type="button" class="btn btn-sm btn-primary" onclick="addNewBlock('cta')">+ Add CTA Banner</button>
                <button type="button" class="btn btn-sm btn-primary" onclick="addNewBlock('image_text')">+ Add Image & Text</button>
            </div>
        </div>
    </div>
</div>

<script>
(function() {
    // Current blocks data
    let blocks = <?php echo json_encode($existing_blocks, JSON_UNESCAPED_UNICODE); ?> || [];
    if (!Array.isArray(blocks)) blocks = [];

    const container = document.getElementById('blocks_list_container');
    const emptyState = document.getElementById('blocks_empty_state');
    const hiddenInput = document.getElementById('custom_blocks_json');
    const countBadge = document.getElementById('blocks_count_badge');

    // Sync state to hidden input
    function syncJSON() {
        hiddenInput.value = JSON.stringify(blocks);
        countBadge.textContent = blocks.length;
        if (blocks.length === 0) {
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
        }
    }

    // Block type metadata
    const typeMeta = {
        heading: { label: 'Heading / Title', icon: '🔤', color: '#0284c7', bg: '#f0f9ff', border: '#bae6fd' },
        paragraph: { label: 'Text / Paragraph', icon: '📄', color: '#334155', bg: '#f8fafc', border: '#cbd5e1' },
        image: { label: 'Full Image', icon: '🖼️', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' },
        image_text: { label: 'Image + Text Split', icon: '🌓', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
        cta: { label: 'Call to Action (CTA)', icon: '📣', color: '#ea580c', bg: '#fff7ed', border: '#fed7aa' },
        cards_grid: { label: 'Cards Grid', icon: '🗂️', color: '#0369a1', bg: '#f0f9ff', border: '#bae6fd' },
        notice: { label: 'Callout / Notice', icon: '💡', color: '#ca8a04', bg: '#fefce8', border: '#fef08a' },
        video: { label: 'Video Embed', icon: '🎥', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
        raw_html: { label: 'Custom HTML', icon: '💻', color: '#475569', bg: '#f8fafc', border: '#cbd5e1' }
    };

    function escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    // Render all blocks
    window.renderModularBlocks = function() {
        container.innerHTML = '';

        blocks.forEach((block, idx) => {
            const meta = typeMeta[block.type] || { label: block.type, icon: '📦', color: '#334155', bg: '#f8fafc', border: '#e2e8f0' };
            const card = document.createElement('div');
            card.className = 'custom-block-item';
            card.style = `background: #ffffff; border: 1px solid ${meta.border}; border-left: 5px solid ${meta.color}; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.04); overflow: hidden; transition: all 0.2s ease;`;

            // Top Header Bar
            let summaryText = '';
            if (block.type === 'heading') summaryText = block.heading || 'Empty Heading';
            else if (block.type === 'paragraph') summaryText = (block.text ? block.text.substring(0, 60) + '...' : 'Empty Paragraph');
            else if (block.type === 'image') summaryText = block.imageAlt || block.imageUrl || 'Image Element';
            else if (block.type === 'image_text') summaryText = block.heading || 'Image + Text Section';
            else if (block.type === 'cta') summaryText = block.title || 'Call to Action Banner';
            else if (block.type === 'cards_grid') summaryText = (block.heading || 'Cards Grid') + ` (${(block.cards || []).length} cards)`;
            else if (block.type === 'notice') summaryText = block.noticeTitle || 'Notice Box';
            else if (block.type === 'video') summaryText = block.heading || block.videoUrl || 'Video Embed';
            else if (block.type === 'raw_html') summaryText = 'Raw HTML / Embed Code';

            const headerHtml = `
                <div style="background: ${meta.bg}; padding: 12px 18px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid ${meta.border}; gap: 10px;">
                    <div style="display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0;">
                        <span style="font-size: 18px;">${meta.icon}</span>
                        <div style="display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0;">
                            <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; color: ${meta.color}; background: #ffffff; padding: 2px 8px; border-radius: 6px; border: 1px solid ${meta.border};">${meta.label}</span>
                            <span style="font-size: 13px; font-weight: 700; color: #1e293b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(summaryText)}</span>
                        </div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 4px;">
                        <button type="button" class="btn btn-sm" onclick="moveBlock(${idx}, -1)" ${idx === 0 ? 'disabled style="opacity: 0.35; cursor: not-allowed;"' : ''} title="Move Up" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 4px 8px; font-size: 11px; border-radius: 6px;">▲ Up</button>
                        <button type="button" class="btn btn-sm" onclick="moveBlock(${idx}, 1)" ${idx === blocks.length - 1 ? 'disabled style="opacity: 0.35; cursor: not-allowed;"' : ''} title="Move Down" style="background: #ffffff; border: 1px solid #cbd5e1; padding: 4px 8px; font-size: 11px; border-radius: 6px;">▼ Down</button>
                        <button type="button" class="btn btn-sm btn-danger" onclick="deleteBlock(${idx})" title="Delete Element" style="padding: 4px 10px; font-size: 11px; border-radius: 6px;">🗑️ Delete</button>
                    </div>
                </div>
            `;

            // Body Fields Form
            let bodyHtml = `<div style="padding: 18px;">`;

            // 1. HEADING
            if (block.type === 'heading') {
                bodyHtml += `
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 14px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Eyebrow Badge (Optional)</label>
                            <input type="text" value="${escapeHtml(block.badge || '')}" oninput="updateBlockField(${idx}, 'badge', this.value)" placeholder="e.g. SPECIAL ANNOUNCEMENT" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Heading Level</label>
                            <select onchange="updateBlockField(${idx}, 'level', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                                <option value="h1" ${block.level === 'h1' ? 'selected' : ''}>H1 - Primary Main Heading</option>
                                <option value="h2" ${(block.level || 'h2') === 'h2' ? 'selected' : ''}>H2 - Major Section Heading</option>
                                <option value="h3" ${block.level === 'h3' ? 'selected' : ''}>H3 - Subsection Title</option>
                                <option value="h4" ${block.level === 'h4' ? 'selected' : ''}>H4 - Small Heading</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Alignment</label>
                            <select onchange="updateBlockField(${idx}, 'alignment', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                                <option value="left" ${block.alignment === 'left' ? 'selected' : ''}>Left Align</option>
                                <option value="center" ${(block.alignment || 'center') === 'center' ? 'selected' : ''}>Center Align</option>
                                <option value="right" ${block.alignment === 'right' ? 'selected' : ''}>Right Align</option>
                            </select>
                        </div>
                    </div>
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Heading Title <span style="color: red;">*</span></label>
                        <input type="text" value="${escapeHtml(block.heading || '')}" oninput="updateBlockField(${idx}, 'heading', this.value)" placeholder="e.g. Transform Your Business with Government Grants" required style="width: 100%; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-weight: 600;">
                    </div>
                    <div>
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Subtitle / Lead Description (Optional)</label>
                        <textarea rows="2" oninput="updateBlockField(${idx}, 'subtitle', this.value)" placeholder="Additional supporting context or explanatory text..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">${escapeHtml(block.subtitle || '')}</textarea>
                    </div>
                `;
            }

            // 2. PARAGRAPH
            else if (block.type === 'paragraph') {
                bodyHtml += `
                    <div style="margin-bottom: 12px; display: flex; align-items: center; justify-content: space-between;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700; margin: 0;">Body Text Content</label>
                        <label style="font-size: 12px; color: #475569; display: flex; align-items: center; gap: 6px; cursor: pointer;">
                            <input type="checkbox" ${block.lead ? 'checked' : ''} onchange="updateBlockField(${idx}, 'lead', this.checked)">
                            <span>Highlight as Lead Paragraph (larger font size)</span>
                        </label>
                    </div>
                    <textarea rows="4" oninput="updateBlockField(${idx}, 'text', this.value)" placeholder="Write your body paragraph here. Line breaks are preserved automatically..." style="width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; line-height: 1.5;">${escapeHtml(block.text || '')}</textarea>
                `;
            }

            // 3. IMAGE
            else if (block.type === 'image') {
                bodyHtml += `
                    <div style="display: grid; grid-template-columns: 2fr 1fr; gap: 14px; margin-bottom: 14px;">
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                <label class="form-label" style="font-size: 12px; font-weight: 700; margin: 0;">Image URL <span style="color: red;">*</span></label>
                                <button type="button" class="btn btn-sm btn-outline" onclick="openImagePickerModal('block_img_${idx}', 'block_preview_${idx}'); window._activeBlockIdx = ${idx};" style="padding: 2px 8px; font-size: 11px;">🖼️ Pick / Upload Image</button>
                            </div>
                            <input type="text" id="block_img_${idx}" value="${escapeHtml(block.imageUrl || '')}" oninput="updateBlockField(${idx}, 'imageUrl', this.value); const prev = document.getElementById('block_preview_${idx}'); if (prev) { prev.src = this.value; prev.style.display = this.value ? 'block' : 'none'; }" placeholder="https://... or /uploads/..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Aspect Ratio</label>
                            <select onchange="updateBlockField(${idx}, 'aspectRatio', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                                <option value="16/9" ${(block.aspectRatio || '16/9') === '16/9' ? 'selected' : ''}>16:9 (Landscape)</option>
                                <option value="21/9" ${block.aspectRatio === '21/9' ? 'selected' : ''}>21:9 (Wide Panoramic Banner)</option>
                                <option value="4/3" ${block.aspectRatio === '4/3' ? 'selected' : ''}>4:3 (Classic Box)</option>
                                <option value="auto" ${block.aspectRatio === 'auto' ? 'selected' : ''}>Auto (Original Dimensions)</option>
                            </select>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 12px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Alt Text (SEO & Accessibility)</label>
                            <input type="text" value="${escapeHtml(block.imageAlt || '')}" oninput="updateBlockField(${idx}, 'imageAlt', this.value)" placeholder="Brief description of the image" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Caption (Optional)</label>
                            <input type="text" value="${escapeHtml(block.caption || '')}" oninput="updateBlockField(${idx}, 'caption', this.value)" placeholder="Caption displayed beneath image" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                    </div>
                    <div style="margin-top: 10px; padding: 10px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; display: ${block.imageUrl ? 'flex' : 'none'}; align-items: center; gap: 12px;">
                        <img id="block_preview_${idx}" src="${escapeHtml(block.imageUrl || '')}" style="width: 80px; height: 50px; object-fit: cover; border-radius: 6px; border: 1px solid #cbd5e1;" onerror="this.style.display='none'">
                        <span style="font-size: 11.5px; color: #64748b;">Image Preview</span>
                    </div>
                `;
            }

            // 4. IMAGE + TEXT SPLIT
            else if (block.type === 'image_text') {
                bodyHtml += `
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Layout Split</label>
                            <select onchange="updateBlockField(${idx}, 'imagePosition', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                                <option value="left" ${(block.imagePosition || 'left') === 'left' ? 'selected' : ''}>Image on Left, Text on Right</option>
                                <option value="right" ${block.imagePosition === 'right' ? 'selected' : ''}>Text on Left, Image on Right</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Eyebrow Badge (Optional)</label>
                            <input type="text" value="${escapeHtml(block.badge || '')}" oninput="updateBlockField(${idx}, 'badge', this.value)" placeholder="e.g. HOW WE ASSIST" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Heading Title <span style="color: red;">*</span></label>
                            <input type="text" value="${escapeHtml(block.heading || '')}" oninput="updateBlockField(${idx}, 'heading', this.value)" placeholder="e.g. End-to-End Application Guidance" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-weight: 600;">
                        </div>
                        <div>
                            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                                <label class="form-label" style="font-size: 12px; font-weight: 700; margin: 0;">Image URL <span style="color: red;">*</span></label>
                                <button type="button" class="btn btn-sm btn-outline" onclick="openImagePickerModal('block_img_${idx}', 'block_preview_${idx}'); window._activeBlockIdx = ${idx};" style="padding: 2px 8px; font-size: 11px;">🖼️ Pick / Upload</button>
                            </div>
                            <input type="text" id="block_img_${idx}" value="${escapeHtml(block.imageUrl || '')}" oninput="updateBlockField(${idx}, 'imageUrl', this.value)" placeholder="https://..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                    </div>
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Body Paragraph Content</label>
                        <textarea rows="3" oninput="updateBlockField(${idx}, 'text', this.value)" placeholder="Elaborate on the service or advantage..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">${escapeHtml(block.text || '')}</textarea>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Button Text (Optional)</label>
                            <input type="text" value="${escapeHtml(block.btnText || '')}" oninput="updateBlockField(${idx}, 'btnText', this.value)" placeholder="e.g. Apply Now or Speak to Expert" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Button Link Action</label>
                            <input type="text" value="${escapeHtml(block.btnLink || '/contact')}" oninput="updateBlockField(${idx}, 'btnLink', this.value)" placeholder="/contact or apply-modal" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                            <div style="font-size: 11px; color: #0284c7; margin-top: 4px;">Tip: Enter <code>apply-modal</code> to open the instant Lead Form popup!</div>
                        </div>
                    </div>
                `;
            }

            // 5. CTA BLOCK
            else if (block.type === 'cta') {
                bodyHtml += `
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Eyebrow Badge (Optional)</label>
                        <input type="text" value="${escapeHtml(block.badge || '')}" oninput="updateBlockField(${idx}, 'badge', this.value)" placeholder="e.g. LIMITED SLOTS PER COHORT" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                    </div>
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">CTA Main Heading <span style="color: red;">*</span></label>
                        <input type="text" value="${escapeHtml(block.title || '')}" oninput="updateBlockField(${idx}, 'title', this.value)" placeholder="e.g. Ready to Elevate Your Startup's Trajectory?" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-weight: 700;">
                    </div>
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">CTA Subtitle / Description</label>
                        <textarea rows="2" oninput="updateBlockField(${idx}, 'description', this.value)" placeholder="Compelling call to take action..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">${escapeHtml(block.description || '')}</textarea>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Primary Button Text</label>
                            <input type="text" value="${escapeHtml(block.primaryBtnText || 'Book Consultation')}" oninput="updateBlockField(${idx}, 'primaryBtnText', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Primary Button Link (or <code>apply-modal</code>)</label>
                            <input type="text" value="${escapeHtml(block.primaryBtnLink || '/contact')}" oninput="updateBlockField(${idx}, 'primaryBtnLink', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Secondary Button Text (Optional)</label>
                            <input type="text" value="${escapeHtml(block.secondaryBtnText || '')}" oninput="updateBlockField(${idx}, 'secondaryBtnText', this.value)" placeholder="e.g. Check Grant Eligibility" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Secondary Button Link</label>
                            <input type="text" value="${escapeHtml(block.secondaryBtnLink || '/eligibility')}" oninput="updateBlockField(${idx}, 'secondaryBtnLink', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                    </div>
                `;
            }

            // 6. CARDS GRID
            else if (block.type === 'cards_grid') {
                const cards = Array.isArray(block.cards) ? block.cards : [];
                let cardsHtml = '';

                cards.forEach((c, cIdx) => {
                    cardsHtml += `
                        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; position: relative;">
                            <button type="button" class="btn btn-sm btn-danger" onclick="removeCardFromGrid(${idx}, ${cIdx})" style="position: absolute; top: 10px; right: 10px; padding: 2px 7px; font-size: 11px;">&times;</button>
                            <div style="font-weight: 700; font-size: 12px; color: #0284c7; margin-bottom: 10px;">Card #${cIdx + 1}</div>
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 8px;">
                                <div>
                                    <label class="form-label" style="font-size: 11px;">Card Title</label>
                                    <input type="text" value="${escapeHtml(c.title || '')}" oninput="updateGridCardField(${idx}, ${cIdx}, 'title', this.value)" placeholder="Title" style="width: 100%; padding: 6px 10px; font-size: 12px; border: 1px solid #cbd5e1; border-radius: 6px;">
                                </div>
                                <div>
                                    <label class="form-label" style="font-size: 11px;">Badge (Optional)</label>
                                    <input type="text" value="${escapeHtml(c.badge || '')}" oninput="updateGridCardField(${idx}, ${cIdx}, 'badge', this.value)" placeholder="e.g. Popular" style="width: 100%; padding: 6px 10px; font-size: 12px; border: 1px solid #cbd5e1; border-radius: 6px;">
                                </div>
                            </div>
                            <div style="margin-bottom: 8px;">
                                <label class="form-label" style="font-size: 11px;">Description</label>
                                <textarea rows="2" oninput="updateGridCardField(${idx}, ${cIdx}, 'description', this.value)" placeholder="Card description..." style="width: 100%; padding: 6px 10px; font-size: 12px; border: 1px solid #cbd5e1; border-radius: 6px;">${escapeHtml(c.description || '')}</textarea>
                            </div>
                            <div>
                                <label class="form-label" style="font-size: 11px;">Link URL (Optional)</label>
                                <input type="text" value="${escapeHtml(c.link || '')}" oninput="updateGridCardField(${idx}, ${cIdx}, 'link', this.value)" placeholder="/services or https://..." style="width: 100%; padding: 6px 10px; font-size: 12px; border: 1px solid #cbd5e1; border-radius: 6px;">
                            </div>
                        </div>
                    `;
                });

                bodyHtml += `
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 14px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Section Heading</label>
                            <input type="text" value="${escapeHtml(block.heading || '')}" oninput="updateBlockField(${idx}, 'heading', this.value)" placeholder="e.g. Key Core Highlights" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Eyebrow Badge</label>
                            <input type="text" value="${escapeHtml(block.badge || '')}" oninput="updateBlockField(${idx}, 'badge', this.value)" placeholder="e.g. ADVANTAGES" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Grid Columns</label>
                            <select onchange="updateBlockField(${idx}, 'gridColumns', parseInt(this.value))" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                                <option value="2" ${block.gridColumns === 2 ? 'selected' : ''}>2 Columns</option>
                                <option value="3" ${(block.gridColumns || 3) === 3 ? 'selected' : ''}>3 Columns</option>
                                <option value="4" ${block.gridColumns === 4 ? 'selected' : ''}>4 Columns</option>
                            </select>
                        </div>
                    </div>
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Subtitle (Optional)</label>
                        <input type="text" value="${escapeHtml(block.subtitle || '')}" oninput="updateBlockField(${idx}, 'subtitle', this.value)" placeholder="Brief section description" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                    </div>
                    
                    <div style="border-top: 1px solid #e2e8f0; padding-top: 14px; margin-top: 14px;">
                        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                            <span style="font-size: 13px; font-weight: 700; color: #334155;">Cards List (${cards.length})</span>
                            <button type="button" class="btn btn-sm btn-secondary" onclick="addCardToGrid(${idx})" style="font-size: 11.5px; padding: 4px 10px;">+ Add Card</button>
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 12px;">
                            ${cardsHtml || '<div style="font-size: 12px; color: #94a3b8; font-style: italic;">No cards yet. Click "+ Add Card" above to add cards to this grid.</div>'}
                        </div>
                    </div>
                `;
            }

            // 7. NOTICE
            else if (block.type === 'notice') {
                bodyHtml += `
                    <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 14px; margin-bottom: 14px;">
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Notice Style</label>
                            <select onchange="updateBlockField(${idx}, 'noticeType', this.value)" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                                <option value="info" ${(block.noticeType || 'info') === 'info' ? 'selected' : ''}>ℹ️ Info (Sky Blue)</option>
                                <option value="success" ${block.noticeType === 'success' ? 'selected' : ''}>✅ Success / Guarantee (Emerald)</option>
                                <option value="warning" ${block.noticeType === 'warning' ? 'selected' : ''}>⚠️ Warning / Alert (Amber)</option>
                                <option value="tip" ${block.noticeType === 'tip' ? 'selected' : ''}>💡 Pro-Tip / Advice (Purple)</option>
                            </select>
                        </div>
                        <div>
                            <label class="form-label" style="font-size: 12px; font-weight: 700;">Notice Title</label>
                            <input type="text" value="${escapeHtml(block.noticeTitle || '')}" oninput="updateBlockField(${idx}, 'noticeTitle', this.value)" placeholder="e.g. Official Scheme Deadline or Compliance Requirement" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-weight: 600;">
                        </div>
                    </div>
                    <div>
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Message Content</label>
                        <textarea rows="2" oninput="updateBlockField(${idx}, 'noticeMessage', this.value)" placeholder="Enter the highlight message or advisory warning..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">${escapeHtml(block.noticeMessage || '')}</textarea>
                    </div>
                `;
            }

            // 8. VIDEO
            else if (block.type === 'video') {
                bodyHtml += `
                    <div style="margin-bottom: 14px;">
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Video Heading (Optional)</label>
                        <input type="text" value="${escapeHtml(block.heading || '')}" oninput="updateBlockField(${idx}, 'heading', this.value)" placeholder="e.g. Watch How We Helped Startup Founders Secure Grants" style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                    </div>
                    <div>
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Video URL <span style="color: red;">*</span></label>
                        <input type="text" value="${escapeHtml(block.videoUrl || '')}" oninput="updateBlockField(${idx}, 'videoUrl', this.value)" placeholder="https://www.youtube.com/watch?v=... or https://youtube.com/shorts/..." style="width: 100%; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">
                        <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Supports standard YouTube videos, YouTube Shorts, and Vimeo links. We automatically convert them into responsive 16:9 embeds.</div>
                    </div>
                `;
            }

            // 9. RAW HTML
            else if (block.type === 'raw_html') {
                bodyHtml += `
                    <div>
                        <label class="form-label" style="font-size: 12px; font-weight: 700;">Custom HTML / Embed Code</label>
                        <textarea rows="5" oninput="updateBlockField(${idx}, 'htmlContent', this.value)" placeholder="<div>...</div> or <iframe>...</iframe>" style="width: 100%; font-family: monospace; font-size: 12px; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px;">${escapeHtml(block.htmlContent || '')}</textarea>
                        <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Supports custom widgets, calculators, Google Forms, or external script embeds.</div>
                    </div>
                `;
            }

            bodyHtml += `</div>`;
            card.innerHTML = headerHtml + bodyHtml;
            container.appendChild(card);
        });

        syncJSON();
    };

    // Add a new block
    window.addNewBlock = function(type) {
        const id = 'block_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
        let newBlock = { id, type };

        if (type === 'heading') {
            newBlock.heading = 'New Section Title';
            newBlock.level = 'h2';
            newBlock.alignment = 'center';
            newBlock.badge = '';
            newBlock.subtitle = '';
        } else if (type === 'paragraph') {
            newBlock.text = 'Enter your custom paragraph text here...';
            newBlock.lead = false;
        } else if (type === 'image') {
            newBlock.imageUrl = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80';
            newBlock.imageAlt = 'Feature Image';
            newBlock.aspectRatio = '16/9';
            newBlock.caption = '';
        } else if (type === 'image_text') {
            newBlock.imagePosition = 'left';
            newBlock.heading = 'Strategic Advisory That Delivers Real Results';
            newBlock.text = 'We work directly with founders and business owners to prepare documentation, fulfill scheme requirements, and navigate approvals seamlessly.';
            newBlock.imageUrl = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80';
            newBlock.badge = 'WHY CHOOSE US';
            newBlock.btnText = 'Apply for Assistance';
            newBlock.btnLink = 'apply-modal';
        } else if (type === 'cta') {
            newBlock.badge = 'FAST-TRACK YOUR GROWTH';
            newBlock.title = 'Ready to Take Your Venture to the Next Level?';
            newBlock.description = 'Connect with our senior advisory team to unlock grants, seed funding, and corporate transformation.';
            newBlock.primaryBtnText = 'Book Consultation';
            newBlock.primaryBtnLink = 'apply-modal';
            newBlock.secondaryBtnText = 'Check Grant Eligibility';
            newBlock.secondaryBtnLink = '/eligibility';
        } else if (type === 'cards_grid') {
            newBlock.heading = 'Key Strategic Pillars';
            newBlock.subtitle = 'Everything your startup needs to accelerate grant approvals and compliance.';
            newBlock.badge = 'HIGHLIGHTS';
            newBlock.gridColumns = 3;
            newBlock.cards = [
                { title: 'Grant Navigation', description: 'Step-by-step guidance on government incentives and subsidy filings.', badge: 'Seed Fund', link: '/services' },
                { title: 'Compliance Ready', description: 'Thorough verification of MSME, Startup India, and GST standards.', badge: 'Verified', link: '/services' },
                { title: 'Investor Pitch Decks', description: 'Bespoke pitch decks and financial projections reviewed by analysts.', badge: 'Funding', link: '/services' }
            ];
        } else if (type === 'notice') {
            newBlock.noticeType = 'info';
            newBlock.noticeTitle = 'Important Advisory Information';
            newBlock.noticeMessage = 'Please verify all corporate identification numbers and bank account details prior to scheme submission.';
        } else if (type === 'video') {
            newBlock.heading = 'Watch Our Founder Briefing';
            newBlock.videoUrl = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';
        } else if (type === 'raw_html') {
            newBlock.htmlContent = '<div class="p-6 bg-slate-50 rounded-2xl text-center text-slate-700">Custom embed block</div>';
        }

        blocks.push(newBlock);
        window.renderModularBlocks();

        // Scroll to new element
        setTimeout(() => {
            const items = container.querySelectorAll('.custom-block-item');
            if (items.length > 0) {
                items[items.length - 1].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 80);
    };

    // Update single field
    window.updateBlockField = function(idx, field, value) {
        if (blocks[idx]) {
            blocks[idx][field] = value;
            syncJSON();
        }
    };

    // Move block
    window.moveBlock = function(idx, dir) {
        const target = idx + dir;
        if (target < 0 || target >= blocks.length) return;
        const temp = blocks[idx];
        blocks[idx] = blocks[target];
        blocks[target] = temp;
        window.renderModularBlocks();
    };

    // Delete block
    window.deleteBlock = function(idx) {
        if (confirm('Are you sure you want to remove this modular element?')) {
            blocks.splice(idx, 1);
            window.renderModularBlocks();
        }
    };

    // Grid card helpers
    window.addCardToGrid = function(blockIdx) {
        if (!blocks[blockIdx]) return;
        if (!Array.isArray(blocks[blockIdx].cards)) blocks[blockIdx].cards = [];
        blocks[blockIdx].cards.push({
            title: 'New Feature or Pillar',
            description: 'Provide a concise overview of this key highlight.',
            badge: '',
            link: '/services'
        });
        window.renderModularBlocks();
    };

    window.removeCardFromGrid = function(blockIdx, cardIdx) {
        if (!blocks[blockIdx] || !blocks[blockIdx].cards) return;
        blocks[blockIdx].cards.splice(cardIdx, 1);
        window.renderModularBlocks();
    };

    window.updateGridCardField = function(blockIdx, cardIdx, field, value) {
        if (!blocks[blockIdx] || !blocks[blockIdx].cards || !blocks[blockIdx].cards[cardIdx]) return;
        blocks[blockIdx].cards[cardIdx][field] = value;
        syncJSON();
    };

    // Sync on any containing form submission
    const parentForm = container.closest('form');
    if (parentForm) {
        parentForm.addEventListener('submit', function() {
            syncJSON();
        });
    }

    // Initial render
    window.renderModularBlocks();
})();
</script>

