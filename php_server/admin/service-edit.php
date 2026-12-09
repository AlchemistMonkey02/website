<?php
$page_title = "Edit Service";
require_once __DIR__ . '/header.php';
require_permission('services');

$id = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$service = null;

if ($id > 0) {
    $stmt = $db->prepare("SELECT * FROM services WHERE id = ?");
    $stmt->execute([$id]);
    $service = $stmt->fetch();
    if (!$service) {
        set_flash_message('danger', 'Service not found.');
        header("Location: services.php");
        exit;
    }
    $page_title = "Edit Service: " . $service['title'];
} else {
    $page_title = "Add New Service";
}

// Handle Form Submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $slug = trim($_POST['slug'] ?? '');
    $slug = preg_replace('/[^a-z0-9\-_]/', '', strtolower(str_replace(' ', '-', $slug)));
    
    $title = trim($_POST['title'] ?? '');
    $subtitle = trim($_POST['subtitle'] ?? '');
    $category = trim($_POST['category'] ?? 'schemes');
    $custom_category = trim($_POST['custom_category'] ?? '');
    if ($category === '__NEW__' && !empty($custom_category)) {
        $category_slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $custom_category), '-'));
        if (!empty($category_slug)) {
            try {
                $cat_ins = $db->prepare("INSERT OR IGNORE INTO service_categories (slug, name, display_order, is_active) VALUES (?, ?, 99, 1)");
                $cat_ins->execute([$category_slug, $custom_category]);
            } catch (Exception $e) {}
            $category = $category_slug;
        }
    }
    $description = trim($_POST['description'] ?? '');
    $image = trim($_POST['image'] ?? '');
    $process = trim($_POST['process'] ?? '');
    $display_order = (int)($_POST['display_order'] ?? 0);
    $is_active = isset($_POST['is_active']) ? 1 : 0;

    $cta_title = trim($_POST['cta_title'] ?? 'Ready to Elevate Your Startup?');
    $cta_desc = trim($_POST['cta_desc'] ?? 'Speak with our senior funding consultants today.');
    $cta_btn_text = trim($_POST['cta_btn_text'] ?? 'Book Free Consultation');
    $cta_btn_link = trim($_POST['cta_btn_link'] ?? '/contact');
    $pricing = trim($_POST['pricing'] ?? '');

    // Parse Features
    $features = [];
    if (isset($_POST['feat_title']) && is_array($_POST['feat_title'])) {
        foreach ($_POST['feat_title'] as $k => $f_title) {
            $f_title = trim($f_title);
            $f_desc = trim($_POST['feat_desc'][$k] ?? '');
            if (!empty($f_title)) {
                $features[] = ['title' => $f_title, 'desc' => $f_desc];
            }
        }
    }

    // Parse Benefits
    $benefits = [];
    if (isset($_POST['ben_title']) && is_array($_POST['ben_title'])) {
        foreach ($_POST['ben_title'] as $k => $b_title) {
            $b_title = trim($b_title);
            $b_desc = trim($_POST['ben_desc'][$k] ?? '');
            if (!empty($b_title)) {
                $benefits[] = ['title' => $b_title, 'description' => $b_desc];
            }
        }
    }

    // Parse FAQs
    $faqs = [];
    if (isset($_POST['faq_q']) && is_array($_POST['faq_q'])) {
        foreach ($_POST['faq_q'] as $k => $q) {
            $q = trim($q);
            $a = trim($_POST['faq_a'][$k] ?? '');
            if (!empty($q)) {
                $faqs[] = ['question' => $q, 'answer' => $a];
            }
        }
    }

    // Parse Documents
    $documents = [];
    if (isset($_POST['doc_item']) && is_array($_POST['doc_item'])) {
        foreach ($_POST['doc_item'] as $doc_val) {
            $doc_val = trim($doc_val);
            if (!empty($doc_val)) {
                $documents[] = $doc_val;
            }
        }
    }

    // Parse Process Steps
    $process_steps = [];
    if (isset($_POST['step_title']) && is_array($_POST['step_title'])) {
        foreach ($_POST['step_title'] as $k => $st_title) {
            $st_title = trim($st_title);
            $st_desc = trim($_POST['step_desc'][$k] ?? '');
            if (!empty($st_title)) {
                $process_steps[] = ['title' => $st_title, 'description' => $st_desc];
            }
        }
    }

    $features_json = json_encode($features, JSON_UNESCAPED_UNICODE);
    $benefits_json = json_encode($benefits, JSON_UNESCAPED_UNICODE);
    $faqs_json = json_encode($faqs, JSON_UNESCAPED_UNICODE);
    $documents_json = json_encode($documents, JSON_UNESCAPED_UNICODE);
    $process_json = json_encode($process_steps, JSON_UNESCAPED_UNICODE);

    $custom_blocks = json_decode($_POST['custom_blocks_json'] ?? '[]', true);
    if (!is_array($custom_blocks)) $custom_blocks = [];
    $custom_blocks_json = json_encode($custom_blocks, JSON_UNESCAPED_UNICODE);

    $brochure_pdf_url = trim($_POST['brochure_pdf_url'] ?? '');
    $brochure_pdf_name = trim($_POST['brochure_pdf_name'] ?? '');

    if ($id > 0) {
        $stmt = $db->prepare("UPDATE services SET slug=?, category=?, title=?, subtitle=?, description=?, image=?, benefits_json=?, features_json=?, process=?, faqs_json=?, cta_title=?, cta_desc=?, cta_btn_text=?, cta_btn_link=?, pricing=?, brochure_pdf_url=?, brochure_pdf_name=?, documents_json=?, process_json=?, custom_blocks_json=?, display_order=?, is_active=?, updated_at=CURRENT_TIMESTAMP WHERE id=?");
        $stmt->execute([$slug, $category, $title, $subtitle, $description, $image, $benefits_json, $features_json, $process, $faqs_json, $cta_title, $cta_desc, $cta_btn_text, $cta_btn_link, $pricing, $brochure_pdf_url, $brochure_pdf_name, $documents_json, $process_json, $custom_blocks_json, $display_order, $is_active, $id]);
        $msg = "Service updated successfully.";
    } else {
        $stmt = $db->prepare("INSERT INTO services (slug, category, title, subtitle, description, image, benefits_json, features_json, process, faqs_json, cta_title, cta_desc, cta_btn_text, cta_btn_link, pricing, brochure_pdf_url, brochure_pdf_name, documents_json, process_json, custom_blocks_json, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$slug, $category, $title, $subtitle, $description, $image, $benefits_json, $features_json, $process, $faqs_json, $cta_title, $cta_desc, $cta_btn_text, $cta_btn_link, $pricing, $brochure_pdf_url, $brochure_pdf_name, $documents_json, $process_json, $custom_blocks_json, $display_order, $is_active]);
        $msg = "New service created successfully.";
    }

    // Simultaneous SEO Metadata Persistence for this Service
    save_seo_for_url($db, '/services/' . $slug, $_POST);

    sync_all_to_json($db);
    set_flash_message('success', $msg);
    header("Location: services.php");
    exit;
}

