<?php
/**
 * VenturesNodes CMS - Database & Core Engine
 */

function get_db_connection() {
    static $db = null;
    if ($db !== null) {
        return $db;
    }

    $data_dir = __DIR__ . '/data';
    if (!is_dir($data_dir)) {
        @mkdir($data_dir, 0755, true);
    }

    $db_file = $data_dir . '/cms.sqlite';
    $is_new_db = !file_exists($db_file);

    try {
        $db = new PDO('sqlite:' . $db_file);
        $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

        // Ensure WAL mode for high concurrency
        $db->exec("PRAGMA journal_mode = WAL;");

        // Initialize schema if new
        init_cms_tables($db);

        if ($is_new_db) {
            seed_cms_data($db);
        }

        return $db;
    } catch (PDOException $e) {
        error_log("Database connection error: " . $e->getMessage());
        die("Database connection failed. Please ensure the server has SQLite support enabled.");
    }
}

function init_cms_tables($db) {
    // 1. Admin Users Table
    $db->exec("CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        email TEXT DEFAULT '',
        full_name TEXT DEFAULT 'Administrator',
        role TEXT DEFAULT 'super_admin',
        permissions TEXT DEFAULT '[\"all\"]',
        status TEXT DEFAULT 'active',
        last_login DATETIME DEFAULT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // Ensure existing admin_users table has new columns
    try {
        $cols = [];
        $res = $db->query("PRAGMA table_info(admin_users)")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($res as $c) {
            $cols[] = $c['name'];
        }
        if (!in_array('permissions', $cols)) {
            $db->exec("ALTER TABLE admin_users ADD COLUMN permissions TEXT DEFAULT '[\"all\"]'");
        }
        if (!in_array('status', $cols)) {
            $db->exec("ALTER TABLE admin_users ADD COLUMN status TEXT DEFAULT 'active'");
        }
        if (!in_array('last_login', $cols)) {
            $db->exec("ALTER TABLE admin_users ADD COLUMN last_login DATETIME DEFAULT NULL");
        }
    } catch (Exception $e) {}

    // 2. Global Site Settings (Key-Value)
    $db->exec("CREATE TABLE IF NOT EXISTS site_settings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        setting_key TEXT UNIQUE NOT NULL,
        setting_value TEXT DEFAULT '',
        setting_group TEXT DEFAULT 'general'
    )");

    // 3. Page Content Blocks (JSON per page slug)
    $db->exec("CREATE TABLE IF NOT EXISTS pages_content (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        page_slug TEXT UNIQUE NOT NULL,
        page_title TEXT NOT NULL,
        content_json TEXT NOT NULL,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // 4. Services Table (Full dynamic management)
    $db->exec("CREATE TABLE IF NOT EXISTS services (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        category TEXT DEFAULT 'schemes',
        title TEXT NOT NULL,
        subtitle TEXT DEFAULT '',
        description TEXT DEFAULT '',
        image TEXT DEFAULT '',
        benefits_json TEXT DEFAULT '[]',
        features_json TEXT DEFAULT '[]',
        process TEXT DEFAULT '',
        faqs_json TEXT DEFAULT '[]',
        testimonials_json TEXT DEFAULT '[]',
        cta_title TEXT DEFAULT 'Ready to Elevate Your Startup?',
        cta_desc TEXT DEFAULT 'Speak with our senior funding consultants today.',
        cta_btn_text TEXT DEFAULT 'Book Free Consultation',
        cta_btn_link TEXT DEFAULT '/contact',
        pricing TEXT DEFAULT '',
        brochure_pdf_url TEXT DEFAULT '',
        brochure_pdf_name TEXT DEFAULT '',
        display_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    try {
        $cols = [];
        $res = $db->query("PRAGMA table_info(services)")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($res as $c) {
            $cols[] = $c['name'];
        }
        if (!in_array('pricing', $cols)) {
            $db->exec("ALTER TABLE services ADD COLUMN pricing TEXT DEFAULT ''");
        }
        if (!in_array('documents_json', $cols)) {
            $db->exec("ALTER TABLE services ADD COLUMN documents_json TEXT DEFAULT '[]'");
        }
        if (!in_array('process_json', $cols)) {
            $db->exec("ALTER TABLE services ADD COLUMN process_json TEXT DEFAULT '[]'");
        }
        if (!in_array('custom_blocks_json', $cols)) {
            $db->exec("ALTER TABLE services ADD COLUMN custom_blocks_json TEXT DEFAULT '[]'");
        }
        if (!in_array('brochure_pdf_url', $cols)) {
            $db->exec("ALTER TABLE services ADD COLUMN brochure_pdf_url TEXT DEFAULT ''");
        }
        if (!in_array('brochure_pdf_name', $cols)) {
            $db->exec("ALTER TABLE services ADD COLUMN brochure_pdf_name TEXT DEFAULT ''");
        }
    } catch (Exception $e) {}

    // 4b. Service Categories Table (Full Dynamic Categories)
    $db->exec("CREATE TABLE IF NOT EXISTS service_categories (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        subtitle TEXT DEFAULT '',
        description TEXT DEFAULT '',
        icon TEXT DEFAULT 'Layers',
        display_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    try {
        $cat_count = (int)$db->query("SELECT COUNT(*) FROM service_categories")->fetchColumn();
        if ($cat_count === 0) {
            $initial_cats = [
                ['schemes', 'Govt. Schemes & Grants', 'Central & State Subsidies', 'Central and state government financial schemes, grants, and subsidies.', 'Landmark', 1],
                ['it', 'IT & Digital Services', 'Web, Mobile & Cloud Platforms', 'Custom full-stack web platforms, mobile apps, and cloud infrastructure.', 'Code', 2],
                ['ai', 'AI & Automation', 'Chatbots, RAG & Agents', 'Custom AI chatbots, workflow automation, and voice calling agents.', 'Bot', 3],
                ['marketing', 'Marketing & Growth', 'SEO, Ads & B2B Leads', 'Performance marketing, SEO, B2B lead generation, and brand systems.', 'TrendingUp', 4],
                ['legal', 'Legal & Compliance', 'Incorporation, DPIIT & IP', 'Company incorporation, DPIIT registration, GST, and IP protection.', 'ShieldCheck', 5]
            ];
            $c_stmt = $db->prepare("INSERT INTO service_categories (slug, name, subtitle, description, icon, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, 1)");
            foreach ($initial_cats as $c) {
                $c_stmt->execute($c);
            }
        }
    } catch (Exception $e) {}

    // 5. Blog Posts Table
    $db->exec("CREATE TABLE IF NOT EXISTS blog_posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        title TEXT NOT NULL,
        excerpt TEXT DEFAULT '',
        content TEXT DEFAULT '',
        cover_image TEXT DEFAULT '',
        author_name TEXT DEFAULT 'VenturesNodes Team',
        author_role TEXT DEFAULT 'Startup Advisor',
        published_date TEXT DEFAULT '',
        category TEXT DEFAULT 'Government Schemes',
        is_published INTEGER DEFAULT 1,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // 6. Team Members Table
    $db->exec("CREATE TABLE IF NOT EXISTS team_members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        slug TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        role TEXT NOT NULL,
        bio TEXT DEFAULT '',
        image TEXT DEFAULT '',
        linkedin_url TEXT DEFAULT '',
        email TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        display_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // 7. FAQs Table
    $db->exec("CREATE TABLE IF NOT EXISTS faqs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        category TEXT DEFAULT 'General',
        question TEXT NOT NULL,
        answer TEXT NOT NULL,
        display_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // 8. Pricing Plans Table
    $db->exec("CREATE TABLE IF NOT EXISTS pricing_plans (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        tier_name TEXT NOT NULL,
        price TEXT NOT NULL,
        period TEXT DEFAULT 'Month',
        description TEXT DEFAULT '',
        is_popular INTEGER DEFAULT 0,
        features_json TEXT DEFAULT '[]',
        button_text TEXT DEFAULT 'Get Started',
        button_link TEXT DEFAULT '/contact',
        display_order INTEGER DEFAULT 0,
        is_active INTEGER DEFAULT 1,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // 9. Form Leads & Inquiries Table
    $db->exec("CREATE TABLE IF NOT EXISTS leads (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        source TEXT DEFAULT 'Website',
        first_name TEXT DEFAULT '',
        last_name TEXT DEFAULT '',
        name TEXT DEFAULT '',
        email TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        subject TEXT DEFAULT '',
        message TEXT DEFAULT '',
        company_stage TEXT DEFAULT '',
        goals TEXT DEFAULT '',
        extra_details TEXT DEFAULT '',
        status TEXT DEFAULT 'New',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    // 10. Media Library Table
    $db->exec("CREATE TABLE IF NOT EXISTS media (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        filename TEXT NOT NULL,
        original_name TEXT NOT NULL,
        file_path TEXT NOT NULL,
        file_size INTEGER DEFAULT 0,
        file_type TEXT DEFAULT '',
        document_title TEXT DEFAULT '',
        attached_service_slug TEXT DEFAULT '',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )");

    try {
        $mcols = [];
        $mres = $db->query("PRAGMA table_info(media)")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($mres as $mc) {
            $mcols[] = $mc['name'];
        }
        if (!in_array('attached_service_slug', $mcols)) {
            $db->exec("ALTER TABLE media ADD COLUMN attached_service_slug TEXT DEFAULT ''");
        }
        if (!in_array('document_title', $mcols)) {
            $db->exec("ALTER TABLE media ADD COLUMN document_title TEXT DEFAULT ''");
        }
    } catch (Exception $e) {}

    // 11. SEO & Redirects Table (Maintains backward compatibility with original seo.sqlite)
    $db->exec("CREATE TABLE IF NOT EXISTS pages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        url_slug TEXT UNIQUE NOT NULL,
        target_html_file TEXT DEFAULT '',
        meta_title TEXT DEFAULT '',
        meta_description TEXT DEFAULT '',
        keywords TEXT DEFAULT '',
        canonical_url TEXT DEFAULT '',
        og_title TEXT DEFAULT '',
        og_description TEXT DEFAULT '',
        og_image TEXT DEFAULT '',
        robots_meta TEXT DEFAULT 'index, follow',
        custom_head_tags TEXT DEFAULT '',
        focus_keyword TEXT DEFAULT '',
        schema_type TEXT DEFAULT 'WebPage',
        schema_json TEXT DEFAULT '',
        priority TEXT DEFAULT '0.8',
        changefreq TEXT DEFAULT 'weekly',
        is_redirect INTEGER DEFAULT 0,
        redirect_url TEXT DEFAULT ''
    )");

    try {
        $scols = [];
        $sres = $db->query("PRAGMA table_info(pages)")->fetchAll(PDO::FETCH_ASSOC);
        foreach ($sres as $sc) {
            $scols[] = $sc['name'];
        }
        if (!in_array('focus_keyword', $scols)) {
            $db->exec("ALTER TABLE pages ADD COLUMN focus_keyword TEXT DEFAULT ''");
        }
        if (!in_array('schema_type', $scols)) {
            $db->exec("ALTER TABLE pages ADD COLUMN schema_type TEXT DEFAULT 'WebPage'");
        }
        if (!in_array('schema_json', $scols)) {
            $db->exec("ALTER TABLE pages ADD COLUMN schema_json TEXT DEFAULT ''");
        }
        if (!in_array('priority', $scols)) {
            $db->exec("ALTER TABLE pages ADD COLUMN priority TEXT DEFAULT '0.8'");
        }
        if (!in_array('changefreq', $scols)) {
            $db->exec("ALTER TABLE pages ADD COLUMN changefreq TEXT DEFAULT 'weekly'");
        }
    } catch (Exception $e) {}
}

function get_site_setting($db, $key, $default = '') {
    $stmt = $db->prepare("SELECT setting_value FROM site_settings WHERE setting_key = ?");
    $stmt->execute([$key]);
    $res = $stmt->fetchColumn();
    return ($res !== false) ? $res : $default;
}

function get_all_site_settings($db) {
    $stmt = $db->query("SELECT setting_key, setting_value FROM site_settings");
    $rows = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    return $rows;
}

function get_page_content($db, $slug) {
    $stmt = $db->prepare("SELECT content_json FROM pages_content WHERE page_slug = ?");
    $stmt->execute([$slug]);
    $json = $stmt->fetchColumn();
    if ($json) {
        return json_decode($json, true);
    }
    return null;
}

/**
 * SEO Suite Helpers - Unified SEO retrieval and persistence
 */
function get_seo_for_url($db, $url_slug) {
    if (!$db) $db = get_db_connection();
    if (empty($url_slug) || $url_slug === 'home') $url_slug = '/';
    if ($url_slug !== '/' && strpos($url_slug, '/') !== 0) {
        $url_slug = '/' . $url_slug;
    }

    $stmt = $db->prepare("SELECT * FROM pages WHERE url_slug = ?");
    $stmt->execute([$url_slug]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($row) return $row;

    // Check trimmed alternative format
    $alt = rtrim($url_slug, '/');
    if ($alt === '') $alt = '/';
    $stmt = $db->prepare("SELECT * FROM pages WHERE url_slug = ?");
    $stmt->execute([$alt]);
    return $stmt->fetch(PDO::FETCH_ASSOC) ?: null;
}

function save_seo_for_url($db, $url_slug, $data) {
    if (!$db) $db = get_db_connection();
    if (empty($url_slug) || $url_slug === 'home') $url_slug = '/';
    if ($url_slug !== '/' && strpos($url_slug, '/') !== 0) {
        $url_slug = '/' . $url_slug;
    }

    // Only process if at least one SEO field was submitted
    $has_seo_payload = false;
    $seo_keys = [
        'seo_meta_title', 'meta_title', 'seo_meta_desc', 'seo_meta_description', 'meta_description',
        'seo_focus_keyword', 'focus_keyword', 'seo_canonical', 'canonical_url',
        'seo_og_title', 'og_title', 'seo_og_desc', 'og_description', 'seo_og_image', 'og_image',
        'seo_robots', 'robots_meta', 'seo_schema_type', 'schema_type', 'seo_schema_json', 'schema_json',
        'seo_custom_head_tags', 'custom_head_tags', 'seo_priority', 'priority', 'seo_changefreq', 'changefreq',
        'seo_is_redirect', 'is_redirect', 'seo_redirect_url', 'redirect_url'
    ];
    foreach ($seo_keys as $k) {
        if (isset($data[$k])) {
            $has_seo_payload = true;
            break;
        }
    }
    if (!$has_seo_payload) return false;

    $stmt = $db->prepare("SELECT * FROM pages WHERE url_slug = ?");
    $stmt->execute([$url_slug]);
    $existing = $stmt->fetch(PDO::FETCH_ASSOC);

    $focus_keyword = trim($data['seo_focus_keyword'] ?? $data['focus_keyword'] ?? ($existing['focus_keyword'] ?? ''));
    $meta_title = trim($data['seo_meta_title'] ?? $data['meta_title'] ?? ($existing['meta_title'] ?? ''));
    $meta_description = trim($data['seo_meta_desc'] ?? $data['seo_meta_description'] ?? $data['meta_description'] ?? ($existing['meta_description'] ?? ''));
    $keywords = trim($data['seo_keywords'] ?? $data['keywords'] ?? ($existing['keywords'] ?? ''));
    $canonical_url = trim($data['seo_canonical'] ?? $data['canonical_url'] ?? ($existing['canonical_url'] ?? ''));
    $og_title = trim($data['seo_og_title'] ?? $data['og_title'] ?? ($existing['og_title'] ?? ''));
    $og_description = trim($data['seo_og_desc'] ?? $data['seo_og_description'] ?? $data['og_description'] ?? ($existing['og_description'] ?? ''));
    $og_image = trim($data['seo_og_image'] ?? $data['og_image'] ?? ($existing['og_image'] ?? ''));
    $robots_meta = $data['seo_robots'] ?? $data['robots_meta'] ?? ($existing['robots_meta'] ?? 'index, follow');
    $schema_type = $data['seo_schema_type'] ?? $data['schema_type'] ?? ($existing['schema_type'] ?? 'WebPage');
    $schema_json = trim($data['seo_schema_json'] ?? $data['schema_json'] ?? ($existing['schema_json'] ?? ''));
    $custom_head_tags = trim($data['seo_custom_head_tags'] ?? $data['custom_head_tags'] ?? ($existing['custom_head_tags'] ?? ''));
    $priority = $data['seo_priority'] ?? $data['priority'] ?? ($existing['priority'] ?? '0.8');
    $changefreq = $data['seo_changefreq'] ?? $data['changefreq'] ?? ($existing['changefreq'] ?? 'weekly');
    
    // For checkbox, if form was submitted with SEO fields, unchecked means 0
    if (isset($data['seo_submitted']) || isset($data['seo_meta_title']) || isset($data['meta_title'])) {
        $is_redirect = (!empty($data['seo_is_redirect']) || !empty($data['is_redirect'])) ? 1 : 0;
    } else {
        $is_redirect = $existing ? ($existing['is_redirect'] ?? 0) : 0;
    }
    $redirect_url = trim($data['seo_redirect_url'] ?? $data['redirect_url'] ?? ($existing['redirect_url'] ?? ''));
    
    $target_html_file = trim($data['seo_target_html_file'] ?? $data['target_html_file'] ?? ($existing['target_html_file'] ?? ''));
    if (empty($target_html_file)) {
        if ($url_slug === '/') {
            $target_html_file = 'index.html';
        } else {
            $target_html_file = trim($url_slug, '/') . '/index.html';
        }
    }

    if ($existing) {
        $u_stmt = $db->prepare("UPDATE pages SET 
            target_html_file=?, focus_keyword=?, meta_title=?, meta_description=?, keywords=?,
            canonical_url=?, og_title=?, og_description=?, og_image=?, robots_meta=?,
            schema_type=?, schema_json=?, custom_head_tags=?, priority=?, changefreq=?,
            is_redirect=?, redirect_url=?
            WHERE id=?");
        $u_stmt->execute([
            $target_html_file, $focus_keyword, $meta_title, $meta_description, $keywords,
            $canonical_url, $og_title, $og_description, $og_image, $robots_meta,
            $schema_type, $schema_json, $custom_head_tags, $priority, $changefreq,
            $is_redirect, $redirect_url, $existing['id']
        ]);
    } else {
        $i_stmt = $db->prepare("INSERT INTO pages (
            url_slug, target_html_file, focus_keyword, meta_title, meta_description, keywords,
            canonical_url, og_title, og_description, og_image, robots_meta,
            schema_type, schema_json, custom_head_tags, priority, changefreq,
            is_redirect, redirect_url
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $i_stmt->execute([
            $url_slug, $target_html_file, $focus_keyword, $meta_title, $meta_description, $keywords,
            $canonical_url, $og_title, $og_description, $og_image, $robots_meta,
            $schema_type, $schema_json, $custom_head_tags, $priority, $changefreq,
            $is_redirect, $redirect_url
        ]);
    }

    return true;
}

function seed_cms_data($db) {
    // 1. Create or Update Default Super Admin
    $stmt = $db->prepare("SELECT id FROM admin_users WHERE username = 'admin'");
    $stmt->execute();
    $existing = $stmt->fetch();
    if (!$existing) {
        $hash = password_hash('admin123', PASSWORD_DEFAULT);
        $insert = $db->prepare("INSERT INTO admin_users (username, password_hash, email, full_name, role, permissions, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $insert->execute(['admin', $hash, 'admin@venturesnodes.com', 'Super Administrator', 'super_admin', json_encode(['all']), 'active']);
    } else {
        $update = $db->prepare("UPDATE admin_users SET role = 'super_admin', permissions = '[\"all\"]' WHERE username = 'admin' AND (role = 'admin' OR role = 'superadmin')");
        $update->execute();
    }

    // 2. Seed Default Site Settings
    $default_settings = [
        'site_title' => 'VenturesNodes | Expert Startup Consultation',
        'tagline' => 'A Focused Startup Consultancy',
        'logo_text' => 'Ventures ',
        'logo_text_highlight' => 'Nodes',
        'logo_image' => '/logo.png',
        'favicon_image' => '/icon.jpg',
        'phone' => '+91 70231 49122',
        'whatsapp' => '+91 70231 49122',
        'whatsapp_message' => 'Hi VenturesNodes, I would like to know more about your services.',
        'email' => 'Contact@venturesnodes.com',
        'address' => '312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan, 302020',
        'working_hours' => 'Monday - Saturday: 9:30 AM - 6:30 PM',
        'header_cta_text' => 'Book Consultation',
        'header_cta_link' => '/contact',
        'footer_description' => 'We guide and consult Indian startups and MSMEs to build an Atmanirbhar Bharat.',
        'footer_copyright' => '© 2026 VenturesNodes. All rights reserved.',
        'footer_disclaimer' => 'VenturesNodes is a consultancy service provider specializing in startup consultation. We are not associated or in collaboration with any Government/Non-Government Agency / Institutions / Organisation / Department. For service payments, please ensure all transactions are made directly to our official company account.',
        'social_linkedin' => 'https://linkedin.com/company/venturesnodes',
        'social_twitter' => 'https://twitter.com/venturesnodes',
        'social_instagram' => 'https://instagram.com/venturesnodes',
        'social_facebook' => 'https://facebook.com/venturesnodes',
        'social_youtube' => 'https://youtube.com/@venturesnodes',
        'modal_enabled' => '1',
        'modal_delay_ms' => '3000',
        'modal_title' => 'Get Expert Startup Guidance',
        'modal_subtitle' => 'Connect with our senior consultants for government schemes, DPIIT registration, and funding.',
        'modal_badge' => 'Incubation Support 2026',
        'modal_cta_text' => 'Claim Free Consultation',
        'modal_footer_text' => 'Direct official support for Indian founders',
        'modal_footer_link' => '/about',
        'google_analytics_id' => '',
        'gtm_container_id' => '',
        'google_search_console_code' => '',
        'bing_verification_code' => '',
        'custom_head_scripts' => '',
        'custom_body_scripts' => '',
        'custom_head_scripts' => '',
        'custom_body_scripts' => ''
    ];

    $set_stmt = $db->prepare("INSERT OR REPLACE INTO site_settings (setting_key, setting_value) VALUES (?, ?)");
    foreach ($default_settings as $k => $v) {
        $set_stmt->execute([$k, $v]);
    }

    // 3. Seed Home Page Content
    $home_data = [
        'hero' => [
            'badge' => 'Strategic IT & Business Advisory',
            'title' => 'A Focused Startup Consultancy',
            'description' => 'Helping Indian founders navigate registrations, grants, incubation, and growth opportunities with expert precision.',
            'primaryBtnText' => 'Explore Our Services',
            'primaryBtnLink' => '/services',
            'secondaryBtnText' => 'Book Strategic Consultation',
            'secondaryBtnLink' => '/contact'
        ],
        'stats' => [
            ['value' => '1-on-1', 'label' => 'Dedicated Scheme Advisory', 'icon' => 'users'],
            ['value' => 'Official', 'label' => 'Govt Scheme Guidelines Aligned', 'icon' => 'shield'],
            ['value' => 'End-to-End', 'label' => 'Application & Compliance Care', 'icon' => 'file'],
            ['value' => '100%', 'label' => 'Transparent & Genuine Process', 'icon' => 'bank']
        ],
        'process' => [
            ['id' => 'incorporation', 'title' => 'Company Setup & Compliance', 'description' => 'Launch your business correctly with zero compliance headaches.'],
            ['id' => 'grants', 'title' => 'Government Grants & Funds', 'description' => 'Unlock seed funding and non-dilutive capital for your venture.'],
            ['id' => 'strategy', 'title' => 'Strategic Consultancy', 'description' => 'Expert guidance for pitch decks and scalable business models.'],
            ['id' => 'growth', 'title' => 'Digital Ecosystem & Scale', 'description' => 'Accelerate your market reach with digital transformation.']
        ],
        'about' => [
            'subtitle' => 'Ecosystem Support',
            'title' => 'The Strongest Support Ecosystem for Startups & MSMEs',
            'description' => 'Providing pan-India guidance. Connect with institutional support, receive expert training, and nurture your startup from idea to scale.',
            'centersCount' => 'Pan-India',
            'presenceText' => 'Reach',
            'trustedText' => 'Empowering MSMEs',
            'image' => 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80'
        ],
        'reels' => [
            ['platform' => 'youtube', 'videoUrl' => 'https://www.youtube.com/shorts/3iZk3zJ2N-8'],
            ['platform' => 'youtube', 'videoUrl' => 'https://www.youtube.com/shorts/7N_7T3f_Tf8'],
            ['platform' => 'youtube', 'videoUrl' => 'https://www.youtube.com/shorts/3iZk3zJ2N-8']
        ],
        'leadMagnet' => [
            'badge' => 'Free Founder Guide',
            'title' => 'Get The 2026 Startup Grants & Seed Funding Blueprint',
            'description' => 'Download our exclusive 35-page guide covering all 40+ central and state schemes, eligibility matrices, and pitch deck templates.',
            'btnText' => 'Download Free Blueprint',
            'fileUrl' => '/contact'
        ]
    ];
    $page_stmt = $db->prepare("INSERT OR REPLACE INTO pages_content (page_slug, page_title, content_json) VALUES (?, ?, ?)");
    $page_stmt->execute(['home', 'Home Page', json_encode($home_data, JSON_PRETTY_PRINT)]);

    // 4. Seed About Page Content
    $about_data = [
        'hero' => [
            'title' => 'About Us',
            'subtitle' => 'Our mission and story of empowering Indian founders'
        ],
        'story' => [
            'title' => 'Empowering Your Business Journey',
            'subtitle' => 'Our Story',
            'description' => 'VenturesNodes is dedicated to building a robust ecosystem for startups and MSMEs. We simplify complex government schemes, handle your compliances, and prepare you for scaling and securing funds.',
            'experienceYears' => '10+',
            'features' => [
                'Expert Consultation',
                'End-to-end Compliance',
                'Government Grants Strategy',
                'Seed Funding Access'
            ],
            'mainImage' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80'
        ],
        'benefits' => [
            ['title' => 'Tailored Solutions', 'description' => 'Custom strategies designed specifically for your industry and stage of growth.', 'icon' => 'briefcase'],
            ['title' => 'Nationwide Reach', 'description' => 'Access a network of resources and incubation centers across India.', 'icon' => 'globe'],
            ['title' => 'Proven Success', 'description' => 'Dedicated to driving high success rates for MSMEs.', 'icon' => 'shield']
        ],
        'schemesBanner' => [
            'title' => 'Ready to Explore Government Funding for Your Startup?',
            'description' => 'Our dedicated consultants will evaluate your eligibility across 20+ schemes within 24 hours.',
            'btnText' => 'Check Eligibility Now',
            'btnLink' => '/eligibility'
        ]
    ];
    $page_stmt->execute(['about', 'About Us', json_encode($about_data, JSON_PRETTY_PRINT)]);

    // 5. Seed Contact Page Content
    $contact_data = [
        'hero' => [
            'title' => 'Contact Us',
            'subtitle' => 'Get in touch with our expert startup consultants'
        ],
        'form' => [
            'title' => 'Send Us a Message',
            'subtitle' => 'Fill out the form below and our consulting team will get back to you within 24 hours.',
            'submitBtnText' => 'Send Message',
            'successMessage' => 'Thank you! Your message has been sent successfully. Our team will contact you shortly.'
        ],
        'mapEmbedUrl' => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3559.882194883446!2d75.7686884761405!3d26.84368596309859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db5f2842bb5ab%3A0x6b77259f93ee74f4!2sMansarovar%20Plaza!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin'
    ];
    $page_stmt->execute(['contact', 'Contact Us', json_encode($contact_data, JSON_PRETTY_PRINT)]);

    // 6. Seed Assessment Page Content
    $assessment_data = [
        'hero' => [
            'title' => 'Startup Funding Readiness Assessment',
            'subtitle' => 'Free Eligibility Check',
            'description' => 'Fill out this quick assessment to discover which government grants, incubator programs, and tax benefits your startup qualifies for. A dedicated consultant will review your profile and schedule a free consultation call.'
        ]
    ];
    $page_stmt->execute(['assessment', 'Assessment', json_encode($assessment_data, JSON_PRETTY_PRINT)]);

    // 7. Seed Eligibility Page Content
    $eligibility_data = [
        'hero' => [
            'title' => 'Check Your Eligibility',
            'subtitle' => 'Find matching government grants and schemes in under 2 minutes',
            'description' => 'Answer a few simple questions regarding your stage, revenue, and sector to generate an instant scheme compatibility report.'
        ]
    ];
    $page_stmt->execute(['eligibility', 'Eligibility Checker', json_encode($eligibility_data, JSON_PRETTY_PRINT)]);

    // 8. Seed Location Page Content (Jaipur)
    $location_data = [
        'hero' => [
            'title' => 'Startup & MSME Consultant in Jaipur',
            'subtitle' => 'Premier local consulting hub in Mansarovar, Jaipur'
        ],
        'title' => 'Expert Startup Consulting in Jaipur, Rajasthan',
        'description' => 'Looking for a reliable Startup Consultant in Jaipur? VenturesNodes offers end-to-end guidance for entrepreneurs and MSMEs in Rajasthan. From Startup India registration to securing seed funding and government grants, our local experts are here to help you build an Atmanirbhar Bharat.',
        'servicesList' => [
            'Startup India Registration Jaipur: Get recognized by DPIIT with our expert help.',
            'MSME Consultant Jaipur: Udyam registration and compliance made easy for local businesses.',
            'Funding & Grant Assistance: Navigate Rajasthan state grants, RKVY RAFTAAR, and Seed Fund schemes.',
            'Incubation Support: Connect with top incubators in Jaipur and across India.'
        ],
        'officeDetails' => [
            'name' => 'VenturesNodes Business Solution',
            'address' => '312, 3rd Floor, Mansarovar Plaza, Madhyam Marg, Mansarovar, Jaipur, Rajasthan 302020',
            'phone' => '+91 70231 49122',
            'email' => 'Contact@venturesnodes.com'
        ]
    ];
    $page_stmt->execute(['location-jaipur', 'Jaipur Location', json_encode($location_data, JSON_PRETTY_PRINT)]);

    // 9. Seed Legal Pages Content
    $legal_data = [
        'privacy-policy' => [
            'title' => 'Privacy Policy',
            'lastUpdated' => 'June 2026',
            'content' => "<p>At VenturesNodes, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.</p><h3>Information We Collect</h3><p>We may collect personal identification information from Users in a variety of ways, including, but not limited to, when Users visit our site, fill out an assessment form, or submit an inquiry.</p><h3>How We Use Collected Information</h3><p>VenturesNodes may collect and use Users personal information to improve customer service, personalize user experience, process inquiries, and provide guidance on schemes and grants.</p>"
        ],
        'terms-conditions' => [
            'title' => 'Terms and Conditions',
            'lastUpdated' => 'June 2026',
            'content' => "<p>Welcome to VenturesNodes. By accessing and using this website, you agree to comply with and be bound by the following terms and conditions of use.</p><h3>Nature of Services</h3><p>VenturesNodes provides advisory and consultancy support. We are an independent consultancy and not affiliated directly with any government agency. Official sanctions depend upon statutory government approvals and meeting scheme criteria.</p>"
        ],
        'refund-policy' => [
            'title' => 'Refund Policy',
            'lastUpdated' => 'June 2026',
            'content' => "<p>We strive to provide outstanding consultancy services. Due to the professional advisory nature of our work and customized documentation preparation, consulting fees are non-refundable once documentation work has commenced.</p>"
        ]
    ];
    $page_stmt->execute(['legal', 'Legal Policies', json_encode($legal_data, JSON_PRETTY_PRINT)]);

    // 10. Seed Services (Check content/services.json first)
    $services_json_file = is_dir(__DIR__ . '/content') ? __DIR__ . '/content/services.json' : dirname(__DIR__) . '/content/services.json';
    if (file_exists($services_json_file)) {
        $loaded_services = json_decode(file_get_contents($services_json_file), true);
        if (!empty($loaded_services) && is_array($loaded_services)) {
            $srv_stmt = $db->prepare("INSERT OR REPLACE INTO services (slug, category, title, subtitle, description, image, benefits_json, features_json, process, faqs_json, cta_title, cta_desc, cta_btn_text, cta_btn_link, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)");
            foreach ($loaded_services as $s) {
                $srv_stmt->execute([
                    $s['slug'],
                    $s['category'] ?? 'schemes',
                    $s['title'],
                    $s['subtitle'] ?? '',
                    $s['description'] ?? '',
                    $s['image'] ?? '',
                    json_encode($s['benefits'] ?? [], JSON_UNESCAPED_UNICODE),
                    json_encode($s['features'] ?? [], JSON_UNESCAPED_UNICODE),
                    $s['process'] ?? '',
                    json_encode($s['faqs'] ?? [], JSON_UNESCAPED_UNICODE),
                    $s['cta_title'] ?? 'Ready to Elevate Your Startup?',
                    $s['cta_desc'] ?? 'Speak with our senior funding consultants today.',
                    $s['cta_btn_text'] ?? 'Book Free Consultation',
                    $s['cta_btn_link'] ?? '/contact',
                    $s['display_order'] ?? 0
                ]);
            }
        }
    } else {
    $services_to_seed = [
        [
            'slug' => 'startup-india',
            'category' => 'schemes',
            'title' => 'Startup India Registration',
            'subtitle' => 'DPIIT Recognition',
            'description' => 'Get recognized by Startup India and unlock access to grants, incubators, and government support like tax exemptions.',
            'image' => 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Tax Exemption', 'description' => 'Apply for 80-IAC 3-year income tax holiday.'],
                ['title' => 'Easy Patent Filing', 'description' => 'Fast-track patent applications with up to 80% rebate.'],
                ['title' => 'Government Tenders', 'description' => 'Exemption from prior turnover and experience criteria.']
            ],
            'features' => [
                ['title' => 'Official Recognition', 'desc' => 'Get your startup officially certified by DPIIT.'],
                ['title' => 'Self-Certification', 'desc' => 'Self-certify compliance under 6 Labour and 3 Environmental laws.']
            ],
            'process' => 'Document Prep -> DPIIT Submission -> Certificate Issuance',
            'faqs' => [
                ['question' => 'How long does DPIIT recognition take?', 'answer' => 'Typically 2 to 5 business days after proper document submission.'],
                ['question' => 'Is a Private Limited company mandatory?', 'answer' => 'You can be registered as a Pvt Ltd, LLP, or Registered Partnership.']
            ]
        ],
        [
            'slug' => 'seed-fund',
            'category' => 'schemes',
            'title' => 'Startup India Seed Fund Scheme (SISFS)',
            'subtitle' => 'Upto ₹25 Lakh Funding',
            'description' => 'Early-stage financial support for startups under the Startup India Seed Fund Scheme (SISFS) for prototype development, market entry, and commercialization.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'No Collateral Required', 'description' => 'Pure non-dilutive grant/convertible debenture.'],
                ['title' => 'Incubator Support', 'description' => 'Direct incubation and mentoring from certified incubators.'],
                ['title' => 'Fast Disbursement', 'description' => 'Structured tranches for product testing and pilots.']
            ],
            'features' => [
                ['title' => 'Early Stage Focus', 'desc' => 'Perfect for prototype development to market entry phase.'],
                ['title' => 'Government Backed', 'desc' => 'Administered through DPIIT approved incubators across India.']
            ],
            'process' => 'DPIIT Recognition -> Online Application -> Incubator Pitch -> Funding',
            'faqs' => [
                ['question' => 'Can newly formed startups apply?', 'answer' => 'Yes, startups incorporated within 2 years are eligible.']
            ]
        ],
        [
            'slug' => 'rkvy-raftaar',
            'category' => 'schemes',
            'title' => 'RKVY RAFTAAR',
            'subtitle' => 'Upto ₹50 Lakh Funding',
            'description' => 'Remunerative Approaches for Agriculture and Allied Sectors Rejuvenation. A scheme to promote agri-entrepreneurship and agribusiness by providing financial support and nurturing the incubation ecosystem.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'High Grant Amount', 'description' => 'Non-dilutive grant up to 50 Lakhs.'],
                ['title' => 'Government Backing', 'description' => 'Supported by Ministry of Agriculture and Farmers Welfare.'],
                ['title' => 'Incubation Support', 'description' => 'Access to specialized agri-business incubators.']
            ],
            'features' => [
                ['title' => 'Agri-business Innovation', 'desc' => 'Specifically targeted at agriculture and allied sector innovations.']
            ],
            'process' => 'Application submission -> Committee Review -> Grant Approval',
            'faqs' => []
        ],
        [
            'slug' => 'textile-grants',
            'category' => 'schemes',
            'title' => 'Textile Grants',
            'subtitle' => 'Upto ₹2 Cr Funding',
            'description' => 'Grants and subsidies designed specifically for the modernization and technological upgradation of the textile and jute industry in India.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Massive Capital Funding', 'description' => 'High-scale subsidies on machinery and modernization.'],
                ['title' => 'Export Promotion', 'description' => 'Incentives for expanding into international textile markets.']
            ],
            'features' => [
                ['title' => 'Textile Modernization', 'desc' => 'Financial assistance for upgrading power looms and manufacturing infrastructure.']
            ],
            'process' => 'Detailed Project Report -> Application -> Inspection -> Disbursement',
            'faqs' => []
        ],
        [
            'slug' => 'cgtmse-scheme',
            'category' => 'schemes',
            'title' => 'CGTMSE Scheme',
            'subtitle' => 'Upto ₹40 Lakh Loan',
            'description' => 'Credit Guarantee Fund Trust for Micro and Small Enterprises provides collateral-free credit to the micro and small enterprise sector.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Collateral-free Business Loan', 'description' => 'Get sanctioned without pledging property.'],
                ['title' => 'Low Interest Rates', 'description' => 'Competitive rates subsidized through government credit guarantee.']
            ],
            'features' => [
                ['title' => 'Credit Guarantee', 'desc' => 'Government stands as the guarantor for your business credit.']
            ],
            'process' => 'Bank Application Preparation -> Loan Sanction -> CGTMSE Approval',
            'faqs' => []
        ],
        [
            'slug' => 'samridh-scheme',
            'category' => 'schemes',
            'title' => 'Samridh Scheme',
            'subtitle' => 'Upto ₹25 Lakh Funding',
            'description' => 'Startup Accelerators of MeitY for Product Innovation, Development and growth to support IT based startups to scale their products.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'IT Sector Focus', 'description' => 'Designed exclusively for software and tech ventures.'],
                ['title' => 'Accelerator Matching', 'description' => 'Hands-on scaling support from premier tech accelerators.']
            ],
            'features' => [
                ['title' => 'Software & IT Ecosystem', 'desc' => 'Dedicated for software product startups looking for acceleration.']
            ],
            'process' => 'MeitY Portal Application -> Selection by Accelerator -> Fund Disbursement',
            'faqs' => []
        ],
        [
            'slug' => 'pmmy-scheme',
            'category' => 'schemes',
            'title' => 'PMMY Scheme (Mudra Loan)',
            'subtitle' => 'Upto ₹50 Lakh Loan',
            'description' => 'Pradhan Mantri Mudra Yojana for non-corporate, non-farm small/micro enterprises to provide them with easy credit across Shishu, Kishore, and Tarun categories.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Three Loan Tiers', 'description' => 'Shishu (up to 50k), Kishore (up to 5L), Tarun (up to 20L+).'],
                ['title' => 'Easy Working Capital', 'description' => 'Supports inventory, equipment, and cash flow.']
            ],
            'features' => [
                ['title' => 'Micro-finance Priority', 'desc' => 'Best suited for small vendors, traders, and service providers.']
            ],
            'process' => 'Business Plan Prep -> Bank Branch Visit -> Loan Sanction',
            'faqs' => []
        ],
        [
            'slug' => 'pmegp-scheme',
            'category' => 'schemes',
            'title' => 'PMEGP Scheme',
            'subtitle' => 'Upto ₹40 Lakh Loan with Subsidy',
            'description' => 'Prime Minister\'s Employment Generation Programme is a credit-linked subsidy scheme offering 15% to 35% government subsidy on project cost.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Substantial Margin Money Subsidy', 'description' => 'Up to 35% subsidy provided by central government.'],
                ['title' => 'Manufacturing & Service Focus', 'description' => 'Covers machinery, working capital, and shed setup.']
            ],
            'features' => [
                ['title' => 'Employment Generator', 'desc' => 'Generates sustainable local employment with high government priority.']
            ],
            'process' => 'Online Application -> KVIC/DIC Approval -> Bank Sanction -> Subsidy Claim',
            'faqs' => []
        ],
        [
            'slug' => 'udyam-registration',
            'category' => 'incorporation',
            'title' => 'MSME Udyam Registration',
            'subtitle' => 'MSME Recognition',
            'description' => 'Register your business as an MSME to access collateral-free loans, subsidies, and government tender priority.',
            'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Collateral Free Loans', 'description' => 'Priority lending from all public sector banks.'],
                ['title' => 'Delayed Payment Protection', 'description' => 'Mandatory interest on dues pending over 45 days.']
            ],
            'features' => [
                ['title' => 'Lifetime Validity', 'desc' => 'Permanent recognition with paperless e-certificate.']
            ],
            'process' => 'Aadhaar Verification -> Udyam Portal Submission -> Certificate Generation',
            'faqs' => []
        ],
        [
            'slug' => 'register-private-limited',
            'category' => 'incorporation',
            'title' => 'Register Private Limited Company',
            'subtitle' => 'StartMyBusiness Module',
            'description' => 'Incorporate a Private Limited Company (Pvt Ltd) - the most popular, scalable, and investor-friendly business structure for ambitious startups in India.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'VC & Angel Investment Ready', 'description' => 'Allows equity share capital and ESOP pools.'],
                ['title' => 'Limited Liability', 'description' => 'Shareholder liability limited strictly to unpaid shares.']
            ],
            'features' => [
                ['title' => 'Scalable Structure', 'desc' => 'Separate legal entity with perpetual succession.']
            ],
            'process' => 'Name Approval via RUN -> Drafting MoA/AoA -> SPICe+ Filing -> Issuance of COI, PAN, and TAN',
            'faqs' => []
        ],
        [
            'slug' => 'start-one-person-company',
            'category' => 'incorporation',
            'title' => 'Start One Person Company (OPC)',
            'subtitle' => 'StartMyBusiness Module',
            'description' => 'Register your One Person Company easily. An OPC gives a single founder full control over the company while limiting their personal liability.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Single Ownership', 'description' => '100% control with no co-founder conflicts.'],
                ['title' => 'Corporate Identity', 'description' => 'Enjoys full corporate legal status.']
            ],
            'features' => [
                ['title' => 'Separate Legal Entity', 'desc' => 'Your personal assets stay safe and protected.']
            ],
            'process' => 'Obtain DIN/DSC -> Name Approval -> Filing of MoA & AoA -> Certificate of Incorporation',
            'faqs' => []
        ],
        [
            'slug' => 'register-llp',
            'category' => 'incorporation',
            'title' => 'Register LLP in 15 Days',
            'subtitle' => 'StartMyBusiness Module',
            'description' => 'Form a Limited Liability Partnership (LLP) quickly and efficiently. LLPs offer the flexibility of a partnership with the limited liability benefits of a corporation.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Low Compliance Burden', 'description' => 'No statutory audit required up to 40 Lakh turnover.'],
                ['title' => 'Flexible Operations', 'description' => 'Partnership deed dictates internal management.']
            ],
            'features' => [
                ['title' => 'Hybrid Structure', 'desc' => 'Combines best traits of company and partnership.']
            ],
            'process' => 'Digital Signature Certificate -> Name Reservation -> LLP Agreement -> Incorporation',
            'faqs' => []
        ],
        [
            'slug' => 'section-8-company',
            'category' => 'incorporation',
            'title' => 'Section 8 Company Registration (NGO)',
            'subtitle' => 'StartMyBusiness Module',
            'description' => 'Register an NGO or non-profit organization legally under Section 8 of the Companies Act to promote social welfare, education, or environmental causes.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'High Trust & Credibility', 'description' => 'Preferred vehicle for government grants and CSR funds.'],
                ['title' => 'Tax Deductions for Donors', 'description' => 'Eligible for 12A and 80G registrations.']
            ],
            'features' => [
                ['title' => 'Non-Profit Integrity', 'desc' => 'Profits reinvested solely in organizational mission.']
            ],
            'process' => 'Apply for License -> Incorporation Filing -> 12A/80G Registration',
            'faqs' => []
        ],
        [
            'slug' => 'gst-registered',
            'category' => 'legal',
            'title' => 'GST Registration & Advisory',
            'subtitle' => 'RegisterMyBusiness Module',
            'description' => 'Quick and hassle-free Goods and Services Tax (GST) registration. Mandatory for businesses exceeding turnover thresholds or engaging in inter-state trade.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Claim Input Tax Credit', 'description' => 'Save taxes on purchases and raw materials.'],
                ['title' => 'Pan-India Selling', 'description' => 'Sell across state borders and on e-commerce platforms.']
            ],
            'features' => [
                ['title' => 'Unified Taxation', 'desc' => 'Fast GSTIN issuance with dedicated tax advisory.']
            ],
            'process' => 'Document Collation -> GST Portal Submission -> Verification -> GSTIN Issued',
            'faqs' => []
        ],
        [
            'slug' => 'iso-certification',
            'category' => 'legal',
            'title' => 'ISO Certification',
            'subtitle' => 'RegisterMyBusiness Module',
            'description' => 'Get ISO certified to prove your quality management standards globally. ISO certification enhances your brand reputation and unlocks global tenders.',
            'image' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Global Brand Recognition', 'description' => 'ISO 9001, 14001, 27001 certifications.'],
                ['title' => 'Tender Eligibility', 'description' => 'Qualify for high-value government and MNC tenders.']
            ],
            'features' => [
                ['title' => 'Quality Standards', 'desc' => 'Rigorous standard operating procedures documentation.']
            ],
            'process' => 'Gap Analysis -> Process Correction -> Final Audit -> ISO Certificate',
            'faqs' => []
        ],
        [
            'slug' => 'web-development',
            'category' => 'it',
            'title' => 'Custom Web Development',
            'subtitle' => 'Scalable & Secure Solutions',
            'description' => 'We build scalable, high-performance websites and web applications tailored to your business needs. From corporate platforms to complex SaaS applications, our team delivers robust digital experiences.',
            'image' => 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Responsive Design', 'description' => 'Flawless experience across mobile, tablet, and desktop.'],
                ['title' => 'SEO Optimized', 'description' => 'Engineered with search engine performance from day one.'],
                ['title' => 'High Performance', 'description' => 'Sub-second load times for maximum conversion.']
            ],
            'features' => [
                ['title' => 'Modern Tech Stack', 'desc' => 'Next.js, React, Node.js, PHP, and scalable cloud architectures.'],
                ['title' => 'Tailored CMS', 'desc' => 'Intuitive management interface built specifically for your team.']
            ],
            'process' => 'Discovery & Planning -> UI/UX Design -> Development -> Testing & Launch',
            'faqs' => []
        ],
        [
            'slug' => 'mobile-app-development',
            'category' => 'it',
            'title' => 'Mobile App Development',
            'subtitle' => 'iOS & Android Solutions',
            'description' => 'Native and cross-platform mobile applications designed to engage your users and grow your business. We handle everything from concept to App Store deployment.',
            'image' => 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Cross-Platform Efficiency', 'description' => 'One unified codebase for both iOS and Android.'],
                ['title' => 'Intuitive UX', 'description' => 'Designed for high retention and seamless onboarding.']
            ],
            'features' => [
                ['title' => 'React Native & Flutter', 'desc' => 'Modern performant frameworks for rapid app delivery.']
            ],
            'process' => 'Wireframing -> Prototyping -> Development -> App Store Submission',
            'faqs' => []
        ],
        [
            'slug' => 'mvp-development',
            'category' => 'it',
            'title' => 'MVP Development',
            'subtitle' => 'Launch in 4-8 Weeks',
            'description' => 'Rapidly build and launch a Minimum Viable Product (MVP) to validate your startup idea. We focus on core functionalities to get your product into the hands of users and investors quickly.',
            'image' => 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Fast Time to Market', 'description' => 'Go live weeks ahead of traditional agency timelines.'],
                ['title' => 'Investor Ready', 'description' => 'Traction with a working product raises money faster.']
            ],
            'features' => [
                ['title' => 'Agile Sprints', 'desc' => 'Weekly deliverables and continuous communication.']
            ],
            'process' => 'Feature Scoping -> Rapid Prototyping -> Core Development -> Beta Launch',
            'faqs' => []
        ],
        [
            'slug' => 'custom-ai-chatbots',
            'category' => 'ai',
            'title' => 'Custom AI Chatbots',
            'subtitle' => '24/7 Customer Support',
            'description' => 'Deploy intelligent customer service agents trained directly on your business data. Our custom LLM-powered chatbots understand context, resolve queries instantly, and escalate complex issues to human staff.',
            'image' => 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => '80% Support Cost Reduction', 'description' => 'Automate routine inquiries around the clock.'],
                ['title' => 'Zero Wait Time', 'description' => 'Instant multi-turn customer answers 24/7/365.']
            ],
            'features' => [
                ['title' => 'RAG Architecture', 'desc' => 'Retrieval-Augmented Generation ensures accurate business facts.'],
                ['title' => 'Multi-Channel Integration', 'desc' => 'WhatsApp, Website widget, and CRM integration.']
            ],
            'process' => 'Data Collection -> Model Fine-tuning -> Testing -> Live Deployment',
            'faqs' => []
        ],
        [
            'slug' => 'ai-workflow-automation',
            'category' => 'ai',
            'title' => 'AI Workflow Automation',
            'subtitle' => 'Scale Operations Effortlessly',
            'description' => 'Automate repetitive back-office tasks, invoice parsing, data entry, and lead qualification using intelligent autonomous workflows.',
            'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Massive Productivity Boost', 'description' => 'Free your team from repetitive manual tasks.'],
                ['title' => 'Zero Human Error', 'description' => 'Reliable data handling across all business apps.']
            ],
            'features' => [
                ['title' => 'Custom AI Agents', 'desc' => 'Trained on your business workflows and existing tools.']
            ],
            'process' => 'Workflow Audit -> AI Solution Design -> Integration -> Monitoring',
            'faqs' => []
        ],
        [
            'slug' => 'pitch-deck-creation',
            'category' => 'funding',
            'title' => 'Pitch Deck & Financial Modeling',
            'subtitle' => 'FundMyBusiness Module',
            'description' => 'Craft investor-ready pitch decks and 5-year financial models tailored for angel syndicates, venture capitalists, and government grant committees.',
            'image' => 'https://images.unsplash.com/photo-1552581234-26160f608093?q=80&w=2000&auto=format&fit=crop',
            'benefits' => [
                ['title' => 'Institutional Grade Decks', 'description' => 'Clear problem-solution narrative and market sizing.'],
                ['title' => 'Defensible Financials', 'description' => 'Granular unit economics and valuation methodologies.']
            ],
            'features' => [
                ['title' => 'Storytelling & Design', 'desc' => 'Compelling narrative backed by stunning visual slides.']
            ],
            'process' => 'Founder Interview -> Narrative Drafting -> Financial Modeling -> Final Design Deck',
            'faqs' => []
        ]
    ];

    $srv_stmt = $db->prepare("INSERT OR REPLACE INTO services (slug, category, title, subtitle, description, image, benefits_json, features_json, process, faqs_json, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)");
    foreach ($services_to_seed as $s) {
        $srv_stmt->execute([
            $s['slug'],
            $s['category'],
            $s['title'],
            $s['subtitle'],
            $s['description'],
            $s['image'],
            json_encode($s['benefits']),
            json_encode($s['features']),
            $s['process'],
            json_encode($s['faqs'])
        ]);
    }
    }

    // 11. Seed Blog Posts
    $blogs_to_seed = [
        [
            'slug' => 'secure-startup-india-seed-fund',
            'title' => 'How to Secure the Startup India Seed Fund in 2026',
            'excerpt' => 'A comprehensive guide for Indian founders to navigate the Startup India Seed Fund Scheme (SISFS) and secure up to ₹50 Lakhs.',
            'content' => "<p>The Startup India Seed Fund Scheme (SISFS) aims to provide financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.</p><p>Working with a specialized startup consultancy like VenturesNodes significantly increases your chances of securing this non-dilutive grant by structuring your incubator presentation and milestones.</p><h3>Key Eligibility Criteria:</h3><ul><li>Must be a DPIIT-recognized startup incorporated not more than 2 years ago.</li><li>Must have a business idea to develop a product or service with market fit.</li><li>Startup should not have received more than ₹10 Lakhs of monetary support under any other central or state government scheme.</li></ul>",
            'cover_image' => 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?q=80&w=1200&auto=format&fit=crop',
            'published_date' => '2026-07-15',
            'category' => 'Government Schemes'
        ],
        [
            'slug' => 'msme-udyam-registration-rajasthan',
            'title' => 'Step-by-Step Guide to MSME Udyam Registration in Rajasthan',
            'excerpt' => 'Everything you need to know about registering your MSME in Rajasthan, finding a consultant near Jaipur, and unlocking state subsidies.',
            'content' => "<p>MSME registration is crucial for businesses in Rajasthan to access various government subsidies, lower interest rates on bank loans, and municipal tax exemptions.</p><p>If you are looking for an MSME registration consultant near Jaipur, VenturesNodes provides end-to-end assistance from Aadhaar verification to Certificate generation.</p>",
            'cover_image' => 'https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop',
            'published_date' => '2026-07-10',
            'category' => 'MSME Registration'
        ],
        [
            'slug' => 'pitch-deck-checklist-indian-startups',
            'title' => 'The Ultimate Pitch Deck Checklist for Indian Startups',
            'excerpt' => 'Learn what Indian angel investors and VCs are looking for in a pitch deck before you start your funding rounds.',
            'content' => "<p>A strong pitch deck is your key to unlocking seed funding. It must clearly outline your problem statement, solution, market size, business model, and competitive advantage.</p><p>At VenturesNodes, we specialize in crafting investor-ready pitch decks and financial models for Indian startups across tech, manufacturing, and agri-tech.</p>",
            'cover_image' => 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop',
            'published_date' => '2026-07-05',
            'category' => 'Fundraising'
        ]
    ];
    $blog_stmt = $db->prepare("INSERT OR REPLACE INTO blog_posts (slug, title, excerpt, content, cover_image, published_date, category, is_published) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
    foreach ($blogs_to_seed as $b) {
        $blog_stmt->execute([
            $b['slug'],
            $b['title'],
            $b['excerpt'],
            $b['content'],
            $b['cover_image'],
            $b['published_date'],
            $b['category']
        ]);
    }

    // 12. Seed FAQs
    $faqs_to_seed = [
        [
            'category' => 'Incorporation',
            'question' => 'What types of business structures can I register with VenturesNodes?',
            'answer' => 'We provide end-to-end registration services for Private Limited Companies (Pvt Ltd), Limited Liability Partnerships (LLP), One Person Companies (OPC), Section 8 Companies (NGOs), Partnership Firms, and Sole Proprietorships. Our expert consultants handle all DSC, DIN, name approvals, and SPICe+ Ministry filings.'
        ],
        [
            'category' => 'Government Schemes',
            'question' => 'How does VenturesNodes help in securing startup government funding like the Seed Fund Scheme?',
            'answer' => 'We assist startups in obtaining DPIIT Recognition, drafting detailed project reports (DPRs), preparing pitch decks, choosing appropriate government schemes (like the Startup India Seed Fund, RKVY RAFTAAR, or Samridh Scheme), and navigating incubator presentation rounds successfully.'
        ],
        [
            'category' => 'Agri-Tech',
            'question' => 'What is the RKVY RAFTAAR scheme, and is my agribusiness eligible?',
            'answer' => 'RKVY RAFTAAR is a flagship government grant offering up to ₹20 Lakhs to ₹50 Lakhs for agribusinesses, agricultural startups, and allied activities. If your startup introduces innovation, smart farming, food tech, or post-harvest value addition, you are highly eligible! We guide you step-by-step from screening to grant sanction.'
        ],
        [
            'category' => 'Timeline',
            'question' => 'How long does it typically take to incorporate a Private Limited Company?',
            'answer' => 'The entire incorporation process typically takes between 10 to 15 business days. This timeframe includes obtaining digital signatures (DSC), securing name approval via the MCA, and receiving the official Certificate of Incorporation (COI) along with PAN and TAN.'
        ],
        [
            'category' => 'Compliance',
            'question' => 'What are ZED and ISO Certifications, and why does my business need them?',
            'answer' => 'ZED (Zero Defect Zero Effect) is an MSME rating certification indicating high manufacturing standards with minimal environmental footprint, unlocking substantial capital subsidies. ISO Certifications (like ISO 9001, 14001) demonstrate global operational quality. Both are crucial for bidding on government tenders and earning customer trust.'
        ],
        [
            'category' => 'Office Address',
            'question' => 'Do I need a commercial physical office address to register a company in India?',
            'answer' => 'Yes, you must declare a registered office address during incorporation. However, it does not have to be commercial; you can legally use a residential address (like your home) with a recent utility bill and NOC, or set up a virtual office space with our assistance.'
        ]
    ];
    $faq_stmt = $db->prepare("INSERT OR REPLACE INTO faqs (category, question, answer, display_order, is_active) VALUES (?, ?, ?, ?, 1)");
    $ord = 1;
    foreach ($faqs_to_seed as $f) {
        $faq_stmt->execute([$f['category'], $f['question'], $f['answer'], $ord++]);
    }

    // 13. Seed Pricing Plans
    $plans_to_seed = [
        [
            'tier_name' => 'Starter Plan',
            'price' => '₹4,999',
            'period' => 'One-time',
            'description' => 'Ideal for early-stage founders beginning their compliance and registration journey.',
            'is_popular' => 0,
            'features' => [
                ['text' => 'Startup India DPIIT Recognition', 'included' => true],
                ['text' => 'MSME Udyam Registration', 'included' => true],
                ['text' => 'Government Scheme Eligibility Report', 'included' => true],
                ['text' => 'Dedicated Consultant Support', 'included' => true],
                ['text' => 'Pitch Deck & Financial Modeling', 'included' => false],
                ['text' => 'Incubator Presentation Coaching', 'included' => false]
            ]
        ],
        [
            'tier_name' => 'Growth Accelerator',
            'price' => '₹14,999',
            'period' => 'One-time',
            'description' => 'Comprehensive grant preparation and seed funding application support.',
            'is_popular' => 1,
            'features' => [
                ['text' => 'All Starter Plan Features', 'included' => true],
                ['text' => 'Startup India Seed Fund (SISFS) Application', 'included' => true],
                ['text' => 'Professional 12-Slide Pitch Deck Prep', 'included' => true],
                ['text' => '3-Year Financial Model & Valuation Sheet', 'included' => true],
                ['text' => 'Incubator Matching & Pitch Rehearsals', 'included' => true],
                ['text' => 'Post-Sanction Compliance Guidance', 'included' => true]
            ]
        ],
        [
            'tier_name' => 'Enterprise / Scale',
            'price' => '₹29,999',
            'period' => 'One-time',
            'description' => 'Full-spectrum institutional funding advisory, RKVY grants, and corporate setup.',
            'is_popular' => 0,
            'features' => [
                ['text' => 'Complete Pvt Ltd Company Incorporation', 'included' => true],
                ['text' => 'High-Value Grant Applications (RKVY / Textile / Samridh)', 'included' => true],
                ['text' => 'Comprehensive Detailed Project Report (DPR)', 'included' => true],
                ['text' => 'Direct VC & Angel Network Outreach', 'included' => true],
                ['text' => '1-on-1 Virtual CFO Advisory', 'included' => true],
                ['text' => 'Priority 24/7 WhatsApp Hotline', 'included' => true]
            ]
        ]
    ];
    $plan_stmt = $db->prepare("INSERT OR REPLACE INTO pricing_plans (tier_name, price, period, description, is_popular, features_json, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)");
    $p_ord = 1;
    foreach ($plans_to_seed as $p) {
        $plan_stmt->execute([
            $p['tier_name'],
            $p['price'],
            $p['period'],
            $p['description'],
            $p['is_popular'],
            json_encode($p['features']),
            $p_ord++
        ]);
    }

    // 14. Seed Team Members
    $team_to_seed = [
        [
            'slug' => 'kaushal',
            'name' => 'Kaushal',
            'role' => 'CEO & Managing Director',
            'bio' => 'Extensive experience in the Indian startup ecosystem, guiding 500+ startups from ideation to successful seed grant disbursements.',
            'image' => 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400',
            'linkedin_url' => 'https://linkedin.com',
            'email' => 'kaushal@venturesnodes.com'
        ],
        [
            'slug' => 'ravi',
            'name' => 'Ravi',
            'role' => 'Head of Business Development & Growth',
            'bio' => 'Specializes in MSME expansion, channel partnerships, and strategic fundraising for manufacturing and tech businesses.',
            'image' => 'https://images.unsplash.com/photo-1624561172888-ac93c696e10c?auto=format&fit=crop&q=80&w=400',
            'linkedin_url' => 'https://linkedin.com',
            'email' => 'ravi@venturesnodes.com'
        ],
        [
            'slug' => 'vinod',
            'name' => 'Vinod',
            'role' => 'CTO & Technology Lead',
            'bio' => 'Leads IT development, AI automation workflows, and digital infrastructure for portfolio startups.',
            'image' => 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
            'linkedin_url' => 'https://linkedin.com',
            'email' => 'vinod@venturesnodes.com'
        ],
        [
            'slug' => 'priya',
            'name' => 'Priya',
            'role' => 'Head of Government Schemes & Compliance',
            'bio' => 'Expert on central and state subsidy schemes, DPIIT recognitions, and Ministry grant documentations.',
            'image' => 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
            'linkedin_url' => 'https://linkedin.com',
            'email' => 'priya@venturesnodes.com'
        ]
    ];
    $team_stmt = $db->prepare("INSERT OR REPLACE INTO team_members (slug, name, role, bio, image, linkedin_url, email, display_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)");
    $t_ord = 1;
    foreach ($team_to_seed as $t) {
        $team_stmt->execute([
            $t['slug'],
            $t['name'],
            $t['role'],
            $t['bio'],
            $t['image'],
            $t['linkedin_url'],
            $t['email'],
            $t_ord++
        ]);
    }

    // 15. Seed Pages SEO
    $seed_pages = [
        ['/', 'VenturesNodes | Expert Startup Consultation & Government Grants', 'Premier Indian startup consultancy specializing in government grants, MSME registration, Startup India, and seed funding.'],
        ['/about', 'About Us | VenturesNodes', 'Learn about VenturesNodes. We are a dedicated team of expert consultants helping Indian startups and MSMEs achieve rapid growth.'],
        ['/contact', 'Contact Us | VenturesNodes', 'Get in touch with VenturesNodes. Office in Mansarovar, Jaipur. Call or WhatsApp our startup consultants today.'],
        ['/services', 'Our Services | VenturesNodes', 'Explore all services: Government Grants, DPIIT Registration, Company Incorporation, Custom IT Development, and AI Automation.'],
        ['/faq', 'Frequently Asked Questions | VenturesNodes', 'Answers to common questions about company incorporation, government grants, RKVY RAFTAAR, and MSME registrations.'],
        ['/pricing', 'Pricing & Consulting Packages | VenturesNodes', 'Affordable and transparent pricing packages for startup incorporation, seed fund applications, and pitch decks.'],
        ['/blog', 'Startup & MSME Blog | VenturesNodes', 'Insights and step-by-step guides on government grants, Startup India Seed Fund, and MSME registration in Rajasthan.'],
        ['/eligibility', 'Startup Grant Eligibility Checker | VenturesNodes', 'Free online tool to instantly evaluate your startups eligibility for government funding schemes.'],
        ['/assessment', 'Startup Funding Readiness Assessment | VenturesNodes', 'Complete a quick readiness assessment to get personalized recommendations from our senior consultants.'],
        ['/location/jaipur', 'Startup & MSME Consultant in Jaipur | VenturesNodes', 'Local startup consulting in Mansarovar, Jaipur. Expert guidance on Rajasthan state grants, DPIIT, and MSME registration.']
    ];
    $seo_stmt = $db->prepare("INSERT OR IGNORE INTO pages (url_slug, meta_title, meta_description, canonical_url, og_title, og_description, robots_meta) VALUES (?, ?, ?, ?, ?, ?, 'index, follow')");
    $base_url = 'https://venturesnodes.com';
    foreach ($seed_pages as $sp) {
        $can = $base_url . ($sp[0] === '/' ? '' : $sp[0]);
        $seo_stmt->execute([$sp[0], $sp[1], $sp[2], $can, $sp[1], $sp[2]]);
    }

    // Auto export to JSON
    sync_all_to_json($db);
}

