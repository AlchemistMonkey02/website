<?php
$page_title = "Page Content Editor";
require_once __DIR__ . '/header.php';
require_permission('pages');

if (!function_exists('render_image_picker')) {
    function render_image_picker($name, $value = '', $label = 'Image URL') {
        $safe_val = htmlspecialchars((string)$value);
        $safe_name = htmlspecialchars((string)$name);
        $safe_label = htmlspecialchars((string)$label);
        echo "<div class='form-group' style='margin-bottom:12px;'>";
        echo "<label class='form-label'>{$safe_label}</label>";
        echo "<input type='text' name='{$safe_name}' value='{$safe_val}' class='form-control' placeholder='/uploads/image.jpg or https://...' />";
        echo "</div>";
    }
}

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

        $typewriter_raw = trim($_POST['hero_typewriter'] ?? '');
        $typewriter_arr = array_values(array_filter(array_map('trim', explode("\n", $typewriter_raw))));
        $carousel_raw = trim($_POST['hero_carousel'] ?? '');
        $carousel_arr = array_values(array_filter(array_map('trim', explode("\n", $carousel_raw))));

        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
        }

        $content = [
            'hero' => [
                'badge' => trim($_POST['hero_badge'] ?? ''),
                'headlinePrefix' => trim($_POST['hero_prefix'] ?? 'We Are'),
                'headlineHighlight' => trim($_POST['hero_highlight'] ?? 'Institutional'),
                'establishLabel' => trim($_POST['hero_est_label'] ?? 'Establish'),
                'establishYear' => trim($_POST['hero_est_year'] ?? '2026'),
                'typewriterWords' => $typewriter_arr,
                'title' => trim($_POST['hero_title'] ?? ''),
                'description' => trim($_POST['hero_description'] ?? ''),
                'videoId' => trim($_POST['hero_video_id'] ?? 't29Hp22H7B0'),
                'videoUrl' => trim($_POST['hero_video_url'] ?? ''),
                'carouselImages' => $carousel_arr,
                'primaryBtnText' => trim($_POST['hero_pbtn_text'] ?? 'Book Free Consultation'),
                'primaryBtnLink' => trim($_POST['hero_pbtn_link'] ?? '/contact'),
                'secondaryBtnText' => trim($_POST['hero_sbtn_text'] ?? 'Check Grant Eligibility'),
                'secondaryBtnLink' => trim($_POST['hero_sbtn_link'] ?? '/eligibility')
            ],
            'trustedBy' => [
                'badge' => trim($_POST['trustedBy_badge'] ?? '03 • Accredited Institutional Ecosystem & Credibility Indicators'),
                'partners' => $tb_partners,
                'indicators' => $tb_indicators
            ],
            'stats' => $stats,
            'process' => $process,
            'servicePaths' => (function() {
                $pillars = [];
                if (isset($_POST['sp_name']) && is_array($_POST['sp_name'])) {
                    foreach ($_POST['sp_name'] as $idx => $name) {
                        $name = trim($name);
                        if ($name === '') continue;
                        $delivLines = array_filter(array_map('trim', explode("\n", $_POST['sp_deliverables'][$idx] ?? '')));
                        $deliverables = [];
                        foreach ($delivLines as $dl) {
                            $parts = array_map('trim', explode('|', $dl, 2));
                            if ($parts[0] !== '') {
                                $deliverables[] = ['title' => $parts[0], 'slug' => $parts[1] ?? 'services'];
                            }
                        }
                        $pillars[] = [
                            'id' => 'pillar-' . ($idx + 1),
                            'name' => $name,
                            'badge' => trim($_POST['sp_badge_item'][$idx] ?? ''),
                            'icon' => trim($_POST['sp_icon'][$idx] ?? 'briefcase'),
                            'description' => trim($_POST['sp_desc'][$idx] ?? ''),
                            'deliverables' => $deliverables,
                        ];
                    }
                }
                return [
                    'badge' => trim($_POST['sp_badge'] ?? '05 • Core Service Pillars'),
                    'title' => trim($_POST['sp_title'] ?? 'Our Services'),
                    'description' => trim($_POST['sp_description'] ?? ''),
                    'ctaEyebrow' => trim($_POST['sp_cta_eyebrow'] ?? 'Need a bespoke cross-domain solution?'),
                    'ctaTitle' => trim($_POST['sp_cta_title'] ?? ''),
                    'ctaBtnText' => trim($_POST['sp_cta_btn_text'] ?? 'View All 50+ Frameworks'),
                    'ctaBtnLink' => trim($_POST['sp_cta_btn_link'] ?? '/services'),
                    'pillars' => $pillars,
                ];
            })(),
            'industries' => (function() {
                $items = [];
                if (isset($_POST['ind_name']) && is_array($_POST['ind_name'])) {
                    foreach ($_POST['ind_name'] as $idx => $name) {
                        $name = trim($name);
                        if ($name === '') continue;
                        $items[] = [
                            'id' => 'industry-' . ($idx + 1),
                            'name' => $name,
                            'tagline' => trim($_POST['ind_tagline'][$idx] ?? ''),
                            'icon' => trim($_POST['ind_icon'][$idx] ?? 'factory'),
                            'description' => trim($_POST['ind_desc'][$idx] ?? ''),
                            'schemesAndTech' => array_values(array_filter(array_map('trim', explode("\n", $_POST['ind_bullets'][$idx] ?? '')))),
                        ];
                    }
                }
                return [
                    'badge' => trim($_POST['ind_badge'] ?? '07 • Target Market Capabilities'),
                    'title' => trim($_POST['ind_title'] ?? 'Industries We Serve'),
                    'description' => trim($_POST['ind_description'] ?? ''),
                    'items' => $items,
                ];
            })(),
            'latestSchemes' => (function() {
                $schemes = [];
                if (isset($_POST['ls_name']) && is_array($_POST['ls_name'])) {
                    foreach ($_POST['ls_name'] as $idx => $name) {
                        $name = trim($name);
                        if ($name === '') continue;
                        $schemes[] = [
                            'id' => 'scheme-' . ($idx + 1),
                            'name' => $name,
                            'code' => trim($_POST['ls_code'][$idx] ?? ''),
                            'amount' => trim($_POST['ls_amount'][$idx] ?? ''),
                            'equity' => trim($_POST['ls_equity'][$idx] ?? 'Non-Dilutive Capital'),
                            'category' => trim($_POST['ls_category'][$idx] ?? 'seed'),
                            'categoryLabel' => trim($_POST['ls_category_label'][$idx] ?? 'Seed Grant'),
                            'deadline' => trim($_POST['ls_deadline'][$idx] ?? 'Open All Year'),
                            'description' => trim($_POST['ls_desc'][$idx] ?? ''),
                            'highlights' => array_values(array_filter(array_map('trim', explode("\n", $_POST['ls_highlights'][$idx] ?? '')))),
                        ];
                    }
                }
                return [
                    'badge' => trim($_POST['ls_badge'] ?? '07.5 • Sovereign Capital Conduit'),
                    'title' => trim($_POST['ls_title'] ?? 'Explore Latest Opportunities'),
                    'description' => trim($_POST['ls_description'] ?? ''),
                    'leftCards' => array_values(array_filter(array_map(function($line) {
                        $p = array_map('trim', explode('|', $line, 3));
                        return $p[0] !== '' ? ['code' => $p[0], 'value' => $p[1] ?? '', 'text' => $p[2] ?? ''] : null;
                    }, explode("\n", $_POST['ls_left_cards'] ?? '')))),
                    'quoteTitle' => trim($_POST['ls_quote_title'] ?? '“Our Grants Are Sanctioned!”'),
                    'quoteText' => trim($_POST['ls_quote_text'] ?? ''),
                    'stat1Title' => trim($_POST['ls_stat1_title'] ?? '100% Equity Retained'),
                    'stat1Sub' => trim($_POST['ls_stat1_sub'] ?? 'Zero promoter shares pledged or diluted'),
                    'stat2Title' => trim($_POST['ls_stat2_title'] ?? '190+ Accredited Hubs'),
                    'stat2Sub' => trim($_POST['ls_stat2_sub'] ?? 'Direct alignment with national IIT, IIM, and DST incubators'),
                    'ctaBtnText' => trim($_POST['ls_cta_btn_text'] ?? 'Check Your Grant Eligibility'),
                    'ctaBtnLink' => trim($_POST['ls_cta_btn_link'] ?? '/eligibility'),
                    'bottomCtaTitle' => trim($_POST['ls_bottom_cta_title'] ?? 'Not Sure Which of These 9 Schemes Fits You Best?'),
                    'bottomCtaDesc' => trim($_POST['ls_bottom_cta_desc'] ?? ''),
                    'bottomCtaBtn' => trim($_POST['ls_bottom_cta_btn'] ?? 'Book Free Grant Audit Call →'),
                    'bottomCtaLink' => trim($_POST['ls_bottom_cta_link'] ?? '/contact'),
                    'schemes' => $schemes,
                ];
            })(),
            'ourApproach' => (function() {
                $steps = [];
                if (isset($_POST['oa_title_item']) && is_array($_POST['oa_title_item'])) {
                    foreach ($_POST['oa_title_item'] as $idx => $t) {
                        $t = trim($t);
                        if ($t === '') continue;
                        $steps[] = [
                            'num' => trim($_POST['oa_num'][$idx] ?? str_pad((string)($idx + 1), 2, '0', STR_PAD_LEFT)),
                            'title' => $t,
                            'tagline' => trim($_POST['oa_tagline'][$idx] ?? ''),
                            'icon' => trim($_POST['oa_icon'][$idx] ?? 'search'),
                            'description' => trim($_POST['oa_desc'][$idx] ?? ''),
                            'points' => array_values(array_filter(array_map('trim', explode("\n", $_POST['oa_points'][$idx] ?? '')))),
                        ];
                    }
                }
                return [
                    'badge' => trim($_POST['oa_badge'] ?? '08 • Systematic 5-Phase Methodology'),
                    'title' => trim($_POST['oa_title'] ?? 'Our Approach / How We Work'),
                    'description' => trim($_POST['oa_description'] ?? ''),
                    'ctaEyebrow' => trim($_POST['oa_cta_eyebrow'] ?? 'Ready to begin Phase 01?'),
                    'ctaTitle' => trim($_POST['oa_cta_title'] ?? 'Get an instant 36-point diagnostic audit for your venture.'),
                    'ctaBtnText' => trim($_POST['oa_cta_btn'] ?? 'Start With Discovery'),
                    'ctaBtnLink' => trim($_POST['oa_cta_link'] ?? '/contact'),
                    'steps' => $steps,
                ];
            })(),
            'testimonials' => (function() {
                $items = [];
                if (isset($_POST['tm_name']) && is_array($_POST['tm_name'])) {
                    foreach ($_POST['tm_name'] as $idx => $name) {
                        $name = trim($name);
                        if ($name === '') continue;
                        $items[] = [
                            'id' => 'rev-' . ($idx + 1),
                            'name' => $name,
                            'role' => trim($_POST['tm_role'][$idx] ?? ''),
                            'company' => trim($_POST['tm_company'][$idx] ?? ''),
                            'location' => trim($_POST['tm_location'][$idx] ?? ''),
                            'scheme' => trim($_POST['tm_scheme'][$idx] ?? ''),
                            'quantum' => trim($_POST['tm_quantum'][$idx] ?? ''),
                            'rating' => (int)($_POST['tm_rating'][$idx] ?? 5),
                            'reviewDate' => trim($_POST['tm_date'][$idx] ?? 'Verified'),
                            'reviewText' => trim($_POST['tm_text'][$idx] ?? ''),
                        ];
                    }
                }
                return [
                    'badge' => trim($_POST['tm_badge'] ?? 'Verified Founder Testimonials'),
                    'title' => trim($_POST['tm_title'] ?? 'Trusted by Indian Founders & MSME Leaders'),
                    'description' => trim($_POST['tm_description'] ?? ''),
                    'items' => $items,
                ];
            })(),
            'founderFaq' => (function() {
                $items = [];
                if (isset($_POST['ff_q']) && is_array($_POST['ff_q'])) {
                    foreach ($_POST['ff_q'] as $idx => $q) {
                        $q = trim($q);
                        if ($q === '') continue;
                        $items[] = [
                            'question' => $q,
                            'answer' => trim($_POST['ff_a'][$idx] ?? ''),
                            'category' => trim($_POST['ff_cat'][$idx] ?? 'grants'),
                        ];
                    }
                }
                return [
                    'badge' => trim($_POST['ff_badge'] ?? 'Founder Intelligence & FAQs'),
                    'title' => trim($_POST['ff_title'] ?? 'Clear Answers to Critical Funding & Compliance Questions'),
                    'subtitle' => trim($_POST['ff_subtitle'] ?? ''),
                    'items' => $items,
                ];
            })(),
            'about' => [
                'subtitle' => trim($_POST['about_subtitle'] ?? 'ABOUT VENTURESNODES'),
                'title' => trim($_POST['about_title'] ?? ''),
                'description' => trim($_POST['about_description'] ?? ''),
                'features' => array_values(array_filter(array_map('trim', explode("\n", $_POST['about_features'] ?? '')))),
                'phone' => trim($_POST['about_phone'] ?? '+91 70231 49122'),
                'ctaText' => trim($_POST['about_cta_text'] ?? 'Get Consultation'),
                'ctaLink' => trim($_POST['about_cta_link'] ?? '/contact'),
                'secondaryCtaText' => trim($_POST['about_sec_cta_text'] ?? 'Explore Our Mission & Vision'),
                'secondaryCtaLink' => trim($_POST['about_sec_cta_link'] ?? '/about'),
                'images' => array_values(array_filter([
                    trim($_POST['about_image_1'] ?? ''),
                    trim($_POST['about_image_2'] ?? ''),
                    trim($_POST['about_image_3'] ?? '')
                ]))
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
        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
        }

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

        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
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
                'values' => trim($_POST['story_values'] ?? 'We stand for integrity, transparency, accountability, and client-first thinking. Every relationship and decision is guided by trust, ethical practices, and a commitment to lasting value.'),
                'foundationBadge' => trim($_POST['foundation_badge'] ?? 'OUR FOUNDATION'),
                'foundationTitle' => trim($_POST['foundation_title'] ?? 'What Defines VenturesNodes'),
                'foundationSubtitle' => trim($_POST['foundation_subtitle'] ?? 'Three core principles that guide our thinking, actions, and the value we create for startups, enterprises, and public institutions.'),
                'experienceYears' => trim($_POST['story_exp'] ?? 'Dedicated'),
                'features' => array_values($features),
                'mainImage' => trim($_POST['story_image'] ?? ''),
                'pillarsBadge' => trim($_POST['about_pillars_badge'] ?? 'Our Advisory Architecture'),
                'pillarsTitle' => trim($_POST['about_pillars_title'] ?? 'The 4 Pillars of VenturesNodes Advisory Excellence'),
                'pillars' => (function() {
                    $p = [];
                    if (isset($_POST['ab_pillar_title']) && is_array($_POST['ab_pillar_title'])) {
                        foreach ($_POST['ab_pillar_title'] as $idx => $t) {
                            $t = trim($t);
                            if ($t === '') continue;
                            $p[] = ['title' => $t, 'description' => trim($_POST['ab_pillar_desc'][$idx] ?? '')];
                        }
                    }
                    return $p;
                })(),
            ],
            'benefits' => $benefits,
            'benefitsHeader' => [
                'badge' => trim($_POST['ben_badge'] ?? 'Our Core Principles'),
                'title' => trim($_POST['ben_title_main'] ?? 'A Transparent Approach to Startup Growth & Schemes'),
                'description' => trim($_POST['ben_desc_main'] ?? 'As a dedicated startup advisory firm, VenturesNodes focuses on genuine handholding for founders. We simplify the bureaucratic landscape so you can focus on building your product and serving customers.'),
                'btnText' => trim($_POST['ben_btn_text'] ?? 'Talk to an Advisor'),
                'btnLink' => trim($_POST['ben_btn_link'] ?? '/contact'),
                'image' => trim($_POST['ben_image'] ?? 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=900'),
            ],
            'manifesto' => [
                'badge' => trim($_POST['manifesto_badge'] ?? 'The Founder Advisory Manifesto'),
                'title' => trim($_POST['manifesto_title'] ?? 'Our Uncompromising Ethical Standards'),
                'description' => trim($_POST['manifesto_desc'] ?? 'In an industry frequently tainted by aggressive brokers, fake guarantee promises, and predatory cuts, VenturesNodes was founded on total institutional integrity.'),
                'refuses' => array_values(array_filter(array_map('trim', $_POST['manifesto_refuses_item'] ?? []))),
                'delivers' => array_values(array_filter(array_map('trim', $_POST['manifesto_delivers_item'] ?? []))),
            ],
            'cta' => [
                'badge' => trim($_POST['about_cta_badge'] ?? 'Confidential Founder Briefing • 100% NDA Protected'),
                'title' => trim($_POST['about_cta_title'] ?? 'Work With a Dedicated Startup & Scheme Advisory Desk'),
                'description' => trim($_POST['about_cta_desc'] ?? ''),
                'btnText' => trim($_POST['about_cta_btn'] ?? 'Schedule Executive Briefing'),
                'btnLink' => trim($_POST['about_cta_link'] ?? '/contact'),
            ],
            'schemesBanner' => [
                'title' => trim($_POST['banner_title'] ?? ''),
                'description' => trim($_POST['banner_desc'] ?? ''),
                'btnText' => trim($_POST['banner_btn'] ?? 'Check Eligibility Now'),
                'btnLink' => trim($_POST['banner_link'] ?? '/eligibility')
            ]
        ];
    } elseif ($target_page === 'contact') {
        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
        }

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
        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
        }

        $content = [
            'hero' => [
                'title' => trim($_POST['hero_title'] ?? 'Startup Funding Readiness Assessment'),
                'subtitle' => trim($_POST['hero_subtitle'] ?? 'Free Eligibility Check'),
                'description' => trim($_POST['hero_description'] ?? '')
            ]
        ];
    } elseif ($target_page === 'eligibility') {
        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
        }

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
        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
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
        $tb_partners_raw = trim($_POST['trustedBy_partners'] ?? '');
        $tb_partners = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_partners_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_partners[] = [
                    'name' => $parts[0],
                    'type' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'sparkles',
                    'href' => $parts[3] ?? ''
                ];
            }
        }
        $tb_indicators_raw = trim($_POST['trustedBy_indicators'] ?? '');
        $tb_indicators = [];
        foreach (array_filter(array_map('trim', explode("\n", $tb_indicators_raw))) as $line) {
            $parts = array_map('trim', explode('|', $line));
            if (!empty($parts[0])) {
                $tb_indicators[] = [
                    'title' => $parts[0],
                    'desc' => $parts[1] ?? '',
                    'icon' => $parts[2] ?? 'check'
                ];
            }
        }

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
                <div class="form-group">
                    <label class="form-label">Headline Prefix (Line 1)</label>
                    <input type="text" name="hero_prefix" value="<?php echo htmlspecialchars($data['hero']['headlinePrefix'] ?? 'We Are'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Headline Highlight (Underlined)</label>
                    <input type="text" name="hero_highlight" value="<?php echo htmlspecialchars($data['hero']['headlineHighlight'] ?? 'Institutional'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Establish Label</label>
                    <input type="text" name="hero_est_label" value="<?php echo htmlspecialchars($data['hero']['establishLabel'] ?? 'Establish'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Establish Year</label>
                    <input type="text" name="hero_est_year" value="<?php echo htmlspecialchars($data['hero']['establishYear'] ?? '2026'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Typewriter Rotating Headlines (One per line)</label>
                    <textarea name="hero_typewriter" rows="4"><?php echo htmlspecialchars(implode("\n", $data['hero']['typewriterWords'] ?? ['Startup Advisory', 'Sovereign Grants', 'Non-Dilutive Capital', 'Corporate Advisory', 'Bank-Grade DPR Hub', 'ROC & Tax Compliances', 'AI & Digital Solutions'])); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Description</label>
                    <textarea name="hero_description" rows="3"><?php echo htmlspecialchars($data['hero']['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Uploaded Video URL (MP4 / WebM — Optional)</label>
                    <input type="text" name="hero_video_url" value="<?php echo htmlspecialchars($data['hero']['videoUrl'] ?? ''); ?>" placeholder="/uploads/hero-demo.mp4">
                </div>
                <div class="form-group">
                    <label class="form-label">YouTube Video ID (Fallback if no uploaded video)</label>
                    <input type="text" name="hero_video_id" value="<?php echo htmlspecialchars($data['hero']['videoId'] ?? 't29Hp22H7B0'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Hero Carousel Images (One URL per line)</label>
                    <textarea name="hero_carousel" rows="4"><?php echo htmlspecialchars(implode("\n", $data['hero']['carouselImages'] ?? ['/hero-showcase.jpg'])); ?></textarea>
                </div>
                <input type="hidden" name="hero_badge" value="<?php echo htmlspecialchars($data['hero']['badge'] ?? ''); ?>">
                <input type="hidden" name="hero_title" value="<?php echo htmlspecialchars($data['hero']['title'] ?? ''); ?>">
                <input type="hidden" name="hero_pbtn_text" value="<?php echo htmlspecialchars($data['hero']['primaryBtnText'] ?? 'Book Free Consultation'); ?>">
                <input type="hidden" name="hero_pbtn_link" value="<?php echo htmlspecialchars($data['hero']['primaryBtnLink'] ?? '/contact'); ?>">
                <input type="hidden" name="hero_sbtn_text" value="<?php echo htmlspecialchars($data['hero']['secondaryBtnText'] ?? 'Check Grant Eligibility'); ?>">
                <input type="hidden" name="hero_sbtn_link" value="<?php echo htmlspecialchars($data['hero']['secondaryBtnLink'] ?? '/eligibility'); ?>">
            </div>
        </div>

        <!-- 1.5 Trusted By / Institutional Ecosystem -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">1.5 Institutional Ecosystem &amp; Credibility Strip</div>
                    <div class="card-subtitle">Partner badges and credibility indicators below the Hero</div>
                </div>
            </div>
            <?php
            $tb_p_lines = [];
            foreach (($data['trustedBy']['partners'] ?? []) as $p) {
                $tb_p_lines[] = ($p['name'] ?? '') . ' | ' . ($p['type'] ?? '') . ' | ' . ($p['icon'] ?? 'sparkles') . (!empty($p['href']) ? ' | ' . $p['href'] : '');
            }
            $tb_i_lines = [];
            foreach (($data['trustedBy']['indicators'] ?? []) as $ind) {
                $tb_i_lines[] = ($ind['title'] ?? '') . ' | ' . ($ind['desc'] ?? '') . ' | ' . ($ind['icon'] ?? 'check');
            }
            ?>
            <div class="form-grid">
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Label</label>
                    <input type="text" name="trustedBy_badge" value="<?php echo htmlspecialchars($data['trustedBy']['badge'] ?? '03 • Accredited Institutional Ecosystem & Credibility Indicators'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Institutional Partners (One per line: Name | Subtitle | Icon | Link)</label>
                    <textarea name="trustedBy_partners" rows="6"><?php echo htmlspecialchars(implode("\n", $tb_p_lines)); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Credibility Indicators (One per line: Title | Description | Icon)</label>
                    <textarea name="trustedBy_indicators" rows="4"><?php echo htmlspecialchars(implode("\n", $tb_i_lines)); ?></textarea>
                </div>
            </div>
        </div>

        <!-- 2. About VenturesNodes Section -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">2. About VenturesNodes Section</div>
                    <div class="card-subtitle">Institutional support ecosystem section with 3-image collage, bullet points, phone, and CTAs</div>
                </div>
            </div>

            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Subtitle Eyebrow</label>
                    <input type="text" name="about_subtitle" value="<?php echo htmlspecialchars($data['about']['subtitle'] ?? 'ABOUT VENTURESNODES'); ?>" placeholder="ABOUT VENTURESNODES">
                </div>
                <div class="form-group">
                    <label class="form-label">Main Headline</label>
                    <input type="text" name="about_title" value="<?php echo htmlspecialchars($data['about']['title'] ?? 'The Institutional Support Ecosystem for Startups & MSMEs'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Description Text</label>
                    <textarea name="about_description" rows="3"><?php echo htmlspecialchars($data['about']['description'] ?? ''); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Feature Bullet Points (One per line)</label>
                    <textarea name="about_features" rows="4" placeholder="Our Mission: ...&#10;What We Do: ...&#10;Business Approach: ..."><?php echo htmlspecialchars(implode("\n", $data['about']['features'] ?? [])); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Advisory Phone Number</label>
                    <input type="text" name="about_phone" value="<?php echo htmlspecialchars($data['about']['phone'] ?? '+91 70231 49122'); ?>" placeholder="+91 70231 49122">
                </div>
                <div class="form-group">
                    <label class="form-label">Primary CTA Button Text</label>
                    <input type="text" name="about_cta_text" value="<?php echo htmlspecialchars($data['about']['ctaText'] ?? 'Get Consultation'); ?>" placeholder="Get Consultation">
                </div>
                <div class="form-group">
                    <label class="form-label">Primary CTA Button Link</label>
                    <input type="text" name="about_cta_link" value="<?php echo htmlspecialchars($data['about']['ctaLink'] ?? '/contact'); ?>" placeholder="/contact">
                </div>
                <div class="form-group">
                    <label class="form-label">Secondary CTA Button Text</label>
                    <input type="text" name="about_sec_cta_text" value="<?php echo htmlspecialchars($data['about']['secondaryCtaText'] ?? 'Explore Our Mission & Vision'); ?>" placeholder="Explore Our Mission & Vision">
                </div>
                <div class="form-group">
                    <label class="form-label">Secondary CTA Link</label>
                    <input type="text" name="about_sec_cta_link" value="<?php echo htmlspecialchars($data['about']['secondaryCtaLink'] ?? '/about'); ?>" placeholder="/about">
                </div>
                <?php $aboutImgs = $data['about']['images'] ?? []; ?>
                <div class="form-group">
                    <label class="form-label">Image 1 — Top-Left (First)</label>
                    <input type="text" name="about_image_1" value="<?php echo htmlspecialchars($aboutImgs[0] ?? ''); ?>" placeholder="/images/about-1.jpg">
                </div>
                <div class="form-group">
                    <label class="form-label">Image 2 — Top-Right (Second)</label>
                    <input type="text" name="about_image_2" value="<?php echo htmlspecialchars($aboutImgs[1] ?? ''); ?>" placeholder="/images/about-2.jpg">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Image 3 — Bottom Wide (Third)</label>
                    <input type="text" name="about_image_3" value="<?php echo htmlspecialchars($aboutImgs[2] ?? ''); ?>" placeholder="/images/about-3.jpg">
                </div>
            </div>
        </div>

        <!-- 3. Core Service Pillars (Our Services) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">3. Core Service Pillars (Our Services)</div>
                    <div class="card-subtitle">Editable service pillar cards, deliverables, and bottom CTA banner</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addServicePillarRow()">+ Add Pillar</button>
            </div>

            <?php $sp = $data['servicePaths'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="sp_badge" value="<?php echo htmlspecialchars($sp['badge'] ?? '05 • Core Service Pillars'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="sp_title" value="<?php echo htmlspecialchars($sp['title'] ?? 'Our Services'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="sp_description" rows="2"><?php echo htmlspecialchars($sp['description'] ?? 'Comprehensive business consultancy, cutting-edge AI solutions, workflow automation, digital transformation, and mission-critical technology engineering.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Eyebrow</label>
                    <input type="text" name="sp_cta_eyebrow" value="<?php echo htmlspecialchars($sp['ctaEyebrow'] ?? 'Need a bespoke cross-domain solution?'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Headline</label>
                    <input type="text" name="sp_cta_title" value="<?php echo htmlspecialchars($sp['ctaTitle'] ?? 'We integrate non-dilutive government funding with customized AI software engineering.'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Button Text</label>
                    <input type="text" name="sp_cta_btn_text" value="<?php echo htmlspecialchars($sp['ctaBtnText'] ?? 'View All 50+ Frameworks'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Button Link</label>
                    <input type="text" name="sp_cta_btn_link" value="<?php echo htmlspecialchars($sp['ctaBtnLink'] ?? '/services'); ?>">
                </div>
            </div>

            <div id="sp_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px;">
                <?php
                $sp_pillars = $sp['pillars'] ?? [
                    ['name' => 'Business Consultancy', 'badge' => 'GOVERNMENT SCHEMES & DPRS', 'icon' => 'briefcase', 'description' => 'Bank-grade Detailed Project Reports (DPR), central & state grant navigation, and 190+ accredited incubator alignment.', 'deliverables' => [['title' => 'Bank-Grade Detailed Project Reports (DPR)', 'slug' => 'business-plan']]],
                ];
                foreach ($sp_pillars as $spIdx => $spItem):
                    $delivText = implode("\n", array_map(fn($d) => ($d['title'] ?? '') . ' | ' . ($d['slug'] ?? 'services'), $spItem['deliverables'] ?? []));
                ?>
                    <div class="sp-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Pillar #<?php echo $spIdx + 1; ?></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Pillar Name</label>
                            <input type="text" name="sp_name[]" value="<?php echo htmlspecialchars($spItem['name'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Category Badge</label>
                            <input type="text" name="sp_badge_item[]" value="<?php echo htmlspecialchars($spItem['badge'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Icon</label>
                            <select name="sp_icon[]">
                                <?php foreach (['briefcase' => 'Briefcase', 'bot' => 'Bot / AI', 'workflow' => 'Workflow', 'globe' => 'Globe', 'code' => 'Code'] as $icKey => $icLabel): ?>
                                    <option value="<?php echo $icKey; ?>" <?php echo ($spItem['icon'] ?? 'briefcase') === $icKey ? 'selected' : ''; ?>><?php echo $icLabel; ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Description</label>
                            <textarea name="sp_desc[]" rows="2"><?php echo htmlspecialchars($spItem['description'] ?? ''); ?></textarea>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Deliverables (One per line: Title | slug)</label>
                            <textarea name="sp_deliverables[]" rows="4"><?php echo htmlspecialchars($delivText); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <script>
        function addServicePillarRow() {
            const c = document.getElementById('sp_container');
            const n = c.children.length + 1;
            const d = document.createElement('div');
            d.className = 'sp-item-card';
            d.style.cssText = 'padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
            d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:12px;padding:2px 8px;font-size:11px;">&times; Remove</button>
                <div style="font-weight:700;font-size:13px;margin-bottom:12px;color:var(--primary);">Pillar #${n}</div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Pillar Name</label><input type="text" name="sp_name[]" required></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Category Badge</label><input type="text" name="sp_badge_item[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Icon</label><select name="sp_icon[]"><option value="briefcase">Briefcase</option><option value="bot">Bot / AI</option><option value="workflow">Workflow</option><option value="globe">Globe</option><option value="code">Code</option></select></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Description</label><textarea name="sp_desc[]" rows="2"></textarea></div>
                <div class="form-group" style="margin-bottom:0;"><label class="form-label" style="font-size:11.5px;">Deliverables (One per line: Title | slug)</label><textarea name="sp_deliverables[]" rows="4"></textarea></div>`;
            c.appendChild(d);
        }
        </script>

        <!-- 4. Industries We Serve -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">4. Industries We Serve</div>
                    <div class="card-subtitle">Editable industry tabs, taglines, descriptions, and capability bullets</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addIndustryRow()">+ Add Industry</button>
            </div>

            <?php $ind = $data['industries'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="ind_badge" value="<?php echo htmlspecialchars($ind['badge'] ?? '07 • Target Market Capabilities'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="ind_title" value="<?php echo htmlspecialchars($ind['title'] ?? 'Industries We Serve'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="ind_description" rows="2"><?php echo htmlspecialchars($ind['description'] ?? 'Delivering bespoke financial engineering, government grant routing, and modern digital architectures across India\'s primary economic engines.'); ?></textarea>
                </div>
            </div>

            <div id="ind_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px;">
                <?php
                $ind_items = $ind['items'] ?? [
                    ['name' => 'Manufacturing & Heavy Industry', 'tagline' => 'Factory Modernization & Subsidies', 'icon' => 'factory', 'description' => 'Empowering industrial units with capital subsidies, factory floor automation, and bank-grade DPRs for plant & machinery expansion.', 'schemesAndTech' => ['PMEGP 35% Capital Subsidy', 'CGTMSE Collateral-Free Loans up to ₹5Cr']],
                ];
                foreach ($ind_items as $iIdx => $indItem):
                ?>
                    <div class="ind-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Industry #<?php echo $iIdx + 1; ?></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Industry Name</label>
                            <input type="text" name="ind_name[]" value="<?php echo htmlspecialchars($indItem['name'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Tagline</label>
                            <input type="text" name="ind_tagline[]" value="<?php echo htmlspecialchars($indItem['tagline'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Icon</label>
                            <select name="ind_icon[]">
                                <?php foreach (['factory' => 'Factory', 'cart' => 'Retail / Cart', 'stethoscope' => 'Healthcare', 'graduation' => 'Education', 'rocket' => 'Startups / Rocket', 'store' => 'SMEs / Store'] as $icKey => $icLabel): ?>
                                    <option value="<?php echo $icKey; ?>" <?php echo ($indItem['icon'] ?? 'factory') === $icKey ? 'selected' : ''; ?>><?php echo $icLabel; ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Description</label>
                            <textarea name="ind_desc[]" rows="2"><?php echo htmlspecialchars($indItem['description'] ?? ''); ?></textarea>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Capability Bullets (One per line)</label>
                            <textarea name="ind_bullets[]" rows="4"><?php echo htmlspecialchars(implode("\n", $indItem['schemesAndTech'] ?? [])); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <script>
        function addIndustryRow() {
            const c = document.getElementById('ind_container');
            const n = c.children.length + 1;
            const d = document.createElement('div');
            d.className = 'ind-item-card';
            d.style.cssText = 'padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
            d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:12px;padding:2px 8px;font-size:11px;">&times; Remove</button>
                <div style="font-weight:700;font-size:13px;margin-bottom:12px;color:var(--primary);">Industry #${n}</div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Industry Name</label><input type="text" name="ind_name[]" required></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Tagline</label><input type="text" name="ind_tagline[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Icon</label><select name="ind_icon[]"><option value="factory">Factory</option><option value="cart">Retail / Cart</option><option value="stethoscope">Healthcare</option><option value="graduation">Education</option><option value="rocket">Startups / Rocket</option><option value="store">SMEs / Store</option></select></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Description</label><textarea name="ind_desc[]" rows="2"></textarea></div>
                <div class="form-group" style="margin-bottom:0;"><label class="form-label" style="font-size:11.5px;">Capability Bullets (One per line)</label><textarea name="ind_bullets[]" rows="4"></textarea></div>`;
            c.appendChild(d);
        }
        </script>

        <!-- 5. Explore Latest Opportunities (Schemes) -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">5. Explore Latest Opportunities (Schemes)</div>
                    <div class="card-subtitle">Section header and scheme cards (center video remains intact; add or remove scheme cards below)</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addLatestSchemeRow()">+ Add Scheme</button>
            </div>

            <?php $ls = $data['latestSchemes'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="ls_badge" value="<?php echo htmlspecialchars($ls['badge'] ?? '07.5 • Sovereign Capital Conduit'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="ls_title" value="<?php echo htmlspecialchars($ls['title'] ?? 'Explore Latest Opportunities'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="ls_description" rows="2"><?php echo htmlspecialchars($ls['description'] ?? 'VenturesNodes helps founders access non-dilutive government capital, capital subsidies, and institutional grants, turning policy into scalable growth.'); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Left Wing Cards (One per line: Code | Amount | Description)</label>
                    <textarea name="ls_left_cards" rows="3"><?php echo htmlspecialchars(implode("\n", array_map(fn($c) => ($c['code'] ?? '') . ' | ' . ($c['value'] ?? '') . ' | ' . ($c['text'] ?? ''), $ls['leftCards'] ?? [
                        ['code' => 'SISFS / DPIIT', 'value' => 'Upto ₹50 Lakhs', 'text' => 'Direct non-dilutive prototype & seed funding through 190+ accredited incubators.'],
                        ['code' => 'PMEGP / KVIC', 'value' => 'Upto 35% Subsidy', 'text' => 'Sovereign margin money grant for micro & small manufacturing & service units.'],
                        ['code' => 'Section 80-IAC', 'value' => '100% Tax Free', 'text' => 'Zero corporate income tax for any 3 consecutive years in a 10-year block.'],
                    ]))); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing Quote Headline</label>
                    <input type="text" name="ls_quote_title" value="<?php echo htmlspecialchars($ls['quoteTitle'] ?? '“Our Grants Are Sanctioned!”'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing Quote Text</label>
                    <input type="text" name="ls_quote_text" value="<?php echo htmlspecialchars($ls['quoteText'] ?? 'Founders keep 100% of their equity while accessing sovereign capital directly for their business.'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing Stat 1 Title</label>
                    <input type="text" name="ls_stat1_title" value="<?php echo htmlspecialchars($ls['stat1Title'] ?? '100% Equity Retained'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing Stat 1 Subtitle</label>
                    <input type="text" name="ls_stat1_sub" value="<?php echo htmlspecialchars($ls['stat1Sub'] ?? 'Zero promoter shares pledged or diluted'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing Stat 2 Title</label>
                    <input type="text" name="ls_stat2_title" value="<?php echo htmlspecialchars($ls['stat2Title'] ?? '190+ Accredited Hubs'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing Stat 2 Subtitle</label>
                    <input type="text" name="ls_stat2_sub" value="<?php echo htmlspecialchars($ls['stat2Sub'] ?? 'Direct alignment with national IIT, IIM, and DST incubators'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing CTA Button Text</label>
                    <input type="text" name="ls_cta_btn_text" value="<?php echo htmlspecialchars($ls['ctaBtnText'] ?? 'Check Your Grant Eligibility'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Right Wing CTA Button Link</label>
                    <input type="text" name="ls_cta_btn_link" value="<?php echo htmlspecialchars($ls['ctaBtnLink'] ?? '/eligibility'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom Banner Headline</label>
                    <input type="text" name="ls_bottom_cta_title" value="<?php echo htmlspecialchars($ls['bottomCtaTitle'] ?? 'Not Sure Which of These 9 Schemes Fits You Best?'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom Banner Button Text</label>
                    <input type="text" name="ls_bottom_cta_btn" value="<?php echo htmlspecialchars($ls['bottomCtaBtn'] ?? 'Book Free Grant Audit Call →'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom Banner Button Link</label>
                    <input type="text" name="ls_bottom_cta_link" value="<?php echo htmlspecialchars($ls['bottomCtaLink'] ?? '/contact'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Bottom Banner Description</label>
                    <input type="text" name="ls_bottom_cta_desc" value="<?php echo htmlspecialchars($ls['bottomCtaDesc'] ?? 'Our grant advisors review your entity age, sector, and project costs to identify the schemes you may qualify for.'); ?>">
                </div>
            </div>

            <div id="ls_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px;">
                <?php
                $ls_items = $ls['schemes'] ?? [
                    ['name' => 'Startup India Seed Fund Scheme', 'code' => 'SISFS / DPIIT', 'amount' => 'Upto ₹50 Lakhs', 'equity' => '100% Non-Dilutive Capital', 'category' => 'seed', 'categoryLabel' => 'Seed Grant & Debt', 'deadline' => 'Open All Year', 'description' => 'Financial assistance for proof-of-concept, prototype development, product trials, market entry, and commercialization through accredited incubators.', 'highlights' => ['₹20 Lakhs grant for PoC validation', '₹50 Lakhs convertible debentures', '190+ accredited incubators']],
                ];
                foreach ($ls_items as $lsIdx => $lsItem):
                ?>
                    <div class="ls-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Scheme #<?php echo $lsIdx + 1; ?></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Scheme Name</label>
                            <input type="text" name="ls_name[]" value="<?php echo htmlspecialchars($lsItem['name'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Code / Ministry (e.g. SISFS / DPIIT)</label>
                            <input type="text" name="ls_code[]" value="<?php echo htmlspecialchars($lsItem['code'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Amount (e.g. Upto ₹50 Lakhs)</label>
                            <input type="text" name="ls_amount[]" value="<?php echo htmlspecialchars($lsItem['amount'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Equity / Type Label</label>
                            <input type="text" name="ls_equity[]" value="<?php echo htmlspecialchars($lsItem['equity'] ?? 'Non-Dilutive Capital'); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Filter Category</label>
                            <select name="ls_category[]">
                                <?php foreach (['seed' => 'Seed Grants', 'subsidy' => 'Capital Subsidies', 'tax' => 'Tax Exemption', 'credit' => 'Guaranteed Credit'] as $catKey => $catLabel): ?>
                                    <option value="<?php echo $catKey; ?>" <?php echo ($lsItem['category'] ?? 'seed') === $catKey ? 'selected' : ''; ?>><?php echo $catLabel; ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <input type="hidden" name="ls_category_label[]" value="<?php echo htmlspecialchars($lsItem['categoryLabel'] ?? 'Seed Grant'); ?>">
                        <input type="hidden" name="ls_deadline[]" value="<?php echo htmlspecialchars($lsItem['deadline'] ?? 'Open All Year'); ?>">
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Description</label>
                            <textarea name="ls_desc[]" rows="2"><?php echo htmlspecialchars($lsItem['description'] ?? ''); ?></textarea>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Highlights (One per line)</label>
                            <textarea name="ls_highlights[]" rows="3"><?php echo htmlspecialchars(implode("\n", $lsItem['highlights'] ?? [])); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <script>
        function addLatestSchemeRow() {
            const c = document.getElementById('ls_container');
            const n = c.children.length + 1;
            const d = document.createElement('div');
            d.className = 'ls-item-card';
            d.style.cssText = 'padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
            d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:12px;padding:2px 8px;font-size:11px;">&times; Remove</button>
                <div style="font-weight:700;font-size:13px;margin-bottom:12px;color:var(--primary);">Scheme #${n}</div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Scheme Name</label><input type="text" name="ls_name[]" required></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Code / Ministry</label><input type="text" name="ls_code[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Amount</label><input type="text" name="ls_amount[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Equity / Type Label</label><input type="text" name="ls_equity[]" value="Non-Dilutive Capital"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Filter Category</label><select name="ls_category[]"><option value="seed">Seed Grants</option><option value="subsidy">Capital Subsidies</option><option value="tax">Tax Exemption</option><option value="credit">Guaranteed Credit</option></select></div>
                <input type="hidden" name="ls_category_label[]" value="Seed Grant">
                <input type="hidden" name="ls_deadline[]" value="Open All Year">
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Description</label><textarea name="ls_desc[]" rows="2"></textarea></div>
                <div class="form-group" style="margin-bottom:0;"><label class="form-label" style="font-size:11.5px;">Highlights (One per line)</label><textarea name="ls_highlights[]" rows="3"></textarea></div>`;
            c.appendChild(d);
        }
        </script>

        <!-- 6. Our Approach / How We Work -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">6. Our Approach / How We Work</div>
                    <div class="card-subtitle">Editable 5-phase methodology cards and bottom CTA strip</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addApproachRow()">+ Add Phase</button>
            </div>

            <?php $oa = $data['ourApproach'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="oa_badge" value="<?php echo htmlspecialchars($oa['badge'] ?? '08 • Systematic 5-Phase Methodology'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="oa_title" value="<?php echo htmlspecialchars($oa['title'] ?? 'Our Approach / How We Work'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="oa_description" rows="2"><?php echo htmlspecialchars($oa['description'] ?? 'Discover → Strategize → Develop → Implement → Optimize. A battle-tested institutional pipeline ensuring zero margin for error.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Eyebrow</label>
                    <input type="text" name="oa_cta_eyebrow" value="<?php echo htmlspecialchars($oa['ctaEyebrow'] ?? 'Ready to begin Phase 01?'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Headline</label>
                    <input type="text" name="oa_cta_title" value="<?php echo htmlspecialchars($oa['ctaTitle'] ?? 'Get an instant 36-point diagnostic audit for your venture.'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Button Text</label>
                    <input type="text" name="oa_cta_btn" value="<?php echo htmlspecialchars($oa['ctaBtnText'] ?? 'Start With Discovery'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Bottom CTA Button Link</label>
                    <input type="text" name="oa_cta_link" value="<?php echo htmlspecialchars($oa['ctaBtnLink'] ?? '/contact'); ?>">
                </div>
            </div>

            <div id="oa_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px;">
                <?php
                $oa_steps = $oa['steps'] ?? [
                    ['num' => '01', 'title' => 'Discover', 'tagline' => 'Diagnostic & Needs Audit', 'icon' => 'search', 'description' => 'We conduct a comprehensive 36-point diagnostic across your company structure, financial unit economics, and tech readiness.', 'points' => ['Entity & DPIIT audit', 'Grant scheme eligibility matching', 'Tech architecture assessment']],
                ];
                foreach ($oa_steps as $oaIdx => $oaItem):
                ?>
                    <div class="oa-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Phase #<?php echo $oaIdx + 1; ?></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Step Number (e.g. 01)</label>
                            <input type="text" name="oa_num[]" value="<?php echo htmlspecialchars($oaItem['num'] ?? str_pad((string)($oaIdx + 1), 2, '0', STR_PAD_LEFT)); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Phase Title</label>
                            <input type="text" name="oa_title_item[]" value="<?php echo htmlspecialchars($oaItem['title'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Tagline</label>
                            <input type="text" name="oa_tagline[]" value="<?php echo htmlspecialchars($oaItem['tagline'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Icon</label>
                            <select name="oa_icon[]">
                                <?php foreach (['search' => 'Search (Discover)', 'compass' => 'Compass (Strategize)', 'code' => 'Code (Develop)', 'rocket' => 'Rocket (Implement)', 'chart' => 'Chart (Optimize)'] as $icKey => $icLabel): ?>
                                    <option value="<?php echo $icKey; ?>" <?php echo ($oaItem['icon'] ?? 'search') === $icKey ? 'selected' : ''; ?>><?php echo $icLabel; ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Description</label>
                            <textarea name="oa_desc[]" rows="2"><?php echo htmlspecialchars($oaItem['description'] ?? ''); ?></textarea>
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Key Points (One per line)</label>
                            <textarea name="oa_points[]" rows="3"><?php echo htmlspecialchars(implode("\n", $oaItem['points'] ?? [])); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <script>
        function addApproachRow() {
            const c = document.getElementById('oa_container');
            const n = c.children.length + 1;
            const num = String(n).padStart(2, '0');
            const d = document.createElement('div');
            d.className = 'oa-item-card';
            d.style.cssText = 'padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
            d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:12px;padding:2px 8px;font-size:11px;">&times; Remove</button>
                <div style="font-weight:700;font-size:13px;margin-bottom:12px;color:var(--primary);">Phase #${n}</div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Step Number</label><input type="text" name="oa_num[]" value="${num}"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Phase Title</label><input type="text" name="oa_title_item[]" required></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Tagline</label><input type="text" name="oa_tagline[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Icon</label><select name="oa_icon[]"><option value="search">Search (Discover)</option><option value="compass">Compass (Strategize)</option><option value="code">Code (Develop)</option><option value="rocket">Rocket (Implement)</option><option value="chart">Chart (Optimize)</option></select></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Description</label><textarea name="oa_desc[]" rows="2"></textarea></div>
                <div class="form-group" style="margin-bottom:0;"><label class="form-label" style="font-size:11.5px;">Key Points (One per line)</label><textarea name="oa_points[]" rows="3"></textarea></div>`;
            c.appendChild(d);
        }
        </script>

        <!-- 7. Verified Founder Testimonials -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">7. Verified Founder Testimonials</div>
                    <div class="card-subtitle">Editable founder reviews carousel (add, edit, or remove testimonials)</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addTestimonialRow()">+ Add Testimonial</button>
            </div>

            <?php $tm = $data['testimonials'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="tm_badge" value="<?php echo htmlspecialchars($tm['badge'] ?? 'Verified Founder Testimonials'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="tm_title" value="<?php echo htmlspecialchars($tm['title'] ?? 'Trusted by Indian Founders & MSME Leaders'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="tm_description" rows="2"><?php echo htmlspecialchars($tm['description'] ?? 'Read unfiltered feedback from founders who secured sovereign grants, MSME subsidies, and corporate tax exemptions with VenturesNodes advisory.'); ?></textarea>
                </div>
            </div>

            <div id="tm_container" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px;">
                <?php
                $tm_items = $tm['items'] ?? [
                    ['name' => 'Meenakshi Sharma', 'role' => 'Director', 'company' => 'CraftVeda Organics', 'location' => 'Jodhpur, Rajasthan', 'scheme' => 'MSME ZED Certification & GeM', 'quantum' => '80% Certification Subsidy', 'rating' => 5, 'reviewDate' => '1 month ago', 'reviewText' => 'VenturesNodes guided our small enterprise through MSME ZED Bronze certification with an 80% government fee subsidy and onboarded us onto the GeM portal.'],
                ];
                foreach ($tm_items as $tmIdx => $tmItem):
                ?>
                    <div class="tm-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">Testimonial #<?php echo $tmIdx + 1; ?></div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Founder Name</label>
                            <input type="text" name="tm_name[]" value="<?php echo htmlspecialchars($tmItem['name'] ?? ''); ?>" required>
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Role (e.g. Founder & CEO)</label>
                            <input type="text" name="tm_role[]" value="<?php echo htmlspecialchars($tmItem['role'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Company</label>
                            <input type="text" name="tm_company[]" value="<?php echo htmlspecialchars($tmItem['company'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Location</label>
                            <input type="text" name="tm_location[]" value="<?php echo htmlspecialchars($tmItem['location'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Scheme / Service Tag</label>
                            <input type="text" name="tm_scheme[]" value="<?php echo htmlspecialchars($tmItem['scheme'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Quantum / Outcome Badge</label>
                            <input type="text" name="tm_quantum[]" value="<?php echo htmlspecialchars($tmItem['quantum'] ?? ''); ?>">
                        </div>
                        <input type="hidden" name="tm_rating[]" value="<?php echo (int)($tmItem['rating'] ?? 5); ?>">
                        <div class="form-group" style="margin-bottom: 10px;">
                            <label class="form-label" style="font-size: 11.5px;">Date Label (e.g. 1 month ago)</label>
                            <input type="text" name="tm_date[]" value="<?php echo htmlspecialchars($tmItem['reviewDate'] ?? 'Verified'); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11.5px;">Review Quote</label>
                            <textarea name="tm_text[]" rows="3"><?php echo htmlspecialchars($tmItem['reviewText'] ?? ''); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <script>
        function addTestimonialRow() {
            const c = document.getElementById('tm_container');
            const n = c.children.length + 1;
            const d = document.createElement('div');
            d.className = 'tm-item-card';
            d.style.cssText = 'padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
            d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:12px;padding:2px 8px;font-size:11px;">&times; Remove</button>
                <div style="font-weight:700;font-size:13px;margin-bottom:12px;color:var(--primary);">Testimonial #${n}</div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Founder Name</label><input type="text" name="tm_name[]" required></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Role</label><input type="text" name="tm_role[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Company</label><input type="text" name="tm_company[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Location</label><input type="text" name="tm_location[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Scheme / Service Tag</label><input type="text" name="tm_scheme[]"></div>
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Quantum / Outcome Badge</label><input type="text" name="tm_quantum[]"></div>
                <input type="hidden" name="tm_rating[]" value="5">
                <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Date Label</label><input type="text" name="tm_date[]" value="Verified"></div>
                <div class="form-group" style="margin-bottom:0;"><label class="form-label" style="font-size:11.5px;">Review Quote</label><textarea name="tm_text[]" rows="3"></textarea></div>`;
            c.appendChild(d);
        }
        </script>

        <!-- 8. Founder Intelligence & FAQs -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">8. Founder Intelligence &amp; FAQs</div>
                    <div class="card-subtitle">Editable Home page FAQs (animated video remains intact; add, edit, or remove FAQs)</div>
                </div>
                <button type="button" class="btn btn-secondary btn-sm" onclick="addFounderFaqRow()">+ Add FAQ</button>
            </div>

            <?php $ff = $data['founderFaq'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="ff_badge" value="<?php echo htmlspecialchars($ff['badge'] ?? 'Founder Intelligence & FAQs'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="ff_title" value="<?php echo htmlspecialchars($ff['title'] ?? 'Clear Answers to Critical Funding & Compliance Questions'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Subtitle</label>
                    <textarea name="ff_subtitle" rows="2"><?php echo htmlspecialchars($ff['subtitle'] ?? 'Everything you need to know about equity dilution, statutory compliance, scheme timelines, and jury evaluation criteria.'); ?></textarea>
                </div>
            </div>

            <div id="ff_container" style="display: flex; flex-direction: column; gap: 14px;">
                <?php
                $ff_items = $ff['items'] ?? [
                    ['question' => 'Do government grants require me to give up equity in my startup?', 'answer' => 'No. Schemes like SISFS, PMEGP, BIRAC BIG, and NIDHI-PRAYAS provide non-dilutive sovereign capital.', 'category' => 'grants'],
                ];
                foreach ($ff_items as $ffIdx => $ffItem):
                ?>
                    <div class="ff-item-card" style="padding: 16px; background: #f8fafc; border-radius: 12px; border: 1px solid var(--border-color); position: relative;">
                        <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position: absolute; top: 12px; right: 12px; padding: 2px 8px; font-size: 11px;">&times; Remove</button>
                        <div style="font-weight: 700; font-size: 13px; margin-bottom: 12px; color: var(--primary);">FAQ #<?php echo $ffIdx + 1; ?></div>
                        <div class="form-grid">
                            <div class="form-group" style="margin-bottom: 10px;">
                                <label class="form-label" style="font-size: 11.5px;">Question</label>
                                <input type="text" name="ff_q[]" value="<?php echo htmlspecialchars($ffItem['question'] ?? ''); ?>" required>
                            </div>
                            <div class="form-group" style="margin-bottom: 10px;">
                                <label class="form-label" style="font-size: 11.5px;">Category</label>
                                <select name="ff_cat[]">
                                    <?php foreach (['grants' => 'Grants & SISFS', 'tax' => 'Tax Exemption (80-IAC)', 'incubation' => 'Incubation & Juries', 'incorporation' => 'Company Formation'] as $fk => $fl): ?>
                                        <option value="<?php echo $fk; ?>" <?php echo ($ffItem['category'] ?? 'grants') === $fk ? 'selected' : ''; ?>><?php echo $fl; ?></option>
                                    <?php endforeach; ?>
                                </select>
                            </div>
                            <div class="form-group" style="grid-column: 1 / -1; margin-bottom: 0;">
                                <label class="form-label" style="font-size: 11.5px;">Answer</label>
                                <textarea name="ff_a[]" rows="2"><?php echo htmlspecialchars($ffItem['answer'] ?? ''); ?></textarea>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
        <script>
        function addFounderFaqRow() {
            const c = document.getElementById('ff_container');
            const n = c.children.length + 1;
            const d = document.createElement('div');
            d.className = 'ff-item-card';
            d.style.cssText = 'padding:16px;background:#f8fafc;border-radius:12px;border:1px solid var(--border-color);position:relative;';
            d.innerHTML = `<button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()" style="position:absolute;top:12px;right:12px;padding:2px 8px;font-size:11px;">&times; Remove</button>
                <div style="font-weight:700;font-size:13px;margin-bottom:12px;color:var(--primary);">FAQ #${n}</div>
                <div class="form-grid">
                    <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Question</label><input type="text" name="ff_q[]" required></div>
                    <div class="form-group" style="margin-bottom:10px;"><label class="form-label" style="font-size:11.5px;">Category</label><select name="ff_cat[]"><option value="grants">Grants & SISFS</option><option value="tax">Tax Exemption (80-IAC)</option><option value="incubation">Incubation & Juries</option><option value="incorporation">Company Formation</option></select></div>
                    <div class="form-group" style="grid-column:1 / -1;margin-bottom:0;"><label class="form-label" style="font-size:11.5px;">Answer</label><textarea name="ff_a[]" rows="2"></textarea></div>
                </div>`;
            c.appendChild(d);
        }
        </script>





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
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Firm Values (What Defines VenturesNodes)</label>
                    <textarea name="story_values" rows="3"><?php echo htmlspecialchars($data['story']['values'] ?? 'We stand for integrity, transparency, accountability, and client-first thinking. Every relationship and decision is guided by trust, ethical practices, and a commitment to lasting value.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Foundation Badge</label>
                    <input type="text" name="foundation_badge" value="<?php echo htmlspecialchars($data['story']['foundationBadge'] ?? 'OUR FOUNDATION'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Foundation Title</label>
                    <input type="text" name="foundation_title" value="<?php echo htmlspecialchars($data['story']['foundationTitle'] ?? 'What Defines VenturesNodes'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Foundation Subtitle</label>
                    <textarea name="foundation_subtitle" rows="2"><?php echo htmlspecialchars($data['story']['foundationSubtitle'] ?? 'Three core principles that guide our thinking, actions, and the value we create for startups, enterprises, and public institutions.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Experience Counter</label>
                    <input type="text" name="story_exp" value="<?php echo htmlspecialchars($data['story']['experienceYears'] ?? '10+'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">About Us Story Featured Visual (Image URL)</label>
                    <input type="text" name="story_image" value="<?php echo htmlspecialchars($data['story']['mainImage'] ?? ''); ?>" placeholder="/images/about-story.jpg">
                </div>
            </div>
        </div>

        <!-- 3. The 4 Pillars of Advisory Excellence -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">The 4 Pillars of Advisory Excellence</div>
                    <div class="card-subtitle">Our Advisory Architecture section shown right below the Executive Story</div>
                </div>
            </div>
            <div class="form-grid" style="margin-bottom: 16px;">
                <div class="form-group">
                    <label class="form-label">Section Eyebrow</label>
                    <input type="text" name="about_pillars_badge" value="<?php echo htmlspecialchars($data['story']['pillarsBadge'] ?? 'Our Advisory Architecture'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="about_pillars_title" value="<?php echo htmlspecialchars($data['story']['pillarsTitle'] ?? 'The 4 Pillars of VenturesNodes Advisory Excellence'); ?>">
                </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px;">
                <?php
                $ab_pillars = $data['story']['pillars'] ?? [
                    ['title' => '1. DPR Financial Modeling', 'description' => 'We engineer bank-grade Detailed Project Reports with unit economics, sensitivity models, and milestone budgeting aligned to ministry scoring rubrics.'],
                    ['title' => '2. Statutory Governance', 'description' => 'From DPIIT recognition and Section 80-IAC tax holiday certification to MSME Udyam and trademark rebates, we insulate your business from compliance risks.'],
                    ['title' => '3. Incubator Network Routing', 'description' => 'We strategically route applications to active central/state incubation centers with disbursed capital pools, bypassing dormant queues.'],
                    ['title' => '4. Post-Sanction Compliance', 'description' => 'We stay with you post-sanction, assisting with CA-certified Utilization Certificates (UC), milestone dockets, and subsequent tranche disbursements.'],
                ];
                foreach ($ab_pillars as $apIdx => $apItem):
                ?>
                    <div style="padding: 14px; background: #f8fafc; border-radius: 10px; border: 1px solid var(--border-color);">
                        <div style="font-weight: 700; font-size: 12px; margin-bottom: 8px; color: var(--primary);">Pillar #<?php echo $apIdx + 1; ?></div>
                        <div class="form-group" style="margin-bottom: 8px;">
                            <label class="form-label" style="font-size: 11px;">Title</label>
                            <input type="text" name="ab_pillar_title[]" value="<?php echo htmlspecialchars($apItem['title'] ?? ''); ?>">
                        </div>
                        <div class="form-group" style="margin-bottom: 0;">
                            <label class="form-label" style="font-size: 11px;">Description</label>
                            <textarea name="ab_pillar_desc[]" rows="3"><?php echo htmlspecialchars($apItem['description'] ?? ''); ?></textarea>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- 4. The Founder Advisory Manifesto -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">The Founder Advisory Manifesto</div>
                    <div class="card-subtitle">Ethical standards dark section above Benefits</div>
                </div>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="manifesto_badge" value="<?php echo htmlspecialchars($data['manifesto']['badge'] ?? 'The Founder Advisory Manifesto'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Title</label>
                    <input type="text" name="manifesto_title" value="<?php echo htmlspecialchars($data['manifesto']['title'] ?? 'Our Uncompromising Ethical Standards'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="manifesto_desc" rows="2"><?php echo htmlspecialchars($data['manifesto']['description'] ?? 'In an industry frequently tainted by aggressive brokers, fake guarantee promises, and predatory cuts, VenturesNodes was founded on total institutional integrity.'); ?></textarea>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                        <label class="form-label" style="margin:0;">What VenturesNodes Refuses To Do</label>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="addManifestoBullet('refuses_container', 'manifesto_refuses_item[]', '✕')">+ Add Bullet</button>
                    </div>
                    <div id="refuses_container" style="display:flex;flex-direction:column;gap:8px;">
                        <?php
                        $m_refuses = !empty($data['manifesto']['refuses']) ? $data['manifesto']['refuses'] : [
                            'We never make false "100% Guaranteed Funding" promises to extract advance token fees from ineligible ventures.',
                            'We never copy-paste generic AI or internet templates that get flagged and permanently blacklisted by incubator screening desks.',
                            'We never demand illegal 10%–20% cash cuts on disbursed government grant funds or pressure founders to dilute equity early.',
                            'We never abandon founders after initial portal submission, leaving them stranded during milestone audits and Utilization Certificate filings.',
                        ];
                        foreach ($m_refuses as $mr):
                        ?>
                            <div style="display:flex;gap:8px;align-items:center;">
                                <span style="color:#dc2626;font-weight:bold;">✕</span>
                                <input type="text" name="manifesto_refuses_item[]" value="<?php echo htmlspecialchars($mr); ?>" style="flex:1;margin:0;">
                                <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                        <label class="form-label" style="margin:0;">What VenturesNodes Delivers</label>
                        <button type="button" class="btn btn-secondary btn-sm" onclick="addManifestoBullet('delivers_container', 'manifesto_delivers_item[]', '✓')">+ Add Bullet</button>
                    </div>
                    <div id="delivers_container" style="display:flex;flex-direction:column;gap:8px;">
                        <?php
                        $m_delivers = !empty($data['manifesto']['delivers']) ? $data['manifesto']['delivers'] : [
                            'Rigorously honest 36-point pre-screening. If your company is not ready, we provide a concrete roadmap instead of false promises.',
                            'Bespoke bank-grade Detailed Project Reports (DPR) with defensible financial models and unit economics reviewed by Chartered professionals.',
                            '100% transparent, milestone-linked advisory invoicing. We prioritize sovereign non-dilutive capital to preserve your cap table.',
                            'Full-lifecycle support including simulated ISMC mock jury pitches, CA-certified Utilization Certificates, and milestone tranche guidance.',
                        ];
                        foreach ($m_delivers as $md):
                        ?>
                            <div style="display:flex;gap:8px;align-items:center;">
                                <span style="color:#16a34a;font-weight:bold;">✓</span>
                                <input type="text" name="manifesto_delivers_item[]" value="<?php echo htmlspecialchars($md); ?>" style="flex:1;margin:0;">
                                <button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                <script>
                function addManifestoBullet(containerId, inputName, icon) {
                    const c = document.getElementById(containerId);
                    const d = document.createElement('div');
                    d.style.cssText = 'display:flex;gap:8px;align-items:center;';
                    d.innerHTML = `<span style="font-weight:bold;">${icon}</span><input type="text" name="${inputName}" style="flex:1;margin:0;" placeholder="Enter bullet point..."><button type="button" class="btn btn-sm btn-danger" onclick="this.parentElement.remove()">&times;</button>`;
                    c.appendChild(d);
                }
                </script>
            </div>
        </div>

        <!-- 5. Bottom Founder Briefing CTA -->
        <div class="card">
            <div class="card-header">
                <div>
                    <div class="card-title">Bottom Founder Briefing CTA</div>
                    <div class="card-subtitle">Confidential Founder Briefing callout at the bottom of About Us</div>
                </div>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label class="form-label">CTA Badge</label>
                    <input type="text" name="about_cta_badge" value="<?php echo htmlspecialchars($data['cta']['badge'] ?? 'Confidential Founder Briefing • 100% NDA Protected'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">CTA Headline</label>
                    <input type="text" name="about_cta_title" value="<?php echo htmlspecialchars($data['cta']['title'] ?? 'Work With a Dedicated Startup & Scheme Advisory Desk'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">CTA Description</label>
                    <textarea name="about_cta_desc" rows="2"><?php echo htmlspecialchars($data['cta']['description'] ?? 'Whether you are structuring your initial Private Limited incorporation, preparing for an Incubator Seed Management Committee (ISMC) jury defense, or evaluating your grant eligibility across central and state schemes, our senior partners are here to guide you with uncompromising precision.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Primary Button Text</label>
                    <input type="text" name="about_cta_btn" value="<?php echo htmlspecialchars($data['cta']['btnText'] ?? 'Schedule Executive Briefing'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Primary Button Link</label>
                    <input type="text" name="about_cta_link" value="<?php echo htmlspecialchars($data['cta']['btnLink'] ?? '/contact'); ?>" placeholder="/contact">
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
            <?php $bh = $data['benefitsHeader'] ?? []; ?>
            <div class="form-grid" style="margin-bottom: 18px;">
                <div class="form-group">
                    <label class="form-label">Section Badge</label>
                    <input type="text" name="ben_badge" value="<?php echo htmlspecialchars($bh['badge'] ?? 'Our Core Principles'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Section Headline</label>
                    <input type="text" name="ben_title_main" value="<?php echo htmlspecialchars($bh['title'] ?? 'A Transparent Approach to Startup Growth & Schemes'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Section Description</label>
                    <textarea name="ben_desc_main" rows="2"><?php echo htmlspecialchars($bh['description'] ?? 'As a dedicated startup advisory firm, VenturesNodes focuses on genuine handholding for founders. We simplify the bureaucratic landscape so you can focus on building your product and serving customers.'); ?></textarea>
                </div>
                <div class="form-group">
                    <label class="form-label">Button Text</label>
                    <input type="text" name="ben_btn_text" value="<?php echo htmlspecialchars($bh['btnText'] ?? 'Talk to an Advisor'); ?>">
                </div>
                <div class="form-group">
                    <label class="form-label">Button Link</label>
                    <input type="text" name="ben_btn_link" value="<?php echo htmlspecialchars($bh['btnLink'] ?? '/contact'); ?>">
                </div>
                <div class="form-group" style="grid-column: 1 / -1;">
                    <label class="form-label">Featured Image URL</label>
                    <input type="text" name="ben_image" value="<?php echo htmlspecialchars($bh['image'] ?? 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=900'); ?>">
                </div>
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

