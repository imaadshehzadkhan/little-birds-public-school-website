<?php
// ─────────────────────────────────────
//  Auth Session Helper
// ─────────────────────────────────────
require_once __DIR__ . '/../config/db.php';

function startAdminSession(): void {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
}

function isLoggedIn(): bool {
    startAdminSession();
    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

function requireLogin(): void {
    if (!isLoggedIn()) {
        header('Location: /backend/admin/index.php');
        exit;
    }
}

function attemptLogin(string $username, string $password): bool {
    // Simple check against config constants
    if ($username === ADMIN_USERNAME && password_verify($password, ADMIN_PASSWORD_HASH)) {
        startAdminSession();
        $_SESSION['admin_logged_in'] = true;
        $_SESSION['admin_username'] = $username;
        return true;
    }
    return false;
}

function logout(): void {
    startAdminSession();
    session_destroy();
    header('Location: /backend/admin/index.php');
    exit;
}