$features_list = json_decode($service['features_json'] ?? '[]', true) ?: [];
$benefits_list = json_decode($service['benefits_json'] ?? '[]', true) ?: [];
$faqs_list = json_decode($service['faqs_json'] ?? '[]', true) ?: [];
$documents_list = json_decode($service['documents_json'] ?? '[]', true) ?: [];
$process_list = json_decode($service['process_json'] ?? '[]', true) ?: [];
$custom_blocks_list = json_decode($service['custom_blocks_json'] ?? '[]', true) ?: [];

$available_categories = $db->query("SELECT * FROM service_categories ORDER BY display_order ASC, name ASC")->fetchAll();
$current_srv_cat = $service['category'] ?? 'schemes';
$cat_found = false;
foreach ($available_categories as $ac) {
    if ($ac['slug'] === $current_srv_cat) {
        $cat_found = true;
        break;
    }
}
?>

<div style="margin-bottom: 20px;">
    <a href="services.php" style="color: var(--text-muted); text-decoration: none; font-size: 13.5px; font-weight: 600;">
        &larr; Back to All Services
    </a>
</div>

<form method="POST" action="service-edit.php<?php echo $id > 0 ? '?id=' . $id : ''; ?>">
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title"><?php echo $id > 0 ? 'Edit Service Details' : 'Create New Service'; ?></div>
                <div class="card-subtitle">Define the core identity, badge, description, and classification</div>
            </div>
            <label style="display: flex; align-items: center; gap: 8px; font-weight: 700; cursor: pointer;">
                <input type="checkbox" name="is_active" value="1" <?php echo (!$service || $service['is_active'] == 1) ? 'checked' : ''; ?> style="width: 18px; height: 18px;">
                Publish Service
            </label>
        </div>

        <div class="form-grid">
            <div class="form-group">
                <label class="form-label">Service Title</label>
                <input type="text" id="service_title" name="title" value="<?php echo htmlspecialchars($service['title'] ?? ''); ?>" required placeholder="E.g. Startup India Seed Fund Scheme">
            </div>

            <div class="form-group">
                <label class="form-label">URL Slug</label>
                <input type="text" id="service_slug" name="slug" value="<?php echo htmlspecialchars($service['slug'] ?? ''); ?>" required placeholder="seed-fund">
                <div class="form-hint">Route will be: /services/<strong><?php echo htmlspecialchars($service['slug'] ?? 'slug'); ?></strong>/</div>
            </div>

            <div class="form-group">
                <label class="form-label">Subtitle / Grant Badge</label>
                <input type="text" name="subtitle" value="<?php echo htmlspecialchars($service['subtitle'] ?? ''); ?>" placeholder="E.g. Upto ₹25 Lakh Funding or DPIIT Recognition">
            </div>

            <div class="form-group">
                <label class="form-label">Pricing / Funding Value</label>
                <input type="text" name="pricing" value="<?php echo htmlspecialchars($service['pricing'] ?? ''); ?>" placeholder="E.g. Up to ₹50 Lakhs Non-Dilutive Grant">
            </div>

            <div class="form-group">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 6px;">
                    <label class="form-label" style="margin: 0; font-weight: 700;">Category <span style="color: #ef4444;">*</span></label>
                    <div style="display: flex; align-items: center; gap: 8px;">
                        <button type="button" onclick="showQuickAddCat()" class="btn btn-sm btn-primary" style="padding: 3px 10px; font-size: 11.5px; border-radius: 6px; font-weight: 700;">+ Add New Category</button>
                        <a href="categories.php" target="_blank" style="font-size: 11.5px; color: var(--primary); text-decoration: none; font-weight: 600;">🏷️ Manage All &nearr;</a>
                    </div>
                </div>
                <select name="category" id="srvCatSelect" onchange="handleCatSelectChange(this.value)" style="width: 100%;">
                    <?php foreach ($available_categories as $ac): ?>
                        <option value="<?php echo htmlspecialchars($ac['slug']); ?>" <?php echo $current_srv_cat === $ac['slug'] ? 'selected' : ''; ?>>
                            <?php echo htmlspecialchars($ac['name']); ?>
                        </option>
                    <?php endforeach; ?>
                    <?php if (!$cat_found && !empty($current_srv_cat)): ?>
                        <option value="<?php echo htmlspecialchars($current_srv_cat); ?>" selected>
                            <?php echo htmlspecialchars(ucfirst($current_srv_cat)); ?> (Custom)
                        </option>
                    <?php endif; ?>
                    <option value="__NEW__" style="font-weight: 700; color: #0284c7; background: #f0f9ff;">➕ + Add / Create New Category...</option>
                </select>

                <!-- Quick Inline Category Creator Box -->
                <div id="quickCatBox" style="display: none; margin-top: 10px; padding: 14px; background: #f0f9ff; border: 1.5px dashed #0284c7; border-radius: 10px;">
                    <div style="font-size: 12.5px; font-weight: 800; color: #0369a1; margin-bottom: 8px; display: flex; align-items: center; gap: 6px;">
                        <span>🏷️</span> Create & Select New Category
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <input type="text" id="quickCatInput" name="custom_category" placeholder="Enter category name (e.g. Agritech & Farm Subsidies)..." style="flex: 1; padding: 8px 12px; font-size: 13px; border: 1px solid #bae6fd; border-radius: 8px; background: #ffffff;">
                        <button type="button" onclick="saveQuickCat()" class="btn btn-sm btn-primary" style="white-space: nowrap; padding: 8px 14px; font-weight: 700; border-radius: 8px;">Save & Select</button>
                        <button type="button" onclick="hideQuickCat()" class="btn btn-sm btn-secondary" style="padding: 8px 10px; border-radius: 8px;">Cancel</button>
                    </div>
                    <div id="quickCatFeedback" style="font-size: 12px; margin-top: 6px; display: none;"></div>
                </div>
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Featured Banner Image URL</label>
                <input type="text" name="image" value="<?php echo htmlspecialchars($service['image'] ?? 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop'); ?>" placeholder="/images/service-banner.jpg">
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Full Service Description</label>
                <textarea name="description" rows="4" placeholder="Detailed explanation of the scheme, criteria, and consulting scope..."><?php echo htmlspecialchars($service['description'] ?? ''); ?></textarea>
            </div>

            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">Step-by-Step Process Flow</label>
                <input type="text" name="process" value="<?php echo htmlspecialchars($service['process'] ?? 'Eligibility Check -> Documentation -> Application -> Approval'); ?>" placeholder="Step 1 -> Step 2 -> Step 3">
                <div class="form-hint">Separate process milestones with "->" (e.g. Apply -&gt; Review -&gt; Sanction)</div>
            </div>

            <div class="form-group">
                <label class="form-label">Display Order</label>
                <input type="number" name="display_order" value="<?php echo htmlspecialchars($service['display_order'] ?? '0'); ?>">
            </div>
        </div>
    </div>

    <!-- Key Features Repeater -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Key Features (Bento Grid)</div>
                <div class="card-subtitle">Distinctive feature highlights shown in modern cards</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" onclick="addFeatureRow()">+ Add Feature Card</button>
        </div>

        <div id="features_container" style="display: flex; flex-direction: column; gap: 14px;">
            <?php foreach ($features_list as $f): ?>
                <div class="feature-row" style="display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);">
                    <div style="flex: 1;">
                        <input type="text" name="feat_title[]" value="<?php echo htmlspecialchars($f['title'] ?? ''); ?>" placeholder="Feature Title (e.g. Non-dilutive Grant)" style="margin-bottom: 8px;">
                        <input type="text" name="feat_desc[]" value="<?php echo htmlspecialchars($f['desc'] ?? ''); ?>" placeholder="Feature Short Description">
                    </div>
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Key Benefits Repeater -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Key Benefits Checklist</div>
                <div class="card-subtitle">Strategic advantages shown with checkmarks</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" onclick="addBenefitRow()">+ Add Benefit Item</button>
        </div>

        <div id="benefits_container" style="display: flex; flex-direction: column; gap: 14px;">
            <?php foreach ($benefits_list as $b): ?>
                <div class="benefit-row" style="display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);">
                    <div style="flex: 1;">
                        <input type="text" name="ben_title[]" value="<?php echo htmlspecialchars(is_array($b) ? ($b['title'] ?? '') : $b); ?>" placeholder="Benefit Title (e.g. No Collateral Required)" style="margin-bottom: 8px;">
                        <input type="text" name="ben_desc[]" value="<?php echo htmlspecialchars(is_array($b) ? ($b['description'] ?? '') : ''); ?>" placeholder="Benefit Detail / Description">
                    </div>
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Step-by-Step Consultancy Roadmap Repeater -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Step-by-Step Approval Process (Roadmap)</div>
                <div class="card-subtitle">Numbered roadmap cards guiding the founder from application to grant sanction</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" onclick="addProcessRow()">+ Add Roadmap Step</button>
        </div>

        <div id="process_container" style="display: flex; flex-direction: column; gap: 14px;">
            <?php 
            if (!empty($process_list)) {
                foreach ($process_list as $st): ?>
                    <div class="process-row" style="display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);">
                        <div style="flex: 1;">
                            <input type="text" name="step_title[]" value="<?php echo htmlspecialchars(is_array($st) ? ($st['title'] ?? '') : $st); ?>" placeholder="Step Title (e.g. 1. Eligibility Verification & KYC)" style="margin-bottom: 8px;">
                            <input type="text" name="step_desc[]" value="<?php echo htmlspecialchars(is_array($st) ? ($st['description'] ?? '') : ''); ?>" placeholder="Step Description (e.g. Handled directly by senior consultants)">
                        </div>
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
                    </div>
                <?php endforeach;
            } elseif (!empty($service['process'])) {
                $raw_steps = explode('->', $service['process']);
                foreach ($raw_steps as $st): ?>
                    <div class="process-row" style="display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);">
                        <div style="flex: 1;">
                            <input type="text" name="step_title[]" value="<?php echo htmlspecialchars(trim($st)); ?>" placeholder="Step Title" style="margin-bottom: 8px;">
                            <input type="text" name="step_desc[]" value="Handled directly by our senior grant specialists ensuring complete regulatory precision." placeholder="Step Description">
                        </div>
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
                    </div>
                <?php endforeach;
            } ?>
        </div>
    </div>

    <!-- Required Documents Repeater -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Mandatory Documents Required Checklist</div>
                <div class="card-subtitle">List of compliance and statutory documents founders need to apply</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" onclick="addDocRow()">+ Add Document Item</button>
        </div>

        <div id="documents_container" style="display: flex; flex-direction: column; gap: 10px;">
            <?php foreach ($documents_list as $doc): ?>
                <div class="doc-row" style="display: flex; gap: 14px; align-items: center; background: #f8fafc; padding: 12px; border-radius: 10px; border: 1px solid var(--border-color);">
                    <input type="text" name="doc_item[]" value="<?php echo htmlspecialchars(is_array($doc) ? ($doc['title'] ?? $doc['name'] ?? '') : $doc); ?>" placeholder="Document Name (e.g. Certificate of Incorporation / Udyam)" style="flex: 1;">
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- Detailed Scheme Brochure & PDF Download Attachment -->
    <div class="card" style="border: 2px solid #38bdf8; background: #ffffff;">
        <div class="card-header" style="background: linear-gradient(135deg, #09101f 0%, #0c1b2e 100%); color: #ffffff; padding: 18px 24px; border-radius: 12px 12px 0 0; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 24px;">📑</span>
                    <div>
                        <div class="card-title" style="color: #ffffff; margin: 0; font-size: 16px;">Scheme PDF Brochure & Detailed Guide</div>
                        <div class="card-subtitle" style="color: #94a3b8; font-size: 12px; margin: 2px 0 0 0;">Upload or connect a detailed PDF document that clients can download to understand complete scheme details.</div>
                    </div>
                </div>
            </div>
            <div>
                <span class="badge" style="background: rgba(56, 189, 248, 0.2); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); padding: 4px 12px; border-radius: 20px; font-weight: 700; font-size: 11px;">Client Downloadable PDF</span>
            </div>
        </div>

        <div style="padding: 22px;">
            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; flex-wrap: wrap; gap: 6px;">
                        <label class="form-label" style="margin: 0; font-weight: 700;">PDF Document File URL</label>
                        <div style="display: flex; gap: 8px;">
                            <button type="button" onclick="openPdfPickerModal()" class="btn btn-sm btn-secondary" style="font-size: 11.5px; padding: 4px 10px; border-radius: 6px; font-weight: 600;">📑 Choose from Media Library</button>
                            <label class="btn btn-sm btn-primary" style="font-size: 11.5px; padding: 4px 10px; border-radius: 6px; font-weight: 600; cursor: pointer; margin: 0;">
                                <span>⬆ Upload New PDF</span>
                                <input type="file" id="inline_pdf_uploader" accept=".pdf" style="display: none;" onchange="uploadPdfInline(this)">
                            </label>
                        </div>
                    </div>
                    <input type="text" id="brochure_pdf_url" name="brochure_pdf_url" value="<?php echo htmlspecialchars($service['brochure_pdf_url'] ?? ''); ?>" placeholder="/uploads/17234_startup_seed_fund_guidelines.pdf or external https:// link...">
                    <div class="form-hint">Enter the direct link to the PDF file, or upload one using the buttons above.</div>
                </div>

                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Download Button Label / Document Title</label>
                    <input type="text" id="brochure_pdf_name" name="brochure_pdf_name" value="<?php echo htmlspecialchars($service['brochure_pdf_name'] ?? ''); ?>" placeholder="E.g. Official Startup India Seed Fund 2026 Guidelines (PDF)">
                    <div class="form-hint">This text appears on the download button and preview banner for your clients.</div>
                </div>
            </div>

            <!-- Live Attachment Status Box -->
            <div id="pdf_status_box" style="<?php echo !empty($service['brochure_pdf_url']) ? 'display: flex;' : 'display: none;'; ?> align-items: center; justify-content: space-between; margin-top: 14px; padding: 12px 16px; background: #f0fdf4; border: 1px solid #86efac; border-radius: 10px; gap: 12px; flex-wrap: wrap;">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 24px;">📄</span>
                    <div>
                        <div style="font-size: 13px; font-weight: 700; color: #166534;" id="pdf_status_name">
                            <?php echo htmlspecialchars(!empty($service['brochure_pdf_name']) ? $service['brochure_pdf_name'] : 'Service Brochure Attached'); ?>
                        </div>
                        <div style="font-size: 11px; color: #15803d;" id="pdf_status_url">
                            File: <code><?php echo htmlspecialchars($service['brochure_pdf_url'] ?? ''); ?></code>
                        </div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <a href="<?php echo htmlspecialchars($service['brochure_pdf_url'] ?? '#'); ?>" target="_blank" id="pdf_status_preview_btn" class="btn btn-sm btn-secondary" style="font-size: 11px; padding: 4px 10px;">👁️ View / Download</a>
                    <button type="button" class="btn btn-sm btn-danger" onclick="removeAttachedPdf()" style="font-size: 11px; padding: 4px 10px;">&times; Remove</button>
                </div>
            </div>
            
            <div id="pdf_upload_progress" style="display: none; margin-top: 10px; font-size: 12px; color: #0284c7; font-weight: 700;">
                ⏳ Uploading PDF to Media Library, please wait...
            </div>
        </div>
    </div>

    <!-- FAQs Repeater -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Service-Specific FAQs</div>
                <div class="card-subtitle">Targeted SEO questions and answers for this service</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" onclick="addFaqRow()">+ Add FAQ Item</button>
        </div>

        <div id="faqs_container" style="display: flex; flex-direction: column; gap: 14px;">
            <?php foreach ($faqs_list as $faq): ?>
                <div class="faq-row" style="display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);">
                    <div style="flex: 1;">
                        <input type="text" name="faq_q[]" value="<?php echo htmlspecialchars($faq['question'] ?? ''); ?>" placeholder="Question (e.g. What documents are required?)" style="margin-bottom: 8px;">
                        <textarea name="faq_a[]" rows="2" placeholder="Answer..."><?php echo htmlspecialchars($faq['answer'] ?? ''); ?></textarea>
                    </div>
                    <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
                </div>
            <?php endforeach; ?>
        </div>
    </div>

    <!-- CTA Banner -->
    <div class="card">
        <div class="card-header">
            <div>
                <div class="card-title">Custom CTA Banner</div>
                <div class="card-subtitle">Bottom call to action box on this service landing page</div>
            </div>
        </div>

        <div class="form-grid">
            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">CTA Heading</label>
                <input type="text" name="cta_title" value="<?php echo htmlspecialchars($service['cta_title'] ?? 'Ready to Elevate Your Startup?'); ?>">
            </div>
            <div class="form-group" style="grid-column: 1 / -1;">
                <label class="form-label">CTA Subtitle</label>
                <input type="text" name="cta_desc" value="<?php echo htmlspecialchars($service['cta_desc'] ?? 'Speak with our senior funding consultants today.'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Button Text</label>
                <input type="text" name="cta_btn_text" value="<?php echo htmlspecialchars($service['cta_btn_text'] ?? 'Book Free Consultation'); ?>">
            </div>
            <div class="form-group">
                <label class="form-label">Button Link</label>
                <input type="text" name="cta_btn_link" value="<?php echo htmlspecialchars($service['cta_btn_link'] ?? '/contact'); ?>">
            </div>
        </div>
    </div>

    <!-- 8. Modular Page Elements & Custom Blocks Builder -->
    <?php 
    $current_page_blocks = $custom_blocks_list;
    include __DIR__ . '/components/block_builder.php';
    ?>

    <!-- Integrated SEO Suite & SERP Optimizer -->
    <?php 
    $srv_slug_val = $service['slug'] ?? '';
    $seo_url_slug = '/services/' . ($srv_slug_val ?: 'service');
    $seo_data = $srv_slug_val ? get_seo_for_url($db, $seo_url_slug) : null;
    $seo_context = [
        'url_slug' => $seo_url_slug,
        'default_title' => ($service['title'] ?? 'Service Name') . ' | VenturesNodes',
        'default_desc' => substr(strip_tags($service['description'] ?? ''), 0, 160),
        'default_image' => $service['image'] ?? '',
        'default_schema_type' => 'Service'
    ];
    include __DIR__ . '/components/seo_suite.php';
    ?>

    <div style="position: sticky; bottom: 20px; z-index: 30; background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(8px); padding: 16px 24px; border-radius: 14px; border: 1px solid var(--border-color); box-shadow: 0 10px 25px rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: space-between;">
        <a href="services.php" class="btn btn-secondary">Cancel</a>
        <button type="submit" class="btn btn-primary" style="padding: 12px 28px; font-size: 15px;">
            Save Service Content & SEO &rarr;
        </button>
    </div>
