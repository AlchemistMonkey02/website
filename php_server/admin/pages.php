<?php
$page_title = "Page Content Editor";
require_once __DIR__ . '/header.php';
require_permission('pages');

$active_tab = $_GET['page'] ?? 'home';

// Handle Delete Custom Page
if (isset($_GET['action']) && $_GET['action'] === 'delete_page' && !empty($_GET['slug'])) {
    $del_slug = trim($_GET['slug']);
    $standard_slugs = ['home', 'services', 'about', 'contact', 'assessment', 'eligibility', 'location-jaipur'];
    if (!in_array($del_slug, $standard_slugs)) {
        $db->prepare("DELETE FROM pages_content WHERE page_slug = ?")->execute([$del_slug]);
        sync_all_to_json($db);
        set_flash_message('success', 'Custom page deleted successfully.');
        header('Location: pages.php');
        exit;
    }
}

// Handle Save & Creation
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // 1. Create New Page Action
    if (isset($_POST['action']) && $_POST['action'] === 'create_page') {
        $new_title = trim($_POST['new_page_title'] ?? '');
        $new_slug = trim($_POST['new_page_slug'] ?? '');
        $new_slug = preg_replace('/[^a-z0-9\-_]/', '', strtolower(str_replace(' ', '-', $new_slug)));

        if (!empty($new_title) && !empty($new_slug)) {
            $init_content = [
                'hero' => [
                    'badge' => 'VenturesNodes Advisory',
                    'title' => $new_title,
                    'subtitle' => 'Specialized Consultation & Ecosystem Support',
                    'description' => 'Comprehensive strategic advisory designed to accelerate your startup trajectory.'
                ],
                'custom_blocks' => []
            ];
            $stmt = $db->prepare("INSERT OR IGNORE INTO pages_content (page_slug, page_title, content_json) VALUES (?, ?, ?)");
            $stmt->execute([$new_slug, $new_title, json_encode($init_content, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE)]);
            sync_all_to_json($db);
            set_flash_message('success', 'Page "' . htmlspecialchars($new_title) . '" created successfully.');
            header("Location: pages.php?page=" . urlencode($new_slug));
            exit;
        }
    }

    $target_page = $_POST['page_slug'] ?? 'home';
    $raw_content = $_POST['content'] ?? [];

    // Specific structures per page
    if ($target_page === 'home') {
        // Dynamic Stats Repeater
        $stats = [];
        if (isset($_POST['stat_val']) && is_array($_POST['stat_val'])) {
            foreach ($_POST['stat_val'] as $k => $val) {
                $val = trim($val);
                $lbl = trim($_POST['stat_lbl'][$k] ?? '');
                $ico = trim($_POST['stat_icon'][$k] ?? 'bank');
                if (!empty($val) || !empty($lbl)) {
                    $stats[] = ['value' => $val, 'label' => $lbl, 'icon' => $ico];
                }
            }
        }
        if (empty($stats)) {
            for ($i = 0; $i < 6; $i++) {
                if (!empty($_POST["stat_val_$i"])) {
                    $stats[] = ['value' => $_POST["stat_val_$i"], 'label' => $_POST["stat_lbl_$i"] ?? '', 'icon' => 'bank'];
                }
            }
        }

        // Dynamic Process Pillars Repeater
        $process = [];
        if (isset($_POST['proc_title']) && is_array($_POST['proc_title'])) {
            foreach ($_POST['proc_title'] as $k => $ptitle) {
                $ptitle = trim($ptitle);
                $pdesc = trim($_POST['proc_desc'][$k] ?? '');
                if (!empty($ptitle) || !empty($pdesc)) {
                    $process[] = ['id' => 'step-' . ($k + 1), 'title' => $ptitle, 'description' => $pdesc];
                }
            }
        }
        if (empty($process)) {
            for ($i = 0; $i < 6; $i++) {
                if (!empty($_POST["proc_title_$i"])) {
                    $process[] = ['id' => 'step-' . ($i + 1), 'title' => $_POST["proc_title_$i"], 'description' => $_POST["proc_desc_$i"] ?? ''];
                }
            }
        }

        // Dynamic Video Reels Repeater
        $reels = [];
        if (isset($_POST['reel_url']) && is_array($_POST['reel_url'])) {
            foreach ($_POST['reel_url'] as $rurl) {
                $rurl = trim($rurl);
                if (!empty($rurl)) {
                    $reels[] = ['platform' => 'youtube', 'videoUrl' => $rurl];
                }
            }
        }
        if (empty($reels)) {
            for ($i = 0; $i < 4; $i++) {
                if (!empty($_POST["reel_$i"])) {
                    $reels[] = ['platform' => 'youtube', 'videoUrl' => trim($_POST["reel_$i"])];
                }
            }
        }

        $content = [
            'hero' => [
                'badge' => trim($_POST['hero_badge'] ?? ''),
                'title' => trim($_POST['hero_title'] ?? ''),
                'description' => trim($_POST['hero_description'] ?? ''),
                'primaryBtnText' => trim($_POST['hero_pbtn_text'] ?? 'Explore Our Services'),
                'primaryBtnLink' => trim($_POST['hero_pbtn_link'] ?? '/services'),
                'secondaryBtnText' => trim($_POST['hero_sbtn_text'] ?? 'Book Strategic Consultation'),
                'secondaryBtnLink' => trim($_POST['hero_sbtn_link'] ?? '/contact')
            ],
            'stats' => $stats,
            'process' => $process,
            'about' => [
                'subtitle' => trim($_POST['about_subtitle'] ?? 'Ecosystem Support'),
                'title' => trim($_POST['about_title'] ?? ''),
                'description' => trim($_POST['about_description'] ?? ''),
                'card1Title' => trim($_POST['about_card1_title'] ?? $_POST['about_centers'] ?? 'Pan-India'),
                'card1Subtitle' => trim($_POST['about_card1_sub'] ?? 'Institutional Network'),
                'card2Title' => trim($_POST['about_card2_title'] ?? $_POST['about_presence'] ?? 'Reach'),
                'card2Subtitle' => trim($_POST['about_card2_sub'] ?? 'Pan-India Advisory'),
                'centersCount' => trim($_POST['about_card1_title'] ?? $_POST['about_centers'] ?? 'Pan-India'),
                'presenceText' => trim($_POST['about_card2_title'] ?? $_POST['about_presence'] ?? 'Reach'),
                'trustedText' => trim($_POST['about_trusted'] ?? 'Empowering MSMEs'),
                'trustedSub' => trim($_POST['about_trusted_sub'] ?? 'Partner Network'),
                'buttonText' => trim($_POST['about_btn_text'] ?? 'Schedule Strategic Briefing'),
                'buttonLink' => trim($_POST['about_btn_link'] ?? '/contact'),
                'image' => trim($_POST['about_image'] ?? '')
            ],
            'reels' => $reels,
            'leadMagnet' => [
                'badge' => trim($_POST['lead_badge'] ?? 'Free Founder Resource'),
                'title' => trim($_POST['lead_title'] ?? ''),
                'description' => trim($_POST['lead_description'] ?? ''),
                'btnText' => trim($_POST['lead_btn'] ?? 'Download Free Blueprint'),
                'fileUrl' => trim($_POST['lead_file'] ?? '/contact')
            ],
            'grantMatrix' => [
                'badge' => trim($_POST['grant_badge'] ?? 'Sovereign Funding & Non-Dilutive Capital Hub'),
                'title' => trim($_POST['grant_title'] ?? 'Central & State Government Schemes for Indian Startups'),
                'subtitle' => trim($_POST['grant_subtitle'] ?? 'Discover equity-free grants, credit-linked capital subsidies, and statutory tax exemptions tailored to your venture\'s stage and sector.')
            ],
            'whyChooseUs' => [
                'badge' => trim($_POST['why_badge'] ?? 'The Integrity Difference'),
                'title' => trim($_POST['why_title'] ?? 'Why Indian Founders Choose VenturesNodes Over Traditional Brokers'),
                'subtitle' => trim($_POST['why_subtitle'] ?? 'The government grant and MSME advisory landscape is crowded with middlemen and generic agents. Here is how our institutional advisory methodology protects your business and maximizes sanction probability.')
            ],
            'fundingRoadmap' => [
                'badge' => trim($_POST['roadmap_badge'] ?? 'The Systematic Methodology'),
                'title' => trim($_POST['roadmap_title'] ?? 'The 4-Phase Roadmap to Securing Sovereign Capital'),
                'subtitle' => trim($_POST['roadmap_subtitle'] ?? 'From initial diagnostic audit to final committee defense and tranche release—our structured execution model leaves nothing to chance.')
            ],
            'founderFaq' => [
                'badge' => trim($_POST['faq_badge'] ?? 'Founder Intelligence & FAQs'),
                'title' => trim($_POST['faq_title'] ?? 'Clear Answers to Critical Funding & Compliance Questions'),
                'subtitle' => trim($_POST['faq_subtitle'] ?? 'Everything you need to know about equity dilution, statutory compliance, scheme timelines, and jury evaluation criteria.')
            ],
            'finalCta' => [
                'badge' => trim($_POST['final_badge'] ?? 'Free Founder Strategy Briefing'),
                'title' => trim($_POST['final_title'] ?? 'Ready to Secure Non-Dilutive Capital & Scale Your Enterprise?'),
                'description' => trim($_POST['final_desc'] ?? 'Book your free 1-on-1 strategy session with our senior scheme advisors. We evaluate your grant eligibility, audit statutory prerequisites, and chart your path to sovereign capital.'),
                'buttonText' => trim($_POST['final_btn'] ?? 'Book Consultation for Free')
            ]
        ];
    } elseif ($target_page === 'services') {
        $content = [
            'hero' => [
                'badge' => trim($_POST['hero_badge'] ?? 'Comprehensive Scheme & Advisory Catalog'),
                'title' => trim($_POST['hero_title'] ?? 'Empowering Indian Startups with Strategic Consulting & Grants'),
                'description' => trim($_POST['hero_description'] ?? '')
            ],
            'search' => [
                'placeholder' => trim($_POST['search_placeholder'] ?? 'Search all services (e.g. Seed Fund, GST, Mobile App, AI Chatbots, PMEGP)...')
            ],
            'cta' => [
                'badge' => trim($_POST['cta_badge'] ?? 'Free 1-on-1 Strategy Session'),
                'title' => trim($_POST['cta_title'] ?? 'Need Guidance Selecting the Best Scheme for Your Business?'),
                'description' => trim($_POST['cta_desc'] ?? ''),
                'btnText' => trim($_POST['cta_btn_text'] ?? 'Book Free Strategy Call'),
                'btnLink' => trim($_POST['cta_btn_link'] ?? '/contact')
            ]
        ];
    } elseif ($target_page === 'about') {
        // Dynamic Features List
        $features = [];
        if (isset($_POST['story_feature_item']) && is_array($_POST['story_feature_item'])) {
            foreach ($_POST['story_feature_item'] as $f_item) {
                $f_item = trim($f_item);
                if (!empty($f_item)) $features[] = $f_item;
            }
        }
        if (empty($features) && !empty($_POST['story_features'])) {
            $features = array_filter(array_map('trim', explode("\n", $_POST['story_features'])));
        }

        // Dynamic Benefits Repeater
        $benefits = [];
        if (isset($_POST['ben_title']) && is_array($_POST['ben_title'])) {
            foreach ($_POST['ben_title'] as $k => $btitle) {
                $btitle = trim($btitle);
                $bdesc = trim($_POST['ben_desc'][$k] ?? '');
                $bicon = trim($_POST['ben_icon'][$k] ?? 'briefcase');
                if (!empty($btitle) || !empty($bdesc)) {
                    $benefits[] = ['title' => $btitle, 'description' => $bdesc, 'icon' => $bicon];
                }
            }
        }
        if (empty($benefits)) {
            for ($i = 0; $i < 4; $i++) {
                if (!empty($_POST["ben_title_$i"])) {
                    $benefits[] = ['title' => $_POST["ben_title_$i"], 'description' => $_POST["ben_desc_$i"] ?? '', 'icon' => 'briefcase'];
                }
            }
        }

        $content = [
            'hero' => [
                'title' => trim($_POST['hero_title'] ?? 'About Us'),
                'subtitle' => trim($_POST['hero_subtitle'] ?? '')
            ],
            'story' => [
                'subtitle' => trim($_POST['story_subtitle'] ?? 'Institutional Profile & Firm Genesis'),
                'title' => trim($_POST['story_title'] ?? 'Empowering Indian Startups Through Sovereign Capital & Rigorous Advisory'),
                'description' => trim($_POST['story_description'] ?? ''),
                'mission' => trim($_POST['story_mission'] ?? 'To democratize access to central and state startup schemes, ensuring high-potential founders across India secure sovereign funding without surrendering promoter equity.'),
                'vision' => trim($_POST['story_vision'] ?? 'To be India\'s most trusted executive startup advisory firm, recognized for research-driven DPR structuring, ethical transparency, and pan-India incubator alignment.'),
                'experienceYears' => trim($_POST['story_exp'] ?? 'Dedicated'),
                'features' => array_values($features),
                'mainImage' => trim($_POST['story_image'] ?? '')
            ],
            'benefits' => $benefits,
            'schemesBanner' => [
                'title' => trim($_POST['banner_title'] ?? ''),
                'description' => trim($_POST['banner_desc'] ?? ''),
                'btnText' => trim($_POST['banner_btn'] ?? 'Check Eligibility Now'),
                'btnLink' => trim($_POST['banner_link'] ?? '/eligibility')
            ]
        ];
    } elseif ($target_page === 'contact') {
        $content = [
            'hero' => [
                'title' => trim($_POST['hero_title'] ?? 'Contact Us'),
                'subtitle' => trim($_POST['hero_subtitle'] ?? '')
            ],
            'form' => [
                'title' => trim($_POST['form_title'] ?? 'Send Us a Message'),
                'subtitle' => trim($_POST['form_subtitle'] ?? ''),
                'submitBtnText' => trim($_POST['form_btn'] ?? 'Send Message'),
                'successMessage' => trim($_POST['form_success'] ?? 'Thank you! Your message has been sent.')
            ],
            'mapEmbedUrl' => trim($_POST['map_embed'] ?? '')
        ];
    } elseif ($target_page === 'assessment') {
        $content = [
            'hero' => [
                'title' => trim($_POST['hero_title'] ?? 'Startup Funding Readiness Assessment'),
                'subtitle' => trim($_POST['hero_subtitle'] ?? 'Free Eligibility Check'),
                'description' => trim($_POST['hero_description'] ?? '')
            ]
        ];
    } elseif ($target_page === 'eligibility') {
        $content = [
            'hero' => [
                'title' => trim($_POST['hero_title'] ?? 'Check Your Eligibility'),
                'subtitle' => trim($_POST['hero_subtitle'] ?? ''),
                'description' => trim($_POST['hero_description'] ?? '')
            ]
        ];
    } elseif ($target_page === 'location-jaipur') {
        $services_list = [];
        if (isset($_POST['location_service_item']) && is_array($_POST['location_service_item'])) {
            foreach ($_POST['location_service_item'] as $ls_item) {
                $ls_item = trim($ls_item);
                if (!empty($ls_item)) $services_list[] = $ls_item;
            }
        }
        if (empty($services_list) && !empty($_POST['location_services'])) {
            $services_list = array_filter(array_map('trim', explode("\n", $_POST['location_services'])));
        }
        $content = [
            'hero' => [
                'title' => trim($_POST['hero_title'] ?? 'Startup & MSME Consultant in Jaipur'),
                'subtitle' => trim($_POST['hero_subtitle'] ?? '')
            ],
            'title' => trim($_POST['loc_title'] ?? 'Expert Startup Consulting in Jaipur, Rajasthan'),
            'description' => trim($_POST['loc_description'] ?? ''),
            'servicesList' => array_values($services_list),
            'officeDetails' => [
                'name' => trim($_POST['office_name'] ?? 'VenturesNodes Business Solution'),
                'address' => trim($_POST['office_address'] ?? ''),
                'phone' => trim($_POST['office_phone'] ?? ''),
                'email' => trim($_POST['office_email'] ?? '')
            ]
        ];
    } else {
        // Generic / Custom Page
        $content = [
            'hero' => [
                'badge' => trim($_POST['hero_badge'] ?? 'VenturesNodes Advisory'),
                'title' => trim($_POST['hero_title'] ?? ucfirst(str_replace('-', ' ', $target_page))),
                'subtitle' => trim($_POST['hero_subtitle'] ?? ''),
                'description' => trim($_POST['hero_description'] ?? '')
            ]
        ];
    }

    // Attach custom blocks from Modular Builder
    $custom_blocks = json_decode($_POST['custom_blocks_json'] ?? '[]', true);
    if (!is_array($custom_blocks)) {
        $custom_blocks = [];
    }
    $content['custom_blocks'] = $custom_blocks;

    $json_to_save = json_encode($content, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    $page_title_to_save = trim($_POST['page_title_custom'] ?? ucfirst(str_replace('-', ' ', $target_page)));
    
    $stmt = $db->prepare("INSERT OR REPLACE INTO pages_content (page_slug, page_title, content_json, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)");
    $stmt->execute([$target_page, $page_title_to_save, $json_to_save]);

    // Simultaneous SEO Metadata Persistence for this Page
    $canonical_seo_slug = ($target_page === 'home') ? '/' : (($target_page === 'location-jaipur') ? '/location/jaipur' : '/' . $target_page);
    save_seo_for_url($db, $canonical_seo_slug, $_POST);

    // Also sync JSON files
    sync_all_to_json($db);

    set_flash_message('success', ucfirst(str_replace('-', ' ', $target_page)) . ' page content and SEO settings saved successfully!');
    header("Location: pages.php?page=" . urlencode($target_page));
    exit;
}

