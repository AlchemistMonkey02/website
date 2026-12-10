<?php
// process.php - Form Processing with CSV and SQLite Database Support

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method Not Allowed']);
    exit();
}

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) {
    $input = $_POST;
}

if (empty($input)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'No data received']);
    exit();
}

// 1. Prepare Standard & Extended Data
$name = isset($input['name']) ? htmlspecialchars(strip_tags((string)$input['name'])) : '';
$firstName = isset($input['firstName']) ? htmlspecialchars(strip_tags((string)$input['firstName'])) : '';
$lastName = isset($input['lastName']) ? htmlspecialchars(strip_tags((string)$input['lastName'])) : '';

if (empty($firstName) && !empty($name)) {
    $parts = explode(' ', trim($name), 2);
    $firstName = $parts[0];
    $lastName = isset($parts[1]) ? $parts[1] : '';
} elseif (empty($name) && (!empty($firstName) || !empty($lastName))) {
    $name = trim($firstName . ' ' . $lastName);
}

$source = isset($input['source']) ? htmlspecialchars(strip_tags((string)$input['source'])) : 'Website';
$email = isset($input['email']) ? htmlspecialchars(strip_tags((string)$input['email'])) : '';
$phone = isset($input['phone']) ? htmlspecialchars(strip_tags((string)$input['phone'])) : '';
$subject = isset($input['subject']) ? htmlspecialchars(strip_tags((string)$input['subject'])) : '';
$message = isset($input['message']) ? htmlspecialchars(strip_tags((string)$input['message'])) : '';

$companyName = isset($input['companyName']) ? htmlspecialchars(strip_tags((string)$input['companyName'])) : (isset($input['companyStage']) ? htmlspecialchars(strip_tags((string)$input['companyStage'])) : '');
$entityType = isset($input['entityType']) ? htmlspecialchars(strip_tags((string)$input['entityType'])) : '';
$cityState = isset($input['cityState']) ? htmlspecialchars(strip_tags((string)$input['cityState'])) : '';
$fundingRequired = isset($input['fundingRequired']) ? htmlspecialchars(strip_tags((string)$input['fundingRequired'])) : (isset($input['goals']) ? (is_array($input['goals']) ? implode(', ', $input['goals']) : (string)$input['goals']) : '');

// Collect all extra fields
$extraFields = [];
if (!empty($companyName)) $extraFields[] = "companyName: " . $companyName;
if (!empty($entityType)) $extraFields[] = "entityType: " . $entityType;
if (!empty($cityState)) $extraFields[] = "cityState: " . $cityState;
if (!empty($fundingRequired)) $extraFields[] = "fundingRequired: " . $fundingRequired;

foreach ($input as $k => $v) {
    $lk = strtolower($k);
    if (!in_array($lk, ['name', 'firstname', 'lastname', 'source', 'email', 'phone', 'subject', 'message', 'companyname', 'companystage', 'entitytype', 'citystate', 'fundingrequired', 'goals'])) {
        $vStr = is_array($v) ? implode(', ', $v) : (string)$v;
        $extraFields[] = htmlspecialchars(strip_tags($k . ': ' . $vStr));
    }
}
$extraDetailsStr = implode(' | ', $extraFields);

// 2. Save to SQLite Database
try {
    $dbPath = __DIR__ . '/db.php';
    if (!file_exists($dbPath) && file_exists(__DIR__ . '/../php_server/db.php')) {
        $dbPath = __DIR__ . '/../php_server/db.php';
    }
    if (file_exists($dbPath)) {
        require_once $dbPath;
        $db = get_db_connection();
        $stmt = $db->prepare("INSERT INTO leads (source, first_name, last_name, name, email, phone, subject, message, company_stage, goals, extra_details, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New')");
        $stmt->execute([
            $source,
            $firstName,
            $lastName,
            $name,
            $email,
            $phone,
            $subject,
            $message,
            $companyName,
            $fundingRequired,
            $extraDetailsStr
        ]);

        // Send instant SMTP email notification
        $mailerPath = __DIR__ . '/smtp_mailer.php';
        if (file_exists($mailerPath)) {
            require_once $mailerPath;
            $mailRes = send_lead_notification_email($db, [
                'source' => $source,
                'name' => $name,
                'email' => $email,
                'phone' => $phone,
                'companyName' => $companyName,
                'entityType' => $entityType,
                'cityState' => $cityState,
                'fundingRequired' => $fundingRequired,
                'subject' => $subject,
                'message' => $message,
                'extraDetails' => $extraDetailsStr,
            ]);
            if (empty($mailRes['sent'])) {
                error_log("Lead SMTP notification skipped/failed: " . ($mailRes['error'] ?? 'unknown'));
            }
        }
    }
} catch (Exception $e) {
    error_log("Database lead insert error: " . $e->getMessage());
}

// 3. Append to leads.csv (CSV row format)
$csvRow = [
    'Date' => date('Y-m-d H:i:s'),
    'Service_Source' => $source,
    'Name' => $name,
    'Phone' => $phone,
    'Email' => $email,
    'Company' => $companyName,
    'Entity_Type' => $entityType,
    'City_State' => $cityState,
    'Funding_Requirement' => $fundingRequired,
    'Subject' => $subject,
    'Message' => $message,
    'Status' => 'New'
];

$csvFiles = [
    __DIR__ . '/leads.csv',
    __DIR__ . '/data/leads.csv'
];

foreach ($csvFiles as $csvFile) {
    $dir = dirname($csvFile);
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }
    $isNew = !file_exists($csvFile) || filesize($csvFile) === 0;
    $fh = @fopen($csvFile, 'a');
    if ($fh) {
        if ($isNew) {
            fputcsv($fh, array_keys($csvRow));
        }
        fputcsv($fh, array_values($csvRow));
        fclose($fh);
    }
}

echo json_encode([
    'success' => true,
    'message' => 'Thank you! Your application has been logged and recorded in the leads database and CSV file.'
]);
?>
