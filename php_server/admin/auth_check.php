<?php
/**
 * VenturesNodes CMS - Auth Check & Role-Based Permissions Engine
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function is_admin_logged_in() {
    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

function require_admin_login() {
    if (!is_admin_logged_in()) {
        header("Location: login.php");
        exit;
    }
}

function get_current_user_data() {
    return [
        'id' => $_SESSION['admin_user_id'] ?? 0,
        'username' => $_SESSION['admin_username'] ?? 'User',
        'full_name' => $_SESSION['admin_full_name'] ?? 'User',
        'email' => $_SESSION['admin_email'] ?? '',
        'role' => $_SESSION['admin_role'] ?? 'editor',
        'permissions' => $_SESSION['admin_permissions'] ?? []
    ];
}

function has_permission($permission) {
    if (!is_admin_logged_in()) {
        return false;
    }
    $role = $_SESSION['admin_role'] ?? '';
    // Super administrators have full system access
    if ($role === 'super_admin' || $role === 'admin' || $role === 'superadmin') {
        return true;
    }
    $perms = $_SESSION['admin_permissions'] ?? [];
    if (in_array('all', $perms)) {
        return true;
    }
    if (is_array($permission)) {
        foreach ($permission as $p) {
            if (in_array($p, $perms)) return true;
        }
        return false;
    }
    return in_array($permission, $perms);
}

function require_permission($permission) {
    require_admin_login();
    if (!has_permission($permission)) {
        set_flash_message('danger', 'Access Denied: You do not have the required permissions to access this management area.');
        header("Location: index.php");
        exit;
    }
}

function get_csrf_token() {
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verify_csrf_token($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

function set_flash_message($type, $message) {
    $_SESSION['flash_message'] = [
        'type' => $type, // 'success', 'danger', 'info', 'warning'
        'message' => $message
    ];
}

function get_flash_message() {
    if (isset($_SESSION['flash_message'])) {
        $msg = $_SESSION['flash_message'];
        unset($_SESSION['flash_message']);
        return $msg;
    }
    return null;
}
?>