function sync_all_to_json($db) {
    $target_dirs = [];
    $candidate1 = dirname(__DIR__) . '/content';
    $candidate2 = __DIR__ . '/content';
    if (is_dir($candidate1)) $target_dirs[] = $candidate1;
    if (is_dir($candidate2) && !in_array($candidate2, $target_dirs)) $target_dirs[] = $candidate2;
    if (empty($target_dirs)) {
        @mkdir($candidate1, 0755, true);
        $target_dirs[] = $candidate1;
    }

    $settings = get_all_site_settings($db);
    $pages = $db->query("SELECT page_slug, content_json FROM pages_content")->fetchAll(PDO::FETCH_KEY_PAIR);
    
    $services = $db->query("SELECT * FROM services WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
    foreach ($services as &$s) {
        $s['benefits'] = json_decode($s['benefits_json'] ?? '[]', true);
        $s['features'] = json_decode($s['features_json'] ?? '[]', true);
        $s['faqs'] = json_decode($s['faqs_json'] ?? '[]', true);
        $s['testimonials'] = json_decode($s['testimonials_json'] ?? '[]', true);
        $s['documents'] = json_decode($s['documents_json'] ?? '[]', true);
        $s['process_steps'] = json_decode($s['process_json'] ?? '[]', true);
        $s['custom_blocks'] = json_decode($s['custom_blocks_json'] ?? '[]', true);
    }
    unset($s);

    $categories = $db->query("SELECT * FROM service_categories WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
    $blogs = $db->query("SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY published_date DESC, id DESC")->fetchAll();
    $team = $db->query("SELECT * FROM team_members WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
    $faqs = $db->query("SELECT * FROM faqs WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
    
    $pricing = $db->query("SELECT * FROM pricing_plans WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
    foreach ($pricing as &$p) {
        $p['features'] = json_decode($p['features_json'] ?? '[]', true);
    }
    unset($p);

    foreach ($target_dirs as $content_dir) {
        $pages_dir = $content_dir . '/pages';
        if (!is_dir($pages_dir)) {
            @mkdir($pages_dir, 0755, true);
        }

        // 1. Settings
        @file_put_contents($content_dir . '/site_settings.json', json_encode($settings, JSON_PRETTY_PRINT));

        // 2. Pages Content
        foreach ($pages as $slug => $json) {
            @file_put_contents($pages_dir . '/' . $slug . '.json', $json);
        }

        // 3. Services
        @file_put_contents($content_dir . '/services.json', json_encode($services, JSON_PRETTY_PRINT));

        // 3b. Service Categories
        @file_put_contents($content_dir . '/service_categories.json', json_encode($categories, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

        // 4. Blog Posts
        @file_put_contents($content_dir . '/blog.json', json_encode($blogs, JSON_PRETTY_PRINT));

        // 5. Team Members
        @file_put_contents($content_dir . '/team.json', json_encode($team, JSON_PRETTY_PRINT));

        // 6. FAQs
        @file_put_contents($content_dir . '/faqs.json', json_encode($faqs, JSON_PRETTY_PRINT));

        // 7. Pricing
        @file_put_contents($content_dir . '/pricing.json', json_encode($pricing, JSON_PRETTY_PRINT));
    }

    return true;
}

function get_all_service_categories($db = null) {
    if (!$db) $db = get_db_connection();
    return $db->query("SELECT * FROM service_categories WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
}

function get_service_category_by_slug($db, $slug) {
    if (!$db) $db = get_db_connection();
    $stmt = $db->prepare("SELECT * FROM service_categories WHERE slug = ?");
    $stmt->execute([$slug]);
    return $stmt->fetch();
}

/**
 * Universal Modular Page Elements HTML Renderer
 * Generates responsive, luxury HTML matching the design system
 */
function render_custom_blocks_html($blocks) {
    if (empty($blocks) || !is_array($blocks)) return '';
    $out = '';

    foreach ($blocks as $idx => $b) {
        $type = $b['type'] ?? '';

        // 1. HEADING
        if ($type === 'heading') {
            $align = $b['alignment'] ?? 'left';
            $align_cls = $align === 'center' ? 'text-center mx-auto' : ($align === 'right' ? 'text-right ml-auto' : 'text-left');
            $tag = in_array($b['level'] ?? 'h2', ['h1', 'h2', 'h3', 'h4']) ? ($b['level'] ?? 'h2') : 'h2';
            $heading_text = htmlspecialchars($b['heading'] ?? '');
            $subtitle = htmlspecialchars($b['subtitle'] ?? '');
            $badge = htmlspecialchars($b['badge'] ?? '');

            $tag_cls = $tag === 'h1' ? 'text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.12]' :
                      ($tag === 'h2' ? 'text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight' :
                      ($tag === 'h3' ? 'text-xl sm:text-2xl md:text-3xl leading-snug' : 'text-lg sm:text-xl font-bold'));

            $out .= "<section class=\"w-full\"><div class=\"container-custom max-w-7xl\"><div class=\"max-w-3xl {$align_cls}\">";
            if (!empty($badge)) {
                $out .= "<div class=\"mb-3.5\"><span class=\"inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20\">✨ {$badge}</span></div>";
            }
            $out .= "<{$tag} class=\"font-extrabold font-heading text-secondary tracking-tight {$tag_cls}\">{$heading_text}</{$tag}>";
            if (!empty($subtitle)) {
                $out .= "<p class=\"mt-3.5 text-base sm:text-lg text-slate-600 font-body leading-relaxed\">{$subtitle}</p>";
            }
            $out .= "</div></div></section>\n";
        }

        // 2. PARAGRAPH
        elseif ($type === 'paragraph') {
            $text = nl2br(htmlspecialchars($b['text'] ?? ''));
            $is_lead = !empty($b['lead']);
            $text_cls = $is_lead ? 'text-lg sm:text-xl md:text-2xl font-medium text-slate-800' : 'text-base sm:text-lg';
            $out .= "<section class=\"w-full\"><div class=\"container-custom max-w-7xl\"><div class=\"max-w-4xl mx-auto font-body text-slate-700 leading-relaxed whitespace-pre-line {$text_cls}\">{$text}</div></div></section>\n";
        }

        // 3. IMAGE
        elseif ($type === 'image' && !empty($b['imageUrl'])) {
            $img_url = htmlspecialchars($b['imageUrl']);
            $alt = htmlspecialchars($b['imageAlt'] ?? 'VenturesNodes Feature');
            $caption = htmlspecialchars($b['caption'] ?? '');
            $aspect = ($b['aspectRatio'] ?? '') === '21/9' ? 'aspect-[21/9]' : (($b['aspectRatio'] ?? '') === '4/3' ? 'aspect-[4/3]' : 'aspect-[16/9]');

            $out .= "<section class=\"w-full\"><div class=\"container-custom max-w-7xl\"><figure class=\"relative w-full overflow-hidden rounded-3xl border border-slate-200 shadow-md bg-slate-100 group\"><div class=\"w-full {$aspect} relative overflow-hidden\"><img src=\"{$img_url}\" alt=\"{$alt}\" class=\"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500\" loading=\"lazy\"></div>";
            if (!empty($caption)) {
                $out .= "<figcaption class=\"p-3.5 text-center text-xs sm:text-sm text-slate-500 font-medium bg-white border-t border-slate-100\">{$caption}</figcaption>";
            }
            $out .= "</figure></div></section>\n";
        }

        // 4. IMAGE + TEXT SPLIT
        elseif ($type === 'image_text') {
            $is_right = ($b['imagePosition'] ?? 'right') === 'right';
            $img_col_cls = $is_right ? 'lg:order-2' : 'lg:order-1';
            $txt_col_cls = $is_right ? 'lg:order-1' : 'lg:order-2';
            $img_url = htmlspecialchars(!empty($b['imageUrl']) ? $b['imageUrl'] : 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1200&q=80');
            $heading = htmlspecialchars($b['heading'] ?? '');
            $text = nl2br(htmlspecialchars($b['text'] ?? ''));
            $badge = htmlspecialchars($b['badge'] ?? '');
            $btn_text = htmlspecialchars($b['btnText'] ?? '');
            $btn_link = htmlspecialchars($b['btnLink'] ?? '/contact');

            $out .= "<section class=\"w-full py-6\"><div class=\"container-custom max-w-7xl\"><div class=\"grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center\">";
            $out .= "<div class=\"lg:col-span-6 {$img_col_cls}\"><div class=\"relative aspect-[4/3] w-full rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl bg-slate-900 group\"><img src=\"{$img_url}\" alt=\"{$heading}\" class=\"w-full h-full object-cover group-hover:scale-105 transition-transform duration-500\" loading=\"lazy\"></div></div>";
            $out .= "<div class=\"lg:col-span-6 {$txt_col_cls}\">";
            if (!empty($badge)) {
                $out .= "<span class=\"inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-4\">✨ {$badge}</span>";
            }
            $out .= "<h3 class=\"text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-secondary tracking-tight leading-tight mb-5\">{$heading}</h3>";
            $out .= "<p class=\"text-base sm:text-lg text-slate-600 font-body leading-relaxed mb-8 whitespace-pre-line\">{$text}</p>";
            if (!empty($btn_text)) {
                if ($btn_link === 'apply-modal') {
                    $out .= "<button type=\"button\" data-open-apply-modal=\"true\" class=\"btn-primary inline-flex items-center gap-2 text-sm font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-primary/25\">📞 {$btn_text}</button>";
                } else {
                    $out .= "<a href=\"{$btn_link}\" class=\"btn-primary inline-flex items-center gap-2 text-sm font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-primary/25\">{$btn_text} &rarr;</a>";
                }
            }
            $out .= "</div></div></div></section>\n";
        }

        // 5. CALL TO ACTION (CTA)
        elseif ($type === 'cta') {
            $badge = htmlspecialchars($b['badge'] ?? '');
            $title = htmlspecialchars(!empty($b['title']) ? $b['title'] : 'Ready to Take Your Venture to the Next Level?');
            $desc = htmlspecialchars(!empty($b['description']) ? $b['description'] : 'Connect with our senior advisory team to unlock grants, seed funding, and corporate transformation.');
            $p_text = htmlspecialchars($b['primaryBtnText'] ?? 'Book Free Strategy Call');
            $p_link = htmlspecialchars($b['primaryBtnLink'] ?? '/contact');
            $s_text = htmlspecialchars($b['secondaryBtnText'] ?? '');
            $s_link = htmlspecialchars($b['secondaryBtnLink'] ?? '/eligibility');

            $out .= "<section class=\"w-full py-4\"><div class=\"container-custom max-w-7xl\"><div class=\"relative rounded-3xl overflow-hidden p-8 sm:p-12 md:p-16 bg-gradient-to-br from-secondary via-[#0C1B2E] to-[#0A1626] text-white border border-white/10 shadow-2xl\"><div class=\"relative z-10 max-w-3xl mx-auto text-center\">";
            if (!empty($badge)) {
                $out .= "<span class=\"inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-sky-300 border border-white/15 mb-6\">✨ {$badge}</span>";
            }
            $out .= "<h3 class=\"text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-white tracking-tight leading-tight mb-5\">{$title}</h3>";
            $out .= "<p class=\"text-base sm:text-lg text-slate-300 font-body leading-relaxed mb-8 max-w-2xl mx-auto\">{$desc}</p><div class=\"flex flex-wrap items-center justify-center gap-4\">";
            if (!empty($p_text)) {
                if ($p_link === 'apply-modal') {
                    $out .= "<button type=\"button\" data-open-apply-modal=\"true\" class=\"btn-primary inline-flex items-center gap-2 text-sm font-bold px-8 py-4 rounded-xl shadow-xl shadow-primary/30\">📞 {$p_text}</button>";
                } else {
                    $out .= "<a href=\"{$p_link}\" class=\"btn-primary inline-flex items-center gap-2 text-sm font-bold px-8 py-4 rounded-xl shadow-xl shadow-primary/30\">{$p_text} &rarr;</a>";
                }
            }
            if (!empty($s_text)) {
                $out .= "<a href=\"{$s_link}\" class=\"inline-flex items-center gap-2 px-7 py-4 rounded-xl text-sm font-bold text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all\">{$s_text}</a>";
            }
            $out .= "</div></div></div></div></section>\n";
        }

        // 6. CARDS GRID
        elseif ($type === 'cards_grid' && !empty($b['cards']) && is_array($b['cards'])) {
            $cols = (int)($b['gridColumns'] ?? 3);
            $col_cls = $cols === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : ($cols === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3');
            $badge = htmlspecialchars($b['badge'] ?? '');
            $heading = htmlspecialchars($b['heading'] ?? '');
            $subtitle = htmlspecialchars($b['subtitle'] ?? '');

            $out .= "<section class=\"w-full py-4\"><div class=\"container-custom max-w-7xl\">";
            if (!empty($heading) || !empty($subtitle)) {
                $out .= "<div class=\"text-center max-w-3xl mx-auto mb-12\">";
                if (!empty($badge)) {
                    $out .= "<span class=\"inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-3\">✨ {$badge}</span>";
                }
                if (!empty($heading)) {
                    $out .= "<h3 class=\"text-2xl sm:text-3xl md:text-4xl font-extrabold font-heading text-secondary tracking-tight mb-4\">{$heading}</h3>";
                }
                if (!empty($subtitle)) {
                    $out .= "<p class=\"text-base sm:text-lg text-slate-600 font-body\">{$subtitle}</p>";
                }
                $out .= "</div>";
            }
            $out .= "<div class=\"grid {$col_cls} gap-6 md:gap-8\">";
            foreach ($b['cards'] as $c) {
                $c_title = htmlspecialchars($c['title'] ?? '');
                $c_desc = htmlspecialchars($c['description'] ?? '');
                $c_badge = htmlspecialchars($c['badge'] ?? '');
                $c_link = htmlspecialchars($c['link'] ?? '');

                $out .= "<div class=\"bg-white p-7 rounded-3xl border border-slate-200/80 shadow-[0_2px_12px_rgba(7,13,30,0.04)] hover:shadow-[0_16px_36px_rgba(2,132,199,0.12)] hover:border-sky-300 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between\">";
                $out .= "<div><div class=\"flex items-center justify-between gap-3 mb-5\"><div class=\"w-12 h-12 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-primary font-bold\">💼</div>";
                if (!empty($c_badge)) {
                    $out .= "<span class=\"inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700\">{$c_badge}</span>";
                }
                $out .= "</div><h4 class=\"text-xl font-bold font-heading text-secondary mb-3 tracking-tight\">{$c_title}</h4><p class=\"text-sm text-slate-600 font-body leading-relaxed mb-6\">{$c_desc}</p></div>";
                if (!empty($c_link)) {
                    $out .= "<a href=\"{$c_link}\" class=\"inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-sky-600 transition-colors\">Explore Details &rarr;</a>";
                }
                $out .= "</div>";
            }
            $out .= "</div></div></section>\n";
        }

        // 7. NOTICE / ALERT
        elseif ($type === 'notice') {
            $ntype = $b['noticeType'] ?? 'info';
            $styles = [
                'info' => ['bg' => 'bg-sky-50 border-sky-200 text-sky-950', 'icon' => 'ℹ️'],
                'success' => ['bg' => 'bg-emerald-50 border-emerald-200 text-emerald-950', 'icon' => '✅'],
                'warning' => ['bg' => 'bg-amber-50 border-amber-200 text-amber-950', 'icon' => '⚠️'],
                'tip' => ['bg' => 'bg-purple-50 border-purple-200 text-purple-950', 'icon' => '💡']
            ];
            $st = $styles[$ntype] ?? $styles['info'];
            $ntitle = htmlspecialchars($b['noticeTitle'] ?? '');
            $nmsg = nl2br(htmlspecialchars($b['noticeMessage'] ?? ''));

            $out .= "<section class=\"w-full\"><div class=\"container-custom max-w-7xl\"><div class=\"p-6 sm:p-8 rounded-3xl border {$st['bg']} flex items-start gap-4 shadow-sm\">";
            $out .= "<span class=\"text-xl shrink-0 mt-0.5\">{$st['icon']}</span><div>";
            if (!empty($ntitle)) {
                $out .= "<h4 class=\"text-base sm:text-lg font-bold font-heading mb-1.5\">{$ntitle}</h4>";
            }
            $out .= "<p class=\"text-sm sm:text-base leading-relaxed font-body\">{$nmsg}</p></div></div></div></section>\n";
        }

        // 8. VIDEO
        elseif ($type === 'video' && !empty($b['videoUrl'])) {
            $v_url = $b['videoUrl'];
            if (strpos($v_url, 'youtube.com/shorts/') !== false) {
                $v_url = str_replace('youtube.com/shorts/', 'youtube.com/embed/', $v_url);
            } elseif (strpos($v_url, 'watch?v=') !== false) {
                $v_url = str_replace('watch?v=', 'embed/', $v_url);
            } elseif (strpos($v_url, 'youtu.be/') !== false) {
                $v_url = str_replace('youtu.be/', 'www.youtube.com/embed/', $v_url);
            }
            $v_url = htmlspecialchars($v_url);
            $v_heading = htmlspecialchars($b['heading'] ?? '');

            $out .= "<section class=\"w-full py-4\"><div class=\"container-custom max-w-5xl\">";
            if (!empty($v_heading)) {
                $out .= "<h3 class=\"text-xl sm:text-2xl font-bold font-heading text-secondary text-center mb-6\">{$v_heading}</h3>";
            }
            $out .= "<div class=\"relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-slate-900\"><iframe src=\"{$v_url}\" class=\"w-full h-full border-0\" allow=\"accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture\" allowfullscreen></iframe></div></div></section>\n";
        }

        // 9. RAW HTML
        elseif ($type === 'raw_html' && !empty($b['htmlContent'])) {
            $out .= "<section class=\"w-full py-4\"><div class=\"container-custom max-w-7xl\">{$b['htmlContent']}</div></section>\n";
        }
    }

    return $out;
}

// --------------------------------------------------------------------------
// Live Dynamic Sitemap & Robots Engine
// --------------------------------------------------------------------------

function generate_live_sitemap_xml($db) {
    $site_url = rtrim(get_site_setting($db, 'site_canonical_url', 'https://venturesnodes.com'), '/');
    $urls = [];

    // 1. Core Pages
    $core_pages = [
        ['loc' => '/', 'priority' => '1.0', 'changefreq' => 'weekly'],
        ['loc' => '/about', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/services', 'priority' => '0.9', 'changefreq' => 'weekly'],
        ['loc' => '/blog', 'priority' => '0.8', 'changefreq' => 'daily'],
        ['loc' => '/pricing', 'priority' => '0.8', 'changefreq' => 'weekly'],
        ['loc' => '/team', 'priority' => '0.7', 'changefreq' => 'monthly'],
        ['loc' => '/faq', 'priority' => '0.7', 'changefreq' => 'monthly'],
        ['loc' => '/contact', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/assessment', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/eligibility', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/location/jaipur', 'priority' => '0.8', 'changefreq' => 'monthly'],
        ['loc' => '/legal/privacy-policy', 'priority' => '0.5', 'changefreq' => 'yearly'],
        ['loc' => '/legal/terms-conditions', 'priority' => '0.5', 'changefreq' => 'yearly'],
        ['loc' => '/legal/refund-policy', 'priority' => '0.5', 'changefreq' => 'yearly'],
    ];

    foreach ($core_pages as $cp) {
        $urls[$cp['loc']] = [
            'loc' => $site_url . $cp['loc'],
            'lastmod' => date('Y-m-d'),
            'changefreq' => $cp['changefreq'],
            'priority' => $cp['priority']
        ];
    }

    // 2. All Active Services from DB (55+ services)
    $services = $db->query("SELECT slug, updated_at FROM services WHERE is_active = 1")->fetchAll();
    foreach ($services as $s) {
        $loc = '/services/' . $s['slug'];
        $urls[$loc] = [
            'loc' => $site_url . $loc,
            'lastmod' => !empty($s['updated_at']) ? date('Y-m-d', strtotime($s['updated_at'])) : date('Y-m-d'),
            'changefreq' => 'weekly',
            'priority' => '0.85'
        ];
    }

    // 3. Blog Articles from DB
    $blogs = $db->query("SELECT slug, updated_at, published_date FROM blog_posts WHERE is_published = 1")->fetchAll();
    foreach ($blogs as $b) {
        $loc = '/blog/' . $b['slug'];
        $date = !empty($b['updated_at']) ? $b['updated_at'] : (!empty($b['published_date']) ? $b['published_date'] : date('Y-m-d'));
        $urls[$loc] = [
            'loc' => $site_url . $loc,
            'lastmod' => date('Y-m-d', strtotime($date)),
            'changefreq' => 'weekly',
            'priority' => '0.7'
        ];
    }

    // 4. Overwrite custom priority/changefreq from pages table
    $seo_entries = $db->query("SELECT url_slug, priority, changefreq, robots_meta, is_redirect FROM pages")->fetchAll();
    foreach ($seo_entries as $se) {
        if ($se['is_redirect'] == 1 || strpos($se['robots_meta'] ?? '', 'noindex') !== false) {
            unset($urls[$se['url_slug']]);
            continue;
        }

        $loc = $se['url_slug'];
        if (isset($urls[$loc])) {
            if (!empty($se['priority'])) $urls[$loc]['priority'] = $se['priority'];
            if (!empty($se['changefreq'])) $urls[$loc]['changefreq'] = $se['changefreq'];
        } else {
            $urls[$loc] = [
                'loc' => $site_url . ($loc === '/' ? '' : $loc),
                'lastmod' => date('Y-m-d'),
                'changefreq' => !empty($se['changefreq']) ? $se['changefreq'] : 'weekly',
                'priority' => !empty($se['priority']) ? $se['priority'] : '0.8'
            ];
        }
    }

    $xml = '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
    $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
    foreach ($urls as $item) {
        $xml .= "  <url>\n";
        $xml .= "    <loc>" . htmlspecialchars($item['loc']) . "</loc>\n";
        $xml .= "    <lastmod>" . $item['lastmod'] . "</lastmod>\n";
        $xml .= "    <changefreq>" . $item['changefreq'] . "</changefreq>\n";
        $xml .= "    <priority>" . $item['priority'] . "</priority>\n";
        $xml .= "  </url>\n";
    }
    $xml .= '</urlset>';
    return $xml;
}

function get_live_robots_txt($db) {
    $robots_file = __DIR__ . '/robots.txt';
    if (file_exists($robots_file)) {
        return file_get_contents($robots_file);
    }
    $site_url = rtrim(get_site_setting($db, 'site_canonical_url', 'https://venturesnodes.com'), '/');
    return "User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/\nDisallow: /uploads/\n\nSitemap: " . $site_url . "/sitemap.xml\n";
}

// --------------------------------------------------------------------------
// User Management & RBAC Permissions (WordPress-Style Role & Capability Engine)
// --------------------------------------------------------------------------

function get_available_permissions() {
    return [
        'seo' => [
            'label' => 'SEO & Meta Management',
            'category' => 'SEO & Technical',
            'icon' => 'globe',
            'desc' => 'Manage page meta titles, descriptions, focus keywords, Open Graph, Twitter cards, Schema JSON-LD, sitemap.xml, robots.txt, and 301 redirects.'
        ],
        'pages' => [
            'label' => 'Core Pages Content',
            'category' => 'Website Content',
            'icon' => 'file-text',
            'desc' => 'Visual editor for Home, About, Contact, Assessment, Eligibility, and Jaipur location pages.'
        ],
        'services' => [
            'label' => 'Services Catalog',
            'category' => 'Website Content',
            'icon' => 'briefcase',
            'desc' => 'Add, edit, reorder, and delete all 55+ services, benefits, feature cards, FAQs, and CTAs.'
        ],
        'blogs' => [
            'label' => 'Blog & Articles',
            'category' => 'Website Content',
            'icon' => 'edit-3',
            'desc' => 'Create, edit, publish, schedule, and delete articles, categories, and author profiles.'
        ],
        'faqs' => [
            'label' => 'FAQs Management',
            'category' => 'Website Content',
            'icon' => 'help-circle',
            'desc' => 'Add, edit, reorder, and categorize Frequently Asked Questions.'
        ],
        'pricing' => [
            'label' => 'Pricing & Plans',
            'category' => 'Website Content',
            'icon' => 'tag',
            'desc' => 'Edit pricing tiers, price tags, billing periods, and interactive deliverable checklists.'
        ],
        'team' => [
            'label' => 'Team Directory',
            'category' => 'Website Content',
            'icon' => 'users',
            'desc' => 'Manage advisory board and leadership profiles, bios, photos, and social links.'
        ],
        'legal' => [
            'label' => 'Legal & Policies',
            'category' => 'Website Content',
            'icon' => 'shield',
            'desc' => 'Edit Privacy Policy, Terms & Conditions, and Refund Policy.'
        ],
        'leads' => [
            'label' => 'Inquiries & CRM Leads',
            'category' => 'CRM & Assets',
            'icon' => 'mail',
            'desc' => 'View, filter, update inquiry status (New, Contacted, Qualified, Closed), and export leads to CSV.'
        ],
        'media' => [
            'label' => 'Media Library',
            'category' => 'CRM & Assets',
            'icon' => 'image',
            'desc' => 'Upload image assets and PDFs, copy direct embed URLs, and manage site media.'
        ],
        'settings' => [
            'label' => 'Global Site Settings',
            'category' => 'Administration',
            'icon' => 'settings',
            'desc' => 'Update brand name, phone, WhatsApp (+ default message), email, address, tracking scripts, and modal popups.'
        ],
        'users' => [
            'label' => 'User & Role Management',
            'category' => 'Administration',
            'icon' => 'user-check',
            'desc' => 'Create administrators and editors, assign roles and granular editing permissions (Super Admin only).'
        ]
    ];
}

function get_role_presets() {
    return [
        'super_admin' => [
            'name' => 'Super Administrator',
            'badge' => 'bg-purple-100 text-purple-800 border-purple-200',
            'permissions' => ['all'],
            'description' => 'Unrestricted root access to all content, SEO, system settings, database synchronization, and user management.'
        ],
        'seo_manager' => [
            'name' => 'SEO Specialist / Manager',
            'badge' => 'bg-blue-100 text-blue-800 border-blue-200',
            'permissions' => ['seo', 'media'],
            'description' => 'Full control over SEO metadata, SERP previews, Schema markup, sitemap.xml, robots.txt, and 301 redirects.'
        ],
        'content_editor' => [
            'name' => 'Content Editor',
            'badge' => 'bg-emerald-100 text-emerald-800 border-emerald-200',
            'permissions' => ['pages', 'services', 'blogs', 'faqs', 'pricing', 'team', 'legal', 'media'],
            'description' => 'Can edit all website text, 55+ services, blog articles, pricing plans, FAQs, and team directory.'
        ],
        'author' => [
            'name' => 'Blog Author / Writer',
            'badge' => 'bg-amber-100 text-amber-800 border-amber-200',
            'permissions' => ['blogs', 'media'],
            'description' => 'Can write, draft, edit, and publish blog articles and upload article media.'
        ],
        'leads_manager' => [
            'name' => 'Leads / CRM Agent',
            'badge' => 'bg-cyan-100 text-cyan-800 border-cyan-200',
            'permissions' => ['leads'],
            'description' => 'Can view, filter, update inquiry status, and export customer leads to CSV.'
        ],
        'custom' => [
            'name' => 'Custom Role',
            'badge' => 'bg-gray-100 text-gray-800 border-gray-200',
            'permissions' => [],
            'description' => 'Custom granular permissions specified by checkboxes.'
        ]
    ];
}

function get_all_users($db) {
    $stmt = $db->query("SELECT id, username, email, full_name, role, permissions, status, created_at, last_login FROM admin_users ORDER BY id ASC");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($users as &$u) {
        $u['permissions_list'] = json_decode($u['permissions'] ?? '[]', true) ?: [];
    }
    return $users;
}

function get_user_by_id($db, $id) {
    $stmt = $db->prepare("SELECT * FROM admin_users WHERE id = ?");
    $stmt->execute([$id]);
    $u = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($u) {
        $u['permissions_list'] = json_decode($u['permissions'] ?? '[]', true) ?: [];
    }
    return $u;
}

function get_user_by_username($db, $username) {
    $stmt = $db->prepare("SELECT * FROM admin_users WHERE username = ?");
    $stmt->execute([$username]);
    $u = $stmt->fetch(PDO::FETCH_ASSOC);
    if ($u) {
        $u['permissions_list'] = json_decode($u['permissions'] ?? '[]', true) ?: [];
    }
    return $u;
}

function create_user($db, $username, $password, $email, $full_name, $role, $permissions, $status = 'active') {
    $hash = password_hash($password, PASSWORD_DEFAULT);
    $perm_json = json_encode(array_values(array_unique($permissions)));
    $stmt = $db->prepare("INSERT INTO admin_users (username, password_hash, email, full_name, role, permissions, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
    return $stmt->execute([$username, $hash, $email, $full_name, $role, $perm_json, $status]);
}

function update_user($db, $id, $email, $full_name, $role, $permissions, $status, $new_password = null) {
    $perm_json = json_encode(array_values(array_unique($permissions)));
    if (!empty($new_password)) {
        $hash = password_hash($new_password, PASSWORD_DEFAULT);
        $stmt = $db->prepare("UPDATE admin_users SET email = ?, full_name = ?, role = ?, permissions = ?, status = ?, password_hash = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
        return $stmt->execute([$email, $full_name, $role, $perm_json, $status, $hash, $id]);
    } else {
        $stmt = $db->prepare("UPDATE admin_users SET email = ?, full_name = ?, role = ?, permissions = ?, status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
        return $stmt->execute([$email, $full_name, $role, $perm_json, $status, $id]);
    }
}

function delete_user($db, $id) {
    $stmt = $db->prepare("DELETE FROM admin_users WHERE id = ?");
    return $stmt->execute([$id]);
}

function update_user_last_login($db, $id) {
    $stmt = $db->prepare("UPDATE admin_users SET last_login = CURRENT_TIMESTAMP WHERE id = ?");
    return $stmt->execute([$id]);
}

function convert_upload_to_webp($dest_path, $ext) {
    $ext = strtolower((string)$ext);
    if (!in_array($ext, ['jpg', 'jpeg', 'png', 'gif'], true) || !function_exists('imagewebp')) {
        return ['path' => $dest_path, 'filename' => basename($dest_path), 'ext' => $ext];
    }
    $img = null;
    if ($ext === 'jpg' || $ext === 'jpeg') {
        $img = @imagecreatefromjpeg($dest_path);
    } elseif ($ext === 'png') {
        $img = @imagecreatefrompng($dest_path);
        if ($img) {
            @imagepalettetotruecolor($img);
            @imagealphablending($img, true);
            @imagesavealpha($img, true);
        }
    } elseif ($ext === 'gif') {
        $img = @imagecreatefromgif($dest_path);
    }
    if (!$img) {
        return ['path' => $dest_path, 'filename' => basename($dest_path), 'ext' => $ext];
    }
    $webp_path = preg_replace('/\.[^.]+$/', '.webp', $dest_path);
    if (@imagewebp($img, $webp_path, 82)) {
        @imagedestroy($img);
        if ($webp_path !== $dest_path && file_exists($dest_path)) {
            @unlink($dest_path);
        }
        return ['path' => $webp_path, 'filename' => basename($webp_path), 'ext' => 'webp'];
    }
    @imagedestroy($img);
    return ['path' => $dest_path, 'filename' => basename($dest_path), 'ext' => $ext];
}
?>