</form>

<!-- Modal for Choosing PDF from Media Library -->
<div id="pdf_picker_modal" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.65); backdrop-filter: blur(4px); z-index: 9999; align-items: center; justify-content: center;">
    <div style="background: #ffffff; border-radius: 16px; padding: 24px; width: 100%; max-width: 600px; max-height: 85vh; display: flex; flex-direction: column; box-shadow: 0 20px 40px rgba(0,0,0,0.25);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px;">
            <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-size: 22px;">📑</span>
                <h3 style="font-size: 16px; font-weight: 800; color: #0f172a; margin: 0;">Select Scheme PDF from Media Library</h3>
            </div>
            <button type="button" onclick="closePdfPickerModal()" style="background: none; border: none; font-size: 22px; cursor: pointer; color: #64748b;">&times;</button>
        </div>

        <div id="pdf_picker_list" style="flex: 1; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; padding: 4px;">
            <div style="text-align: center; padding: 30px; color: #64748b;">Loading PDF documents...</div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 16px; border-top: 1px solid #e2e8f0; padding-top: 12px;">
            <a href="media.php?tab=pdf" target="_blank" style="font-size: 12px; color: var(--primary); text-decoration: none; font-weight: 600;">Open Media Library &nearr;</a>
            <button type="button" class="btn btn-secondary" onclick="closePdfPickerModal()">Cancel</button>
        </div>
    </div>