// Load Content for Current Tab
$data = get_page_content($db, $active_tab);
?>

<?php
$standard_slugs = ['home', 'services', 'about', 'contact', 'assessment', 'eligibility', 'location-jaipur'];
$custom_pages_query = $db->query("SELECT page_slug, page_title FROM pages_content WHERE page_slug NOT IN ('home', 'services', 'about', 'contact', 'assessment', 'eligibility', 'location-jaipur') ORDER BY id ASC")->fetchAll(PDO::FETCH_ASSOC);
?>

<!-- Tab Navigation Bar -->
<div class="tabs" style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 24px;">
    <div style="display: flex; flex-wrap: wrap; gap: 6px;">
        <a href="pages.php?page=home" class="tab-item <?php echo $active_tab === 'home' ? 'active' : ''; ?>">🏠 Home</a>
        <a href="pages.php?page=services" class="tab-item <?php echo $active_tab === 'services' ? 'active' : ''; ?>">💼 Services</a>
        <a href="pages.php?page=about" class="tab-item <?php echo $active_tab === 'about' ? 'active' : ''; ?>">ℹ️ About</a>
        <a href="pages.php?page=contact" class="tab-item <?php echo $active_tab === 'contact' ? 'active' : ''; ?>">📞 Contact</a>
        <a href="pages.php?page=assessment" class="tab-item <?php echo $active_tab === 'assessment' ? 'active' : ''; ?>">📝 Assessment</a>
        <a href="pages.php?page=eligibility" class="tab-item <?php echo $active_tab === 'eligibility' ? 'active' : ''; ?>">🛡️ Eligibility</a>
        <a href="pages.php?page=location-jaipur" class="tab-item <?php echo $active_tab === 'location-jaipur' ? 'active' : ''; ?>">📍 Jaipur</a>

        <?php foreach ($custom_pages_query as $cp): ?>
            <a href="pages.php?page=<?php echo urlencode($cp['page_slug']); ?>" class="tab-item <?php echo $active_tab === $cp['page_slug'] ? 'active' : ''; ?>">
                📄 <?php echo htmlspecialchars($cp['page_title']); ?>
            </a>
        <?php endforeach; ?>
    </div>

    <div>
        <button type="button" class="btn btn-sm btn-primary" onclick="openNewPageModal()" style="font-weight: 700; border-radius: 8px;">+ New Custom Page</button>
    </div>
