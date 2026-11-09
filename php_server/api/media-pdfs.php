<?php
/**
 * API for PDF Media Management & Service Attachment
 */
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once dirname(__DIR__) . '/db.php';
$db = get_db_connection();

session_start();
if (empty($_SESSION['admin_user'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'Unauthorized admin session.']);
    exit();
}

// 1. GET: List all PDF documents
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $db->query("SELECT * FROM media WHERE file_path LIKE '%.pdf' OR file_type = 'application/pdf' ORDER BY created_at DESC");
    $pdfs = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Also get service titles for attached slugs
    $services_stmt = $db->query("SELECT slug, title FROM services");
    $services_map = $services_stmt->fetchAll(PDO::FETCH_KEY_PAIR);

    foreach ($pdfs as &$p) {
        $p['attached_service_title'] = !empty($p['attached_service_slug']) ? ($services_map[$p['attached_service_slug']] ?? $p['attached_service_slug']) : '';
    }

    echo json_encode([
        'success' => true,
        'count' => count($pdfs),
        'pdfs' => $pdfs
    ]);
    exit();
}

// 2. POST: Upload new PDF & optional attach
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $upload_dir = dirname(__DIR__) . '/uploads';
    if (!is_dir($upload_dir)) {
        @mkdir($upload_dir, 0755, true);
    }

    if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'No valid PDF file received. Error code: ' . ($_FILES['file']['error'] ?? 'none')]);
        exit();
    }

    $file = $_FILES['file'];
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    if ($ext !== 'pdf') {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Only PDF files (.pdf) are allowed.']);
        exit();
    }

    $doc_title = trim($_POST['document_title'] ?? '');
    if (empty($doc_title)) {
        $doc_title = pathinfo($file['name'], PATHINFO_FILENAME);
    }

    $safe_name = preg_replace('/[^a-zA-Z0-9_\-\.]/', '', pathinfo($file['name'], PATHINFO_FILENAME));
    $filename = time() . '_' . $safe_name . '.pdf';
    $dest = $upload_dir . '/' . $filename;

    if (move_uploaded_file($file['tmp_name'], $dest)) {
        $file_path = '/uploads/' . $filename;
        $attach_slug = trim($_POST['attached_service_slug'] ?? '');

        // Insert into media
        $stmt = $db->prepare("INSERT INTO media (filename, original_name, file_path, file_size, file_type, document_title, attached_service_slug) VALUES (?, ?, ?, ?, 'application/pdf', ?, ?)");
        $stmt->execute([$filename, $file['name'], $file_path, $file['size'], $doc_title, $attach_slug]);

        // If attached to a specific service, update services table immediately
        if (!empty($attach_slug)) {
            $srv_upd = $db->prepare("UPDATE services SET brochure_pdf_url = ?, brochure_pdf_name = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?");
            $srv_upd->execute([$file_path, $doc_title, $attach_slug]);
            sync_all_to_json($db);
        }

        echo json_encode([
            'success' => true,
            'file_path' => $file_path,
            'filename' => $filename,
            'original_name' => $file['name'],
            'document_title' => $doc_title,
            'attached_service_slug' => $attach_slug,
            'message' => 'PDF successfully uploaded!'
        ]);
        exit();
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Failed to save PDF to uploads folder. Check folder permissions.']);
        exit();
    }
}