</div>

<script>
function addFeatureRow() {
    const container = document.getElementById('features_container');
    const div = document.createElement('div');
    div.className = 'feature-row';
    div.style = 'display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);';
    div.innerHTML = `
        <div style="flex: 1;">
            <input type="text" name="feat_title[]" placeholder="Feature Title" style="margin-bottom: 8px;">
            <input type="text" name="feat_desc[]" placeholder="Feature Short Description">
        </div>
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
    `;
    container.appendChild(div);
}

function addBenefitRow() {
    const container = document.getElementById('benefits_container');
    const div = document.createElement('div');
    div.className = 'benefit-row';
    div.style = 'display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);';
    div.innerHTML = `
        <div style="flex: 1;">
            <input type="text" name="ben_title[]" placeholder="Benefit Title" style="margin-bottom: 8px;">
            <input type="text" name="ben_desc[]" placeholder="Benefit Description">
        </div>
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
    `;
    container.appendChild(div);
}

function addProcessRow() {
    const container = document.getElementById('process_container');
    const div = document.createElement('div');
    div.className = 'process-row';
    div.style = 'display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);';
    div.innerHTML = `
        <div style="flex: 1;">
            <input type="text" name="step_title[]" placeholder="Step Title (e.g. 1. Eligibility & KYC)" style="margin-bottom: 8px;">
            <input type="text" name="step_desc[]" placeholder="Step Description">
        </div>
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
    `;
    container.appendChild(div);
}