</div>

<!-- Modal for New Custom Page -->
<div id="new_page_modal" style="display: none; position: fixed; inset: 0; background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(4px); z-index: 9999; align-items: center; justify-content: center;">
    <div style="background: #ffffff; border-radius: 16px; padding: 28px; width: 100%; max-width: 480px; box-shadow: 0 20px 40px rgba(0,0,0,0.2);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px;">
            <h3 style="font-size: 18px; font-weight: 800; color: #0f172a; margin: 0;">Create New Website Page</h3>
            <button type="button" onclick="closeNewPageModal()" style="background: none; border: none; font-size: 22px; cursor: pointer; color: #64748b;">&times;</button>
        </div>
        <form method="POST" action="pages.php">
            <input type="hidden" name="action" value="create_page">
            <div class="form-group" style="margin-bottom: 14px;">
                <label class="form-label" style="font-weight: 700;">Page Title</label>
                <input type="text" id="new_page_title" name="new_page_title" placeholder="e.g. Rajasthan Startup Guide" required style="width: 100%;" oninput="autoSlugPage(this.value)">
            </div>
            <div class="form-group" style="margin-bottom: 20px;">
                <label class="form-label" style="font-weight: 700;">URL Slug</label>
                <input type="text" id="new_page_slug" name="new_page_slug" placeholder="e.g. rajasthan-startup-guide" required style="width: 100%;">
                <div style="font-size: 11.5px; color: #64748b; margin-top: 4px;">Public URL will be: <code>venturesnodes.com/<span id="slug_preview">rajasthan-startup-guide</span></code></div>
            </div>
            <div style="display: flex; justify-content: flex-end; gap: 10px;">
                <button type="button" class="btn btn-secondary" onclick="closeNewPageModal()">Cancel</button>
                <button type="submit" class="btn btn-primary">Create Page &rarr;</button>
            </div>
        </form>
    </div>
</div>

