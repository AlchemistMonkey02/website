<?php
/**
 * Lightweight native PHP SMTP Mailer (supports SSL/465 and STARTTLS/587)
 */

function smtp_read_response($fp) {
    $data = '';
    while ($line = fgets($fp, 515)) {
        $data .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $data;
}

function smtp_send_cmd($fp, $cmd, $expected_prefix = null) {
    fwrite($fp, $cmd . "\r\n");
    $resp = smtp_read_response($fp);
    if ($expected_prefix !== null && strpos($resp, $expected_prefix) !== 0) {
        throw new Exception("SMTP error on [$cmd]: $resp");
    }
    return $resp;
}

function send_smtp_mail($host, $port, $encryption, $username, $password, $to_list, $subject, $html_body, $from_name = 'VenturesNodes Leads') {
    if (empty($host) || empty($username) || empty($password) || empty($to_list)) {
        return ['sent' => false, 'error' => 'Missing SMTP host, credentials, or recipients.'];
    }

    $port = (int)$port ?: 465;
    $enc = strtolower(trim((string)$encryption));
    $remote = ($enc === 'ssl' ? 'ssl://' : 'tcp://') . $host . ':' . $port;

    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true,
        ]
    ]);

    $fp = @stream_socket_client($remote, $errno, $errstr, 12, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        return ['sent' => false, 'error' => "Connection failed ($errno): $errstr"];
    }
    stream_set_timeout($fp, 12);

    try {
        $greeting = smtp_read_response($fp);
        if (strpos($greeting, '220') !== 0) {
            throw new Exception("Unexpected greeting: $greeting");
        }

        $ehlo_host = $_SERVER['HTTP_HOST'] ?? 'venturesnodes.com';
        smtp_send_cmd($fp, "EHLO $ehlo_host", '250');

        if ($enc === 'tls' || $enc === 'starttls') {
            smtp_send_cmd($fp, "STARTTLS", '220');
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
                throw new Exception("Failed to enable STARTTLS encryption.");
            }
            smtp_send_cmd($fp, "EHLO $ehlo_host", '250');
        }

        smtp_send_cmd($fp, "AUTH LOGIN", '334');
        smtp_send_cmd($fp, base64_encode($username), '334');
        smtp_send_cmd($fp, base64_encode($password), '235');

        smtp_send_cmd($fp, "MAIL FROM:<$username>", '250');
        foreach ($to_list as $rcpt) {
            $rcpt = trim($rcpt);
            if ($rcpt !== '' && filter_var($rcpt, FILTER_VALIDATE_EMAIL)) {
                smtp_send_cmd($fp, "RCPT TO:<$rcpt>", '250');
            }
        }

        smtp_send_cmd($fp, "DATA", '354');

        $to_header = implode(', ', array_filter(array_map('trim', $to_list)));
        $encoded_subject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $headers = [
            "From: $from_name <$username>",
            "To: $to_header",
            "Subject: $encoded_subject",
            "MIME-Version: 1.0",
            "Content-Type: text/html; charset=UTF-8",
            "Date: " . date('r'),
        ];
        // Escape leading dots per RFC 5321
        $safe_body = preg_replace('/^\./m', '..', str_replace("\r\n", "\n", $html_body));
        $safe_body = str_replace("\n", "\r\n", $safe_body);

        fwrite($fp, implode("\r\n", $headers) . "\r\n\r\n" . $safe_body . "\r\n.\r\n");
        $data_resp = smtp_read_response($fp);
        if (strpos($data_resp, '250') !== 0) {
            throw new Exception("SMTP DATA rejected: $data_resp");
        }

        @fwrite($fp, "QUIT\r\n");
        fclose($fp);
        return ['sent' => true];
    } catch (Exception $e) {
        @fclose($fp);
        return ['sent' => false, 'error' => $e->getMessage()];
    }
}

function send_lead_notification_email($db, array $lead) {
    if (!$db || !function_exists('get_site_setting')) {
        return ['sent' => false, 'error' => 'DB not initialized'];
    }

    $enabled = get_site_setting($db, 'smtp_enabled', '1');
    if ($enabled !== '1') {
        return ['sent' => false, 'error' => 'SMTP notifications disabled'];
    }

    $host = get_site_setting($db, 'smtp_host', 'mail.venturesnodes.com');
    $port = get_site_setting($db, 'smtp_port', '465');
    $enc  = get_site_setting($db, 'smtp_encryption', 'ssl');
    $user = get_site_setting($db, 'smtp_user', 'tech@venturesnodes.com');
    $pass = get_site_setting($db, 'smtp_pass', '');
    $rcpt_raw = get_site_setting($db, 'lead_notify_emails', 'vinodalwani05+leads@gmail.com, kaushalkhinchi+leads@gmail.com');

    if (empty($pass)) {
        return ['sent' => false, 'error' => 'SMTP password not configured in Site Settings'];
    }

    $to_list = array_filter(array_map('trim', explode(',', $rcpt_raw)));
    $lead_name = $lead['name'] ?: 'Website Visitor';
    $lead_source = $lead['source'] ?: 'Website';
    $subject = "New Lead: {$lead_name} ({$lead_source})";

    $rows = '';
    $fields = [
        'Full Name' => $lead['name'] ?? '',
        'Email' => $lead['email'] ?? '',
        'Phone / WhatsApp' => $lead['phone'] ?? '',
        'Company' => $lead['companyName'] ?? '',
        'Entity Type' => $lead['entityType'] ?? '',
        'City / State' => $lead['cityState'] ?? '',
        'Funding Requirement' => $lead['fundingRequired'] ?? '',
        'Service / Subject' => $lead['subject'] ?? '',
        'Form Source' => $lead_source,
        'Message' => $lead['message'] ?? '',
    ];
    foreach ($fields as $label => $val) {
        if (trim((string)$val) === '') continue;
        $rows .= "<tr><td style=\"padding:8px 12px;border:1px solid #e2e8f0;font-weight:bold;background:#f8fafc;width:180px;\">" . htmlspecialchars($label) . "</td><td style=\"padding:8px 12px;border:1px solid #e2e8f0;\">" . nl2br(htmlspecialchars((string)$val)) . "</td></tr>";
    }

    $html = "<table style=\"width:100%;max-width:600px;border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px;color:#0E173C;\">$rows</table>";

    return send_smtp_mail($host, $port, $enc, $user, $pass, $to_list, $subject, $html);
}