function addDocRow() {
    const container = document.getElementById('documents_container');
    const div = document.createElement('div');
    div.className = 'doc-row';
    div.style = 'display: flex; gap: 14px; align-items: center; background: #f8fafc; padding: 12px; border-radius: 10px; border: 1px solid var(--border-color);';
    div.innerHTML = `
        <input type="text" name="doc_item[]" placeholder="Document Name (e.g. Certificate of Incorporation / Udyam)" style="flex: 1;">
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(div);
}

function addFaqRow() {
    const container = document.getElementById('faqs_container');
    const div = document.createElement('div');
    div.className = 'faq-row';
    div.style = 'display: flex; gap: 14px; align-items: flex-start; background: #f8fafc; padding: 14px; border-radius: 10px; border: 1px solid var(--border-color);';
    div.innerHTML = `
        <div style="flex: 1;">
            <input type="text" name="faq_q[]" placeholder="Question" style="margin-bottom: 8px;">
            <textarea name="faq_a[]" rows="2" placeholder="Answer..."></textarea>
        </div>
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="margin-top: 4px;">&times;</button>
    `;
    container.appendChild(div);
}

// Auto slug from title if new
<?php if (!$service): ?>
document.getElementById('service_title').addEventListener('input', function() {
    const slugInput = document.getElementById('service_slug');
    if (!slugInput.dataset.manual) {
        slugInput.value = this.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    }
});
document.getElementById('service_slug').addEventListener('input', function() {
    this.dataset.manual = "true";
});
<?php endif; ?>

function showQuickAddCat() {
    const box = document.getElementById('quickCatBox');
    const input = document.getElementById('quickCatInput');
    box.style.display = 'block';
    input.focus();
}

function hideQuickCat() {
    const box = document.getElementById('quickCatBox');
    const select = document.getElementById('srvCatSelect');
    box.style.display = 'none';
    if (select.value === '__NEW__') {
        select.selectedIndex = 0;
    }
}

function handleCatSelectChange(val) {
    if (val === '__NEW__') {
        showQuickAddCat();
    } else {
        document.getElementById('quickCatBox').style.display = 'none';
    }
}

async function saveQuickCat() {
    const input = document.getElementById('quickCatInput');
    const feedback = document.getElementById('quickCatFeedback');
    const select = document.getElementById('srvCatSelect');
    const name = input.value.trim();

    if (!name) {
        feedback.style.display = 'block';
        feedback.style.color = '#ef4444';
        feedback.textContent = 'Please enter a category name.';
        input.focus();
        return;
    }

    feedback.style.display = 'block';
    feedback.style.color = '#0284c7';
    feedback.textContent = 'Saving category...';

    try {
        const res = await fetch('../api/create-category.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name })
        });
        const data = await res.json();

        if (data.success && data.slug) {
            let opt = select.querySelector(`option[value="${data.slug}"]`);
            if (!opt) {
                opt = document.createElement('option');
                opt.value = data.slug;
                opt.textContent = data.name;
                const newOpt = select.querySelector('option[value="__NEW__"]');
                select.insertBefore(opt, newOpt);
            }
            opt.selected = true;

            feedback.style.color = '#15803d';
            feedback.innerHTML = `✔ Category "<strong>${data.name}</strong>" created & selected!`;
            setTimeout(() => {
                document.getElementById('quickCatBox').style.display = 'none';
                feedback.style.display = 'none';
            }, 1200);
        } else {
            feedback.style.color = '#ef4444';
            feedback.textContent = data.message || 'Saved locally. Will be finalized upon clicking "Save Service".';
        }
    } catch (e) {
        feedback.style.color = '#ca8a04';
        feedback.textContent = 'Saved locally. Will be finalized upon clicking "Save Service".';
    }
}

// PDF Attachment Handlers
function openPdfPickerModal() {
    const modal = document.getElementById('pdf_picker_modal');
    const list = document.getElementById('pdf_picker_list');
    modal.style.display = 'flex';
    list.innerHTML = '<div style="text-align: center; padding: 30px; color: #64748b;">Loading PDF documents from library...</div>';

    fetch('../api/media-pdfs.php')
        .then(res => res.json())
        .then(data => {
            if (data.success && data.pdfs && data.pdfs.length > 0) {
                list.innerHTML = '';
                data.pdfs.forEach(pdf => {
                    const title = pdf.document_title || pdf.original_name;
                    const sizeKB = Math.round(pdf.file_size / 1024);
                    const attachedTo = pdf.attached_service_title ? `<span style="font-size: 11px; color: #166534; background: #dcfce7; padding: 1px 6px; border-radius: 4px;">Linked: ${pdf.attached_service_title}</span>` : '';

                    const row = document.createElement('div');
                    row.style = 'display: flex; align-items: center; justify-content: space-between; padding: 12px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; gap: 10px;';
                    row.innerHTML = `
                        <div style="display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0;">
                            <span style="font-size: 24px;">📄</span>
                            <div style="flex: 1; min-width: 0;">
                                <div style="font-weight: 700; font-size: 13px; color: #0f172a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(title)}</div>
                                <div style="font-size: 11px; color: #64748b;">${sizeKB} KB &bull; ${escapeHtml(pdf.file_path)} ${attachedTo}</div>
                            </div>
                        </div>
                        <button type="button" class="btn btn-sm btn-primary" onclick="selectPdfFromList('${escapeHtml(pdf.file_path)}', '${escapeHtml(title)}')" style="font-size: 11.5px; padding: 6px 12px; white-space: nowrap;">
                            Select PDF &rarr;
                        </button>
                    `;
                    list.appendChild(row);
                });
            } else {
                list.innerHTML = `
                    <div style="text-align: center; padding: 40px 20px;">
                        <div style="font-size: 32px; margin-bottom: 8px;">📑</div>
                        <div style="font-weight: 700; color: #334155; margin-bottom: 4px;">No PDF Documents in Library Yet</div>
                        <p style="font-size: 12px; color: #64748b; margin-bottom: 14px;">Upload your first service PDF brochure using the upload button.</p>
                        <label class="btn btn-sm btn-primary" style="cursor: pointer;">
                            <span>⬆ Upload PDF from Computer</span>
                            <input type="file" accept=".pdf" style="display: none;" onchange="closePdfPickerModal(); uploadPdfInline(this);">
                        </label>
                    </div>
                `;
            }
        })
        .catch(() => {
            list.innerHTML = '<div style="text-align: center; padding: 20px; color: #ef4444;">Failed to load PDF library. You can paste the link manually into the URL field.</div>';
        });
}

function closePdfPickerModal() {
    document.getElementById('pdf_picker_modal').style.display = 'none';
}

function selectPdfFromList(url, title) {
    document.getElementById('brochure_pdf_url').value = url;
    if (!document.getElementById('brochure_pdf_name').value) {
        document.getElementById('brochure_pdf_name').value = title;
    }
    updatePdfStatusBox(url, title);
    closePdfPickerModal();
}

function updatePdfStatusBox(url, title) {
    const box = document.getElementById('pdf_status_box');
    const nameEl = document.getElementById('pdf_status_name');
    const urlEl = document.getElementById('pdf_status_url');
    const previewBtn = document.getElementById('pdf_status_preview_btn');

    if (url) {
        box.style.display = 'flex';
        nameEl.textContent = title || 'Service Brochure Attached';
        urlEl.innerHTML = `File: <code>${url}</code>`;
        previewBtn.href = url.startsWith('/') ? '..' + url : url;
    } else {
        box.style.display = 'none';
    }
}

function removeAttachedPdf() {
    document.getElementById('brochure_pdf_url').value = '';
    document.getElementById('brochure_pdf_name').value = '';
    document.getElementById('pdf_status_box').style.display = 'none';
}

function uploadPdfInline(input) {
    if (!input.files || !input.files[0]) return;
    const file = input.files[0];
    const progress = document.getElementById('pdf_upload_progress');
    progress.style.display = 'block';

    const formData = new FormData();
    formData.append('file', file);
    formData.append('document_title', file.name.replace(/\.[^/.]+$/, ""));

    const srvSlug = document.getElementById('service_slug')?.value || '';
    if (srvSlug) {
        formData.append('attached_service_slug', srvSlug);
    }

    fetch('../api/media-pdfs.php', {
        method: 'POST',
        body: formData
    })
    .then(res => res.json())
    .then(data => {
        progress.style.display = 'none';
        if (data.success && data.file_path) {
            document.getElementById('brochure_pdf_url').value = data.file_path;
            if (!document.getElementById('brochure_pdf_name').value) {
                document.getElementById('brochure_pdf_name').value = data.document_title || file.name;
            }
            updatePdfStatusBox(data.file_path, data.document_title || file.name);
            alert('PDF uploaded successfully and attached to this service!');
        } else {
            alert('Upload error: ' + (data.message || 'Unknown error'));
        }
    })
    .catch(err => {
        progress.style.display = 'none';
        alert('Network error while uploading PDF. You can also upload it via the Media Library.');
    });
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

