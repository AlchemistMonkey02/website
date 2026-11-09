<?php
/**
 * VenturesNodes CMS - REST API Endpoint
 */

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once dirname(__DIR__) . '/db.php';
$db = get_db_connection();

$response = [
    'success' => true,
    'timestamp' => time()
];

// 1. Single Page Content
if (isset($_GET['page'])) {
    $slug = trim($_GET['page']);
    $content = get_page_content($db, $slug);
    $settings = get_all_site_settings($db);
    
    // Check SEO metadata
    $stmt = $db->prepare("SELECT * FROM pages WHERE url_slug = ? OR url_slug = ?");
    $stmt->execute([$slug === 'home' ? '/' : '/' . $slug, $slug]);
    $seo = $stmt->fetch();

    $response['data'] = [
        'slug' => $slug,
        'content' => $content,
        'seo' => $seo,
        'settings' => $settings
    ];
    echo json_encode($response);
    exit();
}

// 2. All Services
if (isset($_GET['services'])) {
    $stmt = $db->query("SELECT * FROM services WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
    $services = $stmt->fetchAll();
    foreach ($services as &$s) {
        $s['benefits'] = json_decode($s['benefits_json'] ?? '[]', true);
        $s['features'] = json_decode($s['features_json'] ?? '[]', true);
        $s['faqs'] = json_decode($s['faqs_json'] ?? '[]', true);
        $s['testimonials'] = json_decode($s['testimonials_json'] ?? '[]', true);
    }
    $response['data'] = $services;
    echo json_encode($response);
    exit();
}

// 3. Single Service Details
if (isset($_GET['service'])) {
    $slug = trim($_GET['service']);
    $stmt = $db->prepare("SELECT * FROM services WHERE slug = ? AND is_active = 1");
    $stmt->execute([$slug]);
    $service = $stmt->fetch();
    if ($service) {
        $service['benefits'] = json_decode($service['benefits_json'] ?? '[]', true);
        $service['features'] = json_decode($service['features_json'] ?? '[]', true);
        $service['faqs'] = json_decode($service['faqs_json'] ?? '[]', true);
        $service['testimonials'] = json_decode($service['testimonials_json'] ?? '[]', true);
        $response['data'] = $service;
    } else {
        $response['success'] = false;
        $response['message'] = 'Service not found';
    }
    echo json_encode($response);
    exit();
}

// 4. All Blog Posts
if (isset($_GET['blogs'])) {
    $stmt = $db->query("SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY published_date DESC, id DESC");
    $response['data'] = $stmt->fetchAll();
    echo json_encode($response);
    exit();
}

// 5. Single Blog Post
if (isset($_GET['blog'])) {
    $slug = trim($_GET['blog']);
    $stmt = $db->prepare("SELECT * FROM blog_posts WHERE slug = ? AND is_published = 1");
    $stmt->execute([$slug]);
    $blog = $stmt->fetch();
    if ($blog) {
        $response['data'] = $blog;
    } else {
        $response['success'] = false;
        $response['message'] = 'Blog post not found';
    }
    echo json_encode($response);
    exit();
}

// 6. FAQs
if (isset($_GET['faqs'])) {
    $stmt = $db->query("SELECT * FROM faqs WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
    $response['data'] = $stmt->fetchAll();
    echo json_encode($response);
    exit();
}

// 7. Pricing
if (isset($_GET['pricing'])) {
    $stmt = $db->query("SELECT * FROM pricing_plans WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
    $plans = $stmt->fetchAll();
    foreach ($plans as &$p) {
        $p['features'] = json_decode($p['features_json'] ?? '[]', true);
    }
    $response['data'] = $plans;
    echo json_encode($response);
    exit();
}

// 8. Team
if (isset($_GET['team'])) {
    $stmt = $db->query("SELECT * FROM team_members WHERE is_active = 1 ORDER BY display_order ASC, id ASC");
    $response['data'] = $stmt->fetchAll();
    echo json_encode($response);
    exit();
}

// 9. Site Settings
if (isset($_GET['settings'])) {
    $response['data'] = get_all_site_settings($db);
    echo json_encode($response);
    exit();
}

// 10. Complete Bundle (Default)
$settings = get_all_site_settings($db);
$pages = $db->query("SELECT page_slug, content_json FROM pages_content")->fetchAll(PDO::FETCH_KEY_PAIR);
$parsed_pages = [];
foreach ($pages as $p_slug => $p_json) {
    $parsed_pages[$p_slug] = json_decode($p_json, true);
}

$services = $db->query("SELECT * FROM services WHERE is_active = 1 ORDER BY display_order ASC, id ASC")->fetchAll();
foreach ($services as &$s) {
    $s['benefits'] = json_decode($s['benefits_json'] ?? '[]', true);
    $s['features'] = json_decode($s['features_json'] ?? '[]', true);
    $s['faqs'] = json_decode($s['faqs_json'] ?? '[]', true);
    $s['testimonials'] = json_decode($s['testimonials_json'] ?? '[]', true);
}

$response['data'] = [
    'settings' => $settings,
    'pages' => $parsed_pages,
    'services' => $services,
    'blogs' => $db->query("SELECT * FROM blog_posts WHERE is_published = 1 ORDER BY published_date DESC")->fetchAll(),
    'faqs' => $db->query("SELECT * FROM faqs WHERE is_active = 1 ORDER BY display_order ASC")->fetchAll(),
    'team' => $db->query("SELECT * FROM team_members WHERE is_active = 1 ORDER BY display_order ASC")->fetchAll()
];

echo json_encode($response);

