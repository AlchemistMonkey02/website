<?php
/**
 * VenturesNodes CMS - API for Image Uploads and Media Library Browser
 * Provides instant AJAX uploads and image selection across all CMS pages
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
    echo json_encode(['success' => false, 'message' => 'Unauthorized admin session. Please log in.']);
    exit();
}

$upload_dir = dirname(__DIR__) . '/uploads';
if (!is_dir($upload_dir)) {
    @mkdir($upload_dir, 0755, true);
}

// 1. GET: Fetch list of all images for the Media Library picker
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    // Fetch from media table
    $stmt = $db->query("SELECT * FROM media WHERE file_path NOT LIKE '%.pdf' AND (file_type LIKE 'image/%' OR file_type = '' OR file_path LIKE '%.png' OR file_path LIKE '%.jpg' OR file_path LIKE '%.jpeg' OR file_path LIKE '%.webp' OR file_path LIKE '%.svg' OR file_path LIKE '%.gif') ORDER BY created_at DESC, id DESC");
    $db_images = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $registered_paths = array_column($db_images, 'file_path');
    $all_images = $db_images;

    // Scan uploads directory on disk to include any uncataloged images
    if (is_dir($upload_dir)) {
        $files = scandir($upload_dir);
        $allowed_exts = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif'];
        foreach ($files as $f) {
            if ($f === '.' || $f === '..') continue;
            $ext = strtolower(pathinfo($f, PATHINFO_EXTENSION));
            if (in_array($ext, $allowed_exts)) {
                $fpath = '/uploads/' . $f;
                if (!in_array($fpath, $registered_paths)) {
                    $all_images[] = [
                        'id' => 0,
                        'filename' => $f,
                        'original_name' => $f,
                        'file_path' => $fpath,
                        'file_size' => filesize($upload_dir . '/' . $f),
                        'file_type' => 'image/' . $ext,
                        'document_title' => pathinfo($f, PATHINFO_FILENAME),
                        'created_at' => date('Y-m-d H:i:s', filemtime($upload_dir . '/' . $f))
                    ];
                    $registered_paths[] = $fpath;
                }
            }
        }
    }

    // Include core brand assets if available
    $core_assets = ['/logo.png', '/icon.jpg'];
    foreach ($core_assets as $ca) {
        $full_ca = dirname(__DIR__) . $ca;
        if (!file_exists($full_ca)) {
            $full_ca = dirname(dirname(__DIR__)) . '/public' . $ca;
        }
        if (file_exists($full_ca) && !in_array($ca, $registered_paths)) {
            $all_images[] = [
                'id' => 0,
                'filename' => basename($ca),
                'original_name' => basename($ca),
                'file_path' => $ca,
                'file_size' => filesize($full_ca),
                'file_type' => 'image/' . pathinfo($ca, PATHINFO_EXTENSION),
                'document_title' => 'Brand Asset: ' . basename($ca),
                'created_at' => date('Y-m-d H:i:s', filemtime($full_ca))
            ];
            $registered_paths[] = $ca;
        }
    }

    echo json_encode([
        'success' => true,
        'count' => count($all_images),
        'images' => $all_images
    ]);
    exit();
}

// 2. POST: Upload image via AJAX
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $file = $_FILES['image'] ?? $_FILES['file'] ?? null;
    if (!$file || $file['error'] !== UPLOAD_ERR_OK) {
        http_response_code(400);
        $err = $file ? $file['error'] : 'No file received';
        echo json_encode(['success' => false, 'message' => 'Upload failed. Error code: ' . $err]);
        exit();
    }

    $allowed = ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif'];
    $ext = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid image format. Allowed: JPG, PNG, WEBP, SVG, GIF.']);
        exit();
    }

    // Generate safe clean filename
    $raw_name = pathinfo($file['name'], PATHINFO_FILENAME);
    $safe_name = preg_replace('/[^a-zA-Z0-9_\-]/', '_', strtolower($raw_name));
    $filename = time() . '_' . $safe_name . '.' . $ext;
    $dest = $upload_dir . '/' . $filename;

    if (move_uploaded_file($file['tmp_name'], $dest)) {
        $conv = convert_upload_to_webp($dest, $ext);
        $dest = $conv['path'];
        $filename = $conv['filename'];
        $ext = $conv['ext'];
        $file_path = '/uploads/' . $filename;
        $doc_title = trim($_POST['title'] ?? '') ?: $raw_name;

        // Copy to public/uploads directory if it exists for local dev
        $public_uploads = dirname(dirname(__DIR__)) . '/public/uploads';
        if (!is_dir($public_uploads)) {
            @mkdir($public_uploads, 0755, true);
        }
        @copy($dest, $public_uploads . '/' . $filename);

        // Copy to out/uploads if out exists
        $out_uploads = dirname(dirname(__DIR__)) . '/out/uploads';
        if (is_dir($out_uploads)) {
            @copy($dest, $out_uploads . '/' . $filename);
        }

        // Insert into database
        $stmt = $db->prepare("INSERT INTO media (filename, original_name, file_path, file_size, file_type, document_title) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $filename,
            $file['name'],
            $file_path,
            $file['size'],
            'image/' . $ext,
            $doc_title
        ]);

        echo json_encode([
            'success' => true,
            'file_path' => $file_path,
            'filename' => $filename,
            'original_name' => $file['name'],
            'title' => $doc_title,
            'message' => 'Image uploaded successfully!'
        ]);
        exit();
    } else {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Could not save file to uploads folder. Check folder permissions.']);
        exit();
    }
}