<!-- HOME PAGE FORM -->
<?php if ($active_tab === 'home'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="home">

        <!-- Hero Section -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">1. Hero Section</div>
                    <div class="card-subtitle">Primary banner above the fold on the homepage</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Badge Text</label>
                    <input type="text" name="hero_badge" value="<?php echo htmlspecialchars($data['hero']['badge'] ?? 'Strategic IT & Business Advisory'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Headline Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'A Focused Startup Consultancy'); ?>" required>
                    <div class="form-hint">The last two words will automatically have a bright cyan gradient accent</div>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Description</label>
                    <textarea name="hero_description" rows="3"><?php echo htmlspecialchars($data['hero']['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Primary Button Text</label>
                    <input type="text" name="hero_pbtn_text" value="<?php echo htmlspecialchars($data['hero']['primaryBtnText'] ?? 'Explore Our Services'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Primary Button Link</label>
                    <input type="text" name="hero_pbtn_link" value="<?php echo htmlspecialchars($data['hero']['primaryBtnLink'] ?? '/services'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Secondary Button Text</label>
                    <input type="text" name="hero_sbtn_text" value="<?php echo htmlspecialchars($data['hero']['secondaryBtnText'] ?? 'Book Strategic Consultation'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Secondary Button Link</label>
                    <input type="text" name="hero_sbtn_link" value="<?php echo htmlspecialchars($data['hero']['secondaryBtnLink'] ?? '/contact'); ?>">
                </div>
            </div>
        </div>

        <!-- Stats Counters (Dynamic Repeater) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">2. Stats Counters</div>
                    <div class="card-subtitle">Credibility metrics displayed below the hero (add, remove, or customize as many as you need)</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addStatRow()">+ Add Metric</button>
            </div>

            <div id="stats_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px;">
                <?php 
                $stats_items = $data['stats'] ?? [
                    ['value' => '1-on-1', 'label' => 'Dedicated Scheme Advisory', 'icon' => 'briefcase'],
                    ['value' => 'Pan-India', 'label' => 'Startup & MSME Reach', 'icon' => 'globe'],
                    ['value' => 'Founder-First', 'label' => 'Personalized Handholding', 'icon' => 'users'],
                    ['value' => '100%', 'label' => 'Transparent & Genuine Process', 'icon' => 'shield']
                ];
                foreach ($stats_items as $sIdx => $st): 
                ?>
                    <div class="stat-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Metric #<span class="stat-num"><?php echo $sIdx + 1; ?></span></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Value (e.g. 1-on-1, Official, 100%)</label>
                            <input type="text" name="stat_val[]" value="<?php echo htmlspecialchars($st['value'] ?? ''); ?>" placeholder="e.g. 1-on-1" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Label Description</label>
                            <input type="text" name="stat_lbl[]" value="<?php echo htmlspecialchars($st['label'] ?? ''); ?>" placeholder="e.g. Dedicated Scheme Advisory">
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Icon Style</label>
                            <select name="stat_icon[]">
                                <option value="bank" <?php echo ($st['icon'] ?? '') === 'bank' ? 'selected' : ''; ?>>Banknote (Funding)</option>
                                <option value="shield" <?php echo ($st['icon'] ?? '') === 'shield' ? 'selected' : ''; ?>>Shield (Compliance)</option>
                                <option value="users" <?php echo ($st['icon'] ?? '') === 'users' ? 'selected' : ''; ?>>Users (Startups)</option>
                                <option value="globe" <?php echo ($st['icon'] ?? '') === 'globe' ? 'selected' : ''; ?>>Globe (Pan-India)</option>
                                <option value="briefcase" <?php echo ($st['icon'] ?? '') === 'briefcase' ? 'selected' : ''; ?>>Briefcase (Experience)</option>
                                <option value="file" <?php echo ($st['icon'] ?? '') === 'file' ? 'selected' : ''; ?>>FileText (Approvals)</option>
                            </select>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Process / Roadmap Steps (Dynamic Repeater) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">3. Methodology & Process Pillars</div>
                    <div class="card-subtitle">Strategic pillars guiding founders from incubation to scale (add or remove pillars)</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addProcessRow()">+ Add Pillar</button>
            </div>

            <div id="process_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px;">
                <?php 
                $process_items = $data['process'] ?? [
                    ['title' => 'Company Setup & Compliance', 'description' => 'Launch your business correctly with zero compliance headaches.'],
                    ['title' => 'Government Grants & Funds', 'description' => 'Unlock seed funding and non-dilutive capital for your venture.'],
                    ['title' => 'Strategic Consultancy', 'description' => 'Expert guidance for pitch decks and scalable business models.'],
                    ['title' => 'Digital Ecosystem & Scale', 'description' => 'Accelerate your market reach with digital transformation.']
                ];
                foreach ($process_items as $pIdx => $proc): 
                ?>
                    <div class="process-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--secondary);">Pillar #<span class="proc-num"><?php echo $pIdx + 1; ?></span></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Pillar Title</label>
                            <input type="text" name="proc_title[]" value="<?php echo htmlspecialchars($proc['title'] ?? ''); ?>" placeholder="e.g. Government Grants & Funds" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Pillar Description</label>
                            <textarea name="proc_desc[]" rows="2" placeholder="Brief explanation of advisory scope..."><?php echo htmlspecialchars($proc['description'] ?? ''); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Ecosystem & Incubation Section -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">4. Incubation & Ecosystem Support Section</div>
                    <div class="card-subtitle">High-impact section highlighting pan-India reach</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Subtitle Badge</label>
                    <input type="text" name="about_subtitle" value="<?php echo htmlspecialchars($data['about']['subtitle'] ?? 'Ecosystem Support'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Title Headline</label>
                    <input type="text" name="about_title" value="<?php echo htmlspecialchars($data['about']['title'] ?? ''); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description Text</label>
                    <textarea name="about_description" rows="3"><?php echo htmlspecialchars($data['about']['description'] ?? ''); ?></textarea>
                </div>
                <!-- Highlight Card 1 -->
                <div class="form-group">
                    <label class="form-label">Feature Card 1 — Main Heading</label>
                    <input type="text" name="about_card1_title" value="<?php echo htmlspecialchars($data['about']['card1Title'] ?? $data['about']['centersCount'] ?? 'Pan-India'); ?>" placeholder="e.g. Pan-India">
                </div>
                <div class="form-group">
                    <label class="form-label">Feature Card 1 — Sub-label</label>
                    <input type="text" name="about_card1_sub" value="<?php echo htmlspecialchars($data['about']['card1Subtitle'] ?? 'Institutional Network'); ?>" placeholder="e.g. Institutional Network">
                </div>

                <!-- Highlight Card 2 -->
                <div class="form-group">
                    <label class="form-label">Feature Card 2 — Main Heading</label>
                    <input type="text" name="about_card2_title" value="<?php echo htmlspecialchars($data['about']['card2Title'] ?? $data['about']['presenceText'] ?? 'Reach'); ?>" placeholder="e.g. Reach">
                </div>
                <div class="form-group">
                    <label class="form-label">Feature Card 2 — Sub-label</label>
                    <input type="text" name="about_card2_sub" value="<?php echo htmlspecialchars($data['about']['card2Subtitle'] ?? 'Pan-India Advisory'); ?>" placeholder="e.g. Pan-India Advisory">
                </div>

                <!-- Floating Badge on Image -->
                <div class="form-group">
                    <label class="form-label">Image Floating Badge — Main Text</label>
                    <input type="text" name="about_trusted" value="<?php echo htmlspecialchars($data['about']['trustedText'] ?? 'Empowering MSMEs'); ?>" placeholder="e.g. Empowering MSMEs">
                </div>
                <div class="form-group">
                    <label class="form-label">Image Floating Badge — Sub-label</label>
                    <input type="text" name="about_trusted_sub" value="<?php echo htmlspecialchars($data['about']['trustedSub'] ?? 'Partner Network'); ?>" placeholder="e.g. Partner Network">
                </div>

                <!-- Action Button -->
                <div class="form-group">
                    <label class="form-label">Action Button Text</label>
                    <input type="text" name="about_btn_text" value="<?php echo htmlspecialchars($data['about']['buttonText'] ?? 'Schedule Strategic Briefing'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Action Button Destination Link</label>
                    <input type="text" name="about_btn_link" value="<?php echo htmlspecialchars($data['about']['buttonLink'] ?? '/contact'); ?>">
                </div>

                <!-- Image Picker with live upload and media library -->
                <?php echo render_image_picker('about_image', 'Featured Ecosystem & Incubation Image', $data['about']['image'] ?? '', ['hint' => 'Upload a high-resolution photo from your computer or pick from the media library to replace this section visual', 'aspect' => 'video']); ?>
            </div>
        </div>

        <!-- Video Reels Section (Dynamic Repeater) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">5. YouTube Video Reels</div>
                    <div class="card-subtitle">YouTube Shorts or video links shown in the founder reels carousel</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addReelRow()">+ Add Video Reel</button>
            </div>

            <div id="reels_container" style="display: flex; flex-direction: column; gap: 12px;">
                <?php 
                $reels_items = $data['reels'] ?? [
                    ['videoUrl' => 'https://www.youtube.com/shorts/3iZk3zJ2N-8'],
                    ['videoUrl' => 'https://www.youtube.com/shorts/7N_7T3f_Tf8'],
                    ['videoUrl' => 'https://www.youtube.com/shorts/3iZk3zJ2N-8']
                ];
                foreach ($reels_items as $rIdx => $rl): 
                ?>
                    <div class="reel-item-row" style="display: flex; gap: 12px; align-items: center; background: #f8fafc; padding: 12px 16px; border-radius: 10px; border: 1px solid var(--border-color);">
                        <span style="font-weight: 700; font-size: 12px; color: var(--primary); min-width: 60px;">Reel #<span class="reel-num"><?php echo $rIdx + 1; ?></span></span>
                        <input type="text" name="reel_url[]" value="<?php echo htmlspecialchars($rl['videoUrl'] ?? ''); ?>" placeholder="https://www.youtube.com/shorts/..." style="flex: 1; margin: 0;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times; Remove</button>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Lead Magnet -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">6. Lead Magnet Banner</div>
                    <div class="card-subtitle">Free guide download call-to-action banner</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Badge Text</label>
                    <input type="text" name="lead_badge" value="<?php echo htmlspecialchars($data['leadMagnet']['badge'] ?? 'Free Founder Resource'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="lead_title" value="<?php echo htmlspecialchars($data['leadMagnet']['title'] ?? ''); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description</label>
                    <textarea name="lead_description" rows="2"><?php echo htmlspecialchars($data['leadMagnet']['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Button Text</label>
                    <input type="text" name="lead_btn" value="<?php echo htmlspecialchars($data['leadMagnet']['btnText'] ?? 'Download Free Blueprint'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Download / Destination URL</label>
                    <input type="text" name="lead_file" value="<?php echo htmlspecialchars($data['leadMagnet']['fileUrl'] ?? '/contact'); ?>">
                </div>
            </div>
        </div>

        <!-- 7. Grant Matrix & Government Schemes Hub -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">7. Interactive Grant Matrix Hub</div>
                    <div class="card-subtitle">Filterable schemes & sovereign capital hub (SISFS, PMEGP, BIRAC BIG, CGTMSE, RKVY RAFTAAR)</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="grant_badge" value="<?php echo htmlspecialchars($data['grantMatrix']['badge'] ?? 'Sovereign Funding & Non-Dilutive Capital Hub'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="grant_title" value="<?php echo htmlspecialchars($data['grantMatrix']['title'] ?? 'Central & State Government Schemes for Indian Startups'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Subheading / Description</label>
                    <textarea name="grant_subtitle" rows="2"><?php echo htmlspecialchars($data['grantMatrix']['subtitle'] ?? 'Discover equity-free grants, credit-linked capital subsidies, and statutory tax exemptions tailored to your venture\'s stage and sector.'); ?></textarea>
                </div>
            </div>
        </div>

        <!-- 8. Why Choose Us (VenturesNodes vs Brokers) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">8. Why Choose Us Comparison Matrix</div>
                    <div class="card-subtitle">Direct honest comparison highlighting our institutional DPR & ISMC pitch preparation vs traditional commission agents</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="why_badge" value="<?php echo htmlspecialchars($data['whyChooseUs']['badge'] ?? 'The Integrity Difference'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="why_title" value="<?php echo htmlspecialchars($data['whyChooseUs']['title'] ?? 'Why Indian Founders Choose VenturesNodes Over Traditional Brokers'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Subheading / Description</label>
                    <textarea name="why_subtitle" rows="2"><?php echo htmlspecialchars($data['whyChooseUs']['subtitle'] ?? 'The government grant and MSME advisory landscape is crowded with middlemen and generic agents. Here is how our institutional advisory methodology protects your business and maximizes sanction probability.'); ?></textarea>
                </div>
            </div>
        </div>

        <!-- 9. 4-Phase Funding Execution Roadmap -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">9. 4-Phase Funding Execution Roadmap</div>
                    <div class="card-subtitle">Visual 4-step framework from Diagnostic -> DPR -> Incubator Matching -> ISMC Defense</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="roadmap_badge" value="<?php echo htmlspecialchars($data['fundingRoadmap']['badge'] ?? 'The Systematic Methodology'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="roadmap_title" value="<?php echo htmlspecialchars($data['fundingRoadmap']['title'] ?? 'The 4-Phase Roadmap to Securing Sovereign Capital'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Subheading / Description</label>
                    <textarea name="roadmap_subtitle" rows="2"><?php echo htmlspecialchars($data['fundingRoadmap']['subtitle'] ?? 'From initial diagnostic audit to final committee defense and tranche release—our structured execution model leaves nothing to chance.'); ?></textarea>
                </div>
            </div>
        </div>

        <!-- 10. Founder FAQ & Statutory Guidance -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">10. Founder FAQ & Statutory Guidance</div>
                    <div class="card-subtitle">Critical questions on equity dilution, 80-IAC tax holiday, and incubator committee rubrics</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="faq_badge" value="<?php echo htmlspecialchars($data['founderFaq']['badge'] ?? 'Founder Intelligence & FAQs'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="faq_title" value="<?php echo htmlspecialchars($data['founderFaq']['title'] ?? 'Clear Answers to Critical Funding & Compliance Questions'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Subheading / Description</label>
                    <textarea name="faq_subtitle" rows="2"><?php echo htmlspecialchars($data['founderFaq']['subtitle'] ?? 'Everything you need to know about equity dilution, statutory compliance, scheme timelines, and jury evaluation criteria.'); ?></textarea>
                </div>
            </div>
        </div>

        <!-- 11. Final Book Consultation for Free Banner -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">11. Final "Book Consultation for Free" Banner</div>
                    <div class="card-subtitle">High-impact pre-footer call to action banner</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="final_badge" value="<?php echo htmlspecialchars($data['finalCta']['badge'] ?? 'Free Founder Strategy Briefing'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="final_title" value="<?php echo htmlspecialchars($data['finalCta']['title'] ?? 'Ready to Secure Non-Dilutive Capital & Scale Your Enterprise?'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description</label>
                    <textarea name="final_desc" rows="2"><?php echo htmlspecialchars($data['finalCta']['description'] ?? 'Book your free 1-on-1 strategy session with our senior scheme advisors. We evaluate your grant eligibility, audit statutory prerequisites, and chart your path to sovereign capital.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Button Text</label>
                    <input type="text" name="final_btn" value="<?php echo htmlspecialchars($data['finalCta']['buttonText'] ?? 'Book Consultation for Free'); ?>">
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'VenturesNodes') . ' | Startup & MSME Consulting',
            'default_desc' => $data['hero']['description'] ?? 'VenturesNodes empowers founders and startups with government funding, seed grants, and strategic growth.',
            'default_schema_type' => 'WebPage'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Home Page Content & SEO &rarr;
        </button>
    </form>

<!-- SERVICES PAGE FORM -->
<?php elseif ($active_tab === 'services'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="services">

        <!-- Hero Section -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">1. Services Catalog Hero Banner</div>
                    <div class="card-subtitle">Header banner displayed at the top of /services</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Badge Text</label>
                    <input type="text" name="hero_badge" value="<?php echo htmlspecialchars($data['hero']['badge'] ?? 'Comprehensive Scheme & Advisory Catalog'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Main Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'Empowering Indian Startups with Strategic Consulting & Grants'); ?>" required>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Description</label>
                    <textarea name="hero_description" rows="3"><?php echo htmlspecialchars($data['hero']['description'] ?? 'Explore over 50+ government schemes, seed funding initiatives, corporate incorporation services, and enterprise digital solutions designed to fuel your business growth from incubation to scale.'); ?></textarea>
                </div>
            </div>
        </div>

        <!-- Search Bar Section -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">2. Live Catalog Search Bar</div>
                    <div class="card-subtitle">Placeholder and search guidance for founders</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Search Input Placeholder</label>
                    <input type="text" name="search_placeholder" value="<?php echo htmlspecialchars($data['search']['placeholder'] ?? 'Search all services (e.g. Seed Fund, GST, Mobile App, AI Chatbots, PMEGP)...'); ?>">
                </div>
            </div>
        </div>

        <!-- Bottom CTA Banner Section -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">3. Bottom Advisory Consultation Banner</div>
                    <div class="card-subtitle">High-converting founder consultation banner at the bottom of the catalog</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Banner Small Badge</label>
                    <input type="text" name="cta_badge" value="<?php echo htmlspecialchars($data['cta']['badge'] ?? 'Free 1-on-1 Strategy Session'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="cta_title" value="<?php echo htmlspecialchars($data['cta']['title'] ?? 'Need Guidance Selecting the Best Scheme for Your Business?'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description Text</label>
                    <textarea name="cta_desc" rows="3"><?php echo htmlspecialchars($data['cta']['description'] ?? 'Our senior startup consultants evaluate your business model, entity type, and funding requirements to match you with the highest-probability government grants and advisory programs.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Button Label</label>
                    <input type="text" name="cta_btn_text" value="<?php echo htmlspecialchars($data['cta']['btnText'] ?? 'Book Free Strategy Call'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Button Destination URL</label>
                    <input type="text" name="cta_btn_link" value="<?php echo htmlspecialchars($data['cta']['btnLink'] ?? '/contact'); ?>">
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/services';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'Startup Consulting Services') . ' | VenturesNodes',
            'default_desc' => $data['hero']['subtitle'] ?? 'Browse comprehensive startup funding schemes, seed grants, and incubation consultancy by VenturesNodes.',
            'default_schema_type' => 'Service'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Services Catalog Content & SEO &rarr;
        </button>
    </form>

<!-- ABOUT PAGE FORM -->
<?php elseif ($active_tab === 'about'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="about">

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Page Hero</div>
                    <div class="card-subtitle">Top header title on the about page</div>
                </div>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Hero Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'About Us'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Hero Subtitle</label>
                    <input type="text" name="hero_subtitle" value="<?php echo htmlspecialchars($data['hero']['subtitle'] ?? ''); ?>">
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Our Story & Mission</div>
                    <div class="card-subtitle">Main body narrative with features bullet list</div>
                </div>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Subtitle</label>
                    <input type="text" name="story_subtitle" value="<?php echo htmlspecialchars($data['story']['subtitle'] ?? 'Our Story'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="story_title" value="<?php echo htmlspecialchars($data['story']['title'] ?? 'Empowering Your Business Journey'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Story Description</label>
                    <textarea name="story_description" rows="4"><?php echo htmlspecialchars($data['story']['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Firm Mission</label>
                    <textarea name="story_mission" rows="3"><?php echo htmlspecialchars($data['story']['mission'] ?? 'To democratize access to central and state startup schemes, ensuring high-potential founders across India secure sovereign funding without surrendering promoter equity.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Firm Vision</label>
                    <textarea name="story_vision" rows="3"><?php echo htmlspecialchars($data['story']['vision'] ?? 'To be India\'s most trusted executive startup advisory firm, recognized for research-driven DPR structuring, ethical transparency, and pan-India incubator alignment.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Experience Counter</label>
                    <input type="text" name="story_exp" value="<?php echo htmlspecialchars($data['story']['experienceYears'] ?? '10+'); ?>">
                </div>
                <?php echo render_image_picker('story_image', 'About Us Story Featured Visual', $data['story']['mainImage'] ?? '', ['hint' => 'Upload from computer or select from media library', 'aspect' => 'video']); ?>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <label class="form-label" style="margin: 0;">Key Features / Bullet Points</label>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="addStoryFeatureRow()">+ Add Bullet Point</button>
                    </div>
                    <div id="story_features_container" style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 8px;">
                        <?php 
                        $story_feats = $data['story']['features'] ?? ['Expert Consultation', 'End-to-end Compliance', 'Government Grants Strategy', 'Seed Funding Access'];
                        foreach ($story_feats as $sf): 
                        ?>
                            <div style="display: flex; gap: 10px; align-items: center;">
                                <span style="color: var(--primary); font-weight: bold;">✔</span>
                                <input type="text" name="story_feature_item[]" value="<?php echo htmlspecialchars($sf); ?>" style="flex: 1; margin: 0;">
                                <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                            </div>
                        <?php endforeach; ?>
                    </div>
                    <div class="form-hint">Founder guidance checklist highlighted in the story section</div>
                </div>
            </div>
        </div>

        <!-- Core Benefits (Dynamic Repeater) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Core Strategic Pillars & Benefits</div>
                    <div class="card-subtitle">Value propositions shown on the about page (add or remove pillars)</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addAboutBenefitRow()">+ Add Benefit Pillar</button>
            </div>
            <div id="about_benefits_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px;">
                <?php 
                $about_benefits = $data['benefits'] ?? [
                    ['title' => 'Tailored Solutions', 'description' => 'Custom strategies designed specifically for your industry and stage of growth.', 'icon' => 'briefcase'],
                    ['title' => 'Nationwide Reach', 'description' => 'Access a network of resources and incubation centers across India.', 'icon' => 'globe'],
                    ['title' => 'Proven Success', 'description' => 'Dedicated to driving high success rates for MSMEs.', 'icon' => 'shield']
                ];
                foreach ($about_benefits as $bIdx => $ben): 
                ?>
                    <div class="ben-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Benefit Pillar #<span class="ben-num"><?php echo $bIdx + 1; ?></span></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Title</label>
                            <input type="text" name="ben_title[]" value="<?php echo htmlspecialchars($ben['title'] ?? ''); ?>" placeholder="e.g. Tailored Solutions" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Description</label>
                            <textarea name="ben_desc[]" rows="2" placeholder="Explain this benefit..."><?php echo htmlspecialchars($ben['description'] ?? ''); ?></textarea>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Icon Style</label>
                            <select name="ben_icon[]">
                                <option value="briefcase" <?php echo ($ben['icon'] ?? '') === 'briefcase' ? 'selected' : ''; ?>>Briefcase (Professional)</option>
                                <option value="globe" <?php echo ($ben['icon'] ?? '') === 'globe' ? 'selected' : ''; ?>>Globe (Nationwide)</option>
                                <option value="shield" <?php echo ($ben['icon'] ?? '') === 'shield' ? 'selected' : ''; ?>>Shield (Trust & Proof)</option>
                                <option value="award" <?php echo ($ben['icon'] ?? '') === 'award' ? 'selected' : ''; ?>>Award (Excellence)</option>
                                <option value="zap" <?php echo ($ben['icon'] ?? '') === 'zap' ? 'selected' : ''; ?>>Zap (Speed & Efficiency)</option>
                            </select>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Govt Schemes Banner CTA</div>
                </div>
            </div>
            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Banner Headline</label>
                    <input type="text" name="banner_title" value="<?php echo htmlspecialchars($data['schemesBanner']['title'] ?? ''); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Banner Description</label>
                    <textarea name="banner_desc" rows="2"><?php echo htmlspecialchars($data['schemesBanner']['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Button Text</label>
                    <input type="text" name="banner_btn" value="<?php echo htmlspecialchars($data['schemesBanner']['btnText'] ?? 'Check Eligibility Now'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Button Link</label>
                    <input type="text" name="banner_link" value="<?php echo htmlspecialchars($data['schemesBanner']['btnLink'] ?? '/eligibility'); ?>">
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/about';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'About VenturesNodes') . ' | Startup Advisors',
            'default_desc' => $data['story']['description'] ?? 'Learn about VenturesNodes, our mission to support Indian entrepreneurs, and our proven track record.',
            'default_schema_type' => 'Organization'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save About Page Content & SEO &rarr;
        </button>
    </form>

<!-- CONTACT PAGE FORM -->
<?php elseif ($active_tab === 'contact'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="contact">

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Contact Page Details</div>
                    <div class="card-subtitle">Note: Address and Phone Numbers are updated globally from Site Settings</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Hero Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'Contact Us'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Hero Subtitle</label>
                    <input type="text" name="hero_subtitle" value="<?php echo htmlspecialchars($data['hero']['subtitle'] ?? 'Get in touch with our expert startup consultants'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Form Title</label>
                    <input type="text" name="form_title" value="<?php echo htmlspecialchars($data['form']['title'] ?? 'Send Us a Message'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Form Submit Button Text</label>
                    <input type="text" name="form_btn" value="<?php echo htmlspecialchars($data['form']['submitBtnText'] ?? 'Send Message'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Form Subtitle / Intro</label>
                    <textarea name="form_subtitle" rows="2"><?php echo htmlspecialchars($data['form']['subtitle'] ?? ''); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Success Message after Submission</label>
                    <input type="text" name="form_success" value="<?php echo htmlspecialchars($data['form']['successMessage'] ?? 'Thank you! Your message has been sent.'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Google Maps Embed iframe URL (src attribute only)</label>
                    <textarea name="map_embed" rows="3"><?php echo htmlspecialchars($data['mapEmbedUrl'] ?? ''); ?></textarea>
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/contact';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'Contact VenturesNodes') . ' | Book Free Consultation',
            'default_desc' => $data['hero']['subtitle'] ?? 'Reach out to VenturesNodes for expert guidance on government funding, grants, and startup scaling.',
            'default_schema_type' => 'ContactPage'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Contact Page Content & SEO &rarr;
        </button>
    </form>

<!-- ASSESSMENT PAGE FORM -->
<?php elseif ($active_tab === 'assessment'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="assessment">

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Startup Funding Readiness Assessment Page</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Badge Subtitle</label>
                    <input type="text" name="hero_subtitle" value="<?php echo htmlspecialchars($data['hero']['subtitle'] ?? 'Free Eligibility Check'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'Startup Funding Readiness Assessment'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description Text</label>
                    <textarea name="hero_description" rows="3"><?php echo htmlspecialchars($data['hero']['description'] ?? ''); ?></textarea>
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/assessment';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'Startup Funding Readiness Assessment') . ' | VenturesNodes',
            'default_desc' => $data['hero']['description'] ?? 'Evaluate your startup’s readiness for government schemes and grants with our instant evaluation scorecard.',
            'default_schema_type' => 'WebPage'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Assessment Content & SEO &rarr;
        </button>
    </form>

<!-- ELIGIBILITY PAGE FORM -->
<?php elseif ($active_tab === 'eligibility'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="eligibility">

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Eligibility Checker Page</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Headline Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'Check Your Eligibility'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Subtitle</label>
                    <input type="text" name="hero_subtitle" value="<?php echo htmlspecialchars($data['hero']['subtitle'] ?? ''); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description Text</label>
                    <textarea name="hero_description" rows="3"><?php echo htmlspecialchars($data['hero']['description'] ?? ''); ?></textarea>
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/eligibility';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'Check Government Scheme Eligibility') . ' | VenturesNodes',
            'default_desc' => $data['hero']['description'] ?? 'Instant eligibility calculator for SISFS, MSME, and Indian startup development programs.',
            'default_schema_type' => 'WebPage'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Eligibility Content & SEO &rarr;
        </button>
    </form>

<!-- LOCATION JAIPUR FORM -->
<?php elseif ($active_tab === 'location-jaipur'): ?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="location-jaipur">

        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Jaipur Location Local SEO Page</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Hero Title</label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? 'Startup & MSME Consultant in Jaipur'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Hero Subtitle</label>
                    <input type="text" name="hero_subtitle" value="<?php echo htmlspecialchars($data['hero']['subtitle'] ?? ''); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="loc_title" value="<?php echo htmlspecialchars($data['title'] ?? 'Expert Startup Consulting in Jaipur, Rajasthan'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description Narrative</label>
                    <textarea name="loc_description" rows="3"><?php echo htmlspecialchars($data['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                        <label class="form-label" style="margin: 0;">Local Services List</label>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="addLocationServiceRow()">+ Add Service Item</button>
                    </div>
                    <div id="location_services_container" style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 8px;">
                        <?php 
                        $loc_services = $data['servicesList'] ?? [
                            'Startup India Registration Jaipur: Get recognized by DPIIT with our expert help.',
                            'MSME Consultant Jaipur: Udyam registration and compliance made easy for local businesses.',
                            'Funding & Grant Assistance: Navigate Rajasthan state grants, RKVY RAFTAAR, and Seed Fund schemes.',
                            'Incubation Support: Connect with top incubators in Jaipur and across India.'
                        ];
                        foreach ($loc_services as $ls): 
                        ?>
                            <div style="display: flex; gap: 10px; align-items: center;">
                                <span style="color: var(--primary); font-weight: bold;">📌</span>
                                <input type="text" name="location_service_item[]" value="<?php echo htmlspecialchars($ls); ?>" style="flex: 1; margin: 0;">
                                <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Office Entity Name</label>
                    <input type="text" name="office_name" value="<?php echo htmlspecialchars($data['officeDetails']['name'] ?? 'VenturesNodes Business Solution'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Local Phone</label>
                    <input type="text" name="office_phone" value="<?php echo htmlspecialchars($data['officeDetails']['phone'] ?? '+91 70231 49122'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Local Address</label>
                    <textarea name="office_address" rows="2"><?php echo htmlspecialchars($data['officeDetails']['address'] ?? ''); ?></textarea>
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/location/jaipur';
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? 'Startup & MSME Consultant in Jaipur') . ' | VenturesNodes',
            'default_desc' => $data['loc_description'] ?? 'Premier startup consulting in Jaipur, Rajasthan. Grants, SISFS, iStart, and business acceleration support.',
            'default_schema_type' => 'LocalBusiness'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Jaipur Location Content & SEO &rarr;
        </button>
    </form>

<!-- GENERIC / CUSTOM PAGE EDITOR -->
<?php else: 
    $custom_page_title = $data['hero']['title'] ?? ucfirst(str_replace('-', ' ', $active_tab));
?>
    <form method="POST" action="pages.php">
        <input type="hidden" name="page_slug" value="<?php echo htmlspecialchars($active_tab); ?>">

        <div class="card">
            <div class="card-header" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <div class="card-title">Custom Page: <?php echo htmlspecialchars($custom_page_title); ?></div>
                    <div class="card-subtitle">Public URL: <a href="/<?php echo htmlspecialchars($active_tab); ?>" target="_blank" style="color: var(--primary); text-decoration: underline;">venturesnodes.com/<?php echo htmlspecialchars($active_tab); ?> &nearr;</a></div>
                </div>
                <a href="pages.php?action=delete_page&slug=<?php echo urlencode($active_tab); ?>" 
                   onclick="return confirm('Are you sure you want to permanently delete this custom page?')" 
                   class="btn btn-sm btn-danger" style="padding: 6px 14px; font-weight: 700;">🗑️ Delete Page</a>
            </div>

            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Page Navigation & Window Title <span style="color: red;">*</span></label>
                    <input type="text" name="page_title_custom" value="<?php echo htmlspecialchars($custom_page_title); ?>" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Hero Eyebrow Badge</label>
                    <input type="text" name="hero_badge" value="<?php echo htmlspecialchars($data['hero']['badge'] ?? 'VenturesNodes Advisory'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Hero Headline Title <span style="color: red;">*</span></label>
                    <input type="text" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? $custom_page_title); ?>" required>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Subtitle</label>
                    <input type="text" name="hero_subtitle" value="<?php echo htmlspecialchars($data['hero']['subtitle'] ?? ''); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Description</label>
                    <textarea name="hero_description" rows="3"><?php echo htmlspecialchars($data['hero']['description'] ?? ''); ?></textarea>
                </div>
            </div>
        </div>

        <!-- Modular Page Elements & Custom Blocks Builder -->
        <?php 
        $current_page_blocks = $data['custom_blocks'] ?? [];
        include __DIR__ . '/components/block_builder.php';
        ?>

        <!-- Integrated SEO Suite & SERP Optimizer -->
        <?php 
        $seo_url_slug = '/' . $active_tab;
        $seo_data = get_seo_for_url($db, $seo_url_slug);
        $seo_context = [
            'url_slug' => $seo_url_slug,
            'default_title' => ($data['hero']['title'] ?? $custom_page_title) . ' | VenturesNodes',
            'default_desc' => $data['hero']['description'] ?? $data['hero']['subtitle'] ?? 'VenturesNodes strategic consultation and ecosystem support.',
            'default_schema_type' => 'WebPage'
        ];
        include __DIR__ . '/components/seo_suite.php';
        ?>

        <button type="submit" class="btn btn-primary" style="padding: 14px 32px; font-size: 15px; margin-top: 20px;">
            Save Custom Page Content & SEO &rarr;
        </button>
    </form>
<?php endif; ?>

<!-- Dynamic Element Repeater Scripts -->
<script>
function addStatRow() {
    const container = document.getElementById('stats_container');
    const count = container.querySelectorAll('.stat-item-card').length + 1;
    const div = document.createElement('div');
    div.className = 'stat-item-card';
    div.style = 'padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;';
    div.innerHTML = `
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Metric #${count}</div>
        <div class="form-group" style="margin-bottom: 10px;">
            <label class="form-label" style="font-size: 11.5px;">Value (e.g. 1-on-1, Official, 100%)</label>
            <input type="text" name="stat_val[]" placeholder="e.g. 1-on-1" required>
        </div>
        <div class="form-group" style="margin-bottom: 10px;">
            <label class="form-label" style="font-size: 11.5px;">Label Description</label>
            <input type="text" name="stat_lbl[]" placeholder="e.g. Dedicated Scheme Advisory">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" style="font-size: 11.5px;">Icon Style</label>
            <select name="stat_icon[]">
                <option value="bank">Banknote (Funding)</option>
                <option value="shield">Shield (Compliance)</option>
                <option value="users">Users (Startups)</option>
                <option value="globe">Globe (Pan-India)</option>
                <option value="briefcase">Briefcase (Experience)</option>
                <option value="file">FileText (Approvals)</option>
            </select>
        </div>
    `;
    container.appendChild(div);
}

function addProcessRow() {
    const container = document.getElementById('process_container');
    const count = container.querySelectorAll('.process-item-card').length + 1;
    const div = document.createElement('div');
    div.className = 'process-item-card';
    div.style = 'padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;';
    div.innerHTML = `
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--secondary);">Pillar #${count}</div>
        <div class="form-group" style="margin-bottom: 10px;">
            <label class="form-label" style="font-size: 11.5px;">Pillar Title</label>
            <input type="text" name="proc_title[]" placeholder="e.g. New Strategic Pillar" required>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" style="font-size: 11.5px;">Pillar Description</label>
            <textarea name="proc_desc[]" rows="2" placeholder="Brief explanation of advisory scope..."></textarea>
        </div>
    `;
    container.appendChild(div);
}

function addReelRow() {
    const container = document.getElementById('reels_container');
    const count = container.querySelectorAll('.reel-item-row').length + 1;
    const div = document.createElement('div');
    div.className = 'reel-item-row';
    div.style = 'display: flex; gap: 12px; align-items: center; background: #f8fafc; padding: 12px 16px; border-radius: 10px; border: 1px solid var(--border-color);';
    div.innerHTML = `
        <span style="font-weight: 700; font-size: 12px; color: var(--primary); min-width: 60px;">Reel #${count}</span>
        <input type="text" name="reel_url[]" placeholder="https://www.youtube.com/shorts/..." style="flex: 1; margin: 0;">
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times; Remove</button>
    `;
    container.appendChild(div);
}

function addAboutBenefitRow() {
    const container = document.getElementById('about_benefits_container');
    const count = container.querySelectorAll('.ben-item-card').length + 1;
    const div = document.createElement('div');
    div.className = 'ben-item-card';
    div.style = 'padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;';
    div.innerHTML = `
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Benefit Pillar #${count}</div>
        <div class="form-group" style="margin-bottom: 10px;">
            <label class="form-label" style="font-size: 11.5px;">Title</label>
            <input type="text" name="ben_title[]" placeholder="e.g. Strategic Advantage" required>
        </div>
        <div class="form-group" style="margin-bottom: 10px;">
            <label class="form-label" style="font-size: 11.5px;">Description</label>
            <textarea name="ben_desc[]" rows="2" placeholder="Explain this benefit..."></textarea>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
            <label class="form-label" style="font-size: 11.5px;">Icon Style</label>
            <select name="ben_icon[]">
                <option value="briefcase">Briefcase (Professional)</option>
                <option value="globe">Globe (Nationwide)</option>
                <option value="shield">Shield (Trust & Proof)</option>
                <option value="award">Award (Excellence)</option>
                <option value="zap">Zap (Speed & Efficiency)</option>
            </select>
        </div>
    `;
    container.appendChild(div);
}

function addStoryFeatureRow() {
    const container = document.getElementById('story_features_container');
    const div = document.createElement('div');
    div.style = 'display: flex; gap: 10px; align-items: center;';
    div.innerHTML = `
        <span style="color: var(--primary); font-weight: bold;">✔</span>
        <input type="text" name="story_feature_item[]" placeholder="New key feature or milestone..." style="flex: 1; margin: 0;">
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(div);
}

function addLocationServiceRow() {
    const container = document.getElementById('location_services_container');
    const div = document.createElement('div');
    div.style = 'display: flex; gap: 10px; align-items: center;';
    div.innerHTML = `
        <span style="color: var(--primary); font-weight: bold;">📌</span>
        <input type="text" name="location_service_item[]" placeholder="Service Name: Description..." style="flex: 1; margin: 0;">
        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
    `;
    container.appendChild(div);
}

function openNewPageModal() {
    document.getElementById('new_page_modal').style.display = 'flex';
    document.getElementById('new_page_title').focus();
}

function closeNewPageModal() {
    document.getElementById('new_page_modal').style.display = 'none';
}

function autoSlugPage(val) {
    const slug = val.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const slugInput = document.getElementById('new_page_slug');
    if (!slugInput.dataset.manual) {
        slugInput.value = slug;
        document.getElementById('slug_preview').textContent = slug || 'new-page-slug';
    }
}

document.getElementById('new_page_slug').addEventListener('input', function() {
    this.dataset.manual = "true";
    document.getElementById('slug_preview').textContent = this.value || 'new-page-slug';
});
</script>

<?php require_once __DIR__ . '/footer.php'; ?>

