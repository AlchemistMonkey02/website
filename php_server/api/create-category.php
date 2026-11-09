<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once dirname(__DIR__) . '/db.php';
$db = get_db_connection();

// Verify user is logged in
session_start();
if (empty($_SESSION['admin_user'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized. Please sign in as admin.']);
    exit();
}

$raw = file_get_contents('php://input');
$body = json_decode($raw, true) ?: [];

$name = trim($_POST['name'] ?? ($body['name'] ?? ''));
if (empty($name)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Category name is required.']);
    exit();
}

$slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $name), '-'));
if (empty($slug)) {
    $slug = 'category-' . time();
}

try {
    // Check if category already exists with this slug
    $check = $db->prepare("SELECT * FROM service_categories WHERE slug = ?");
    $check->execute([$slug]);
    $existing = $check->fetch();

    if ($existing) {
        echo json_encode([
            'success' => true,
            'slug' => $existing['slug'],
            'name' => $existing['name'],
            'message' => 'Existing category selected.'
        ]);
        exit();
    }

    $stmt = $db->prepare("INSERT INTO service_categories (name, slug, subtitle, description, icon, display_order, is_active) VALUES (?, ?, '', '', 'Layers', 99, 1)");
    $stmt->execute([$name, $slug]);

    sync_all_to_json($db);

    echo json_encode([
        'success' => true,
        'slug' => $slug,
        'name' => $name,
        'message' => 'New category created successfully!'
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
}

