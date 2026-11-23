<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    $stmt = $db->query(
        "SELECT * FROM announcements WHERE is_active = 1 AND (expires_at IS NULL OR expires_at >= CURDATE()) ORDER BY is_urgent DESC, created_at DESC"
    );
    jsonSuccess($stmt->fetchAll());
}

elseif ($method === 'POST') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $title      = trim($_POST['title'] ?? '');
    $content    = trim($_POST['content'] ?? '');
    $is_urgent  = (int)($_POST['is_urgent'] ?? 0);
    $expires_at = trim($_POST['expires_at'] ?? '') ?: null;

    if (empty($title) || empty($content)) jsonError('Title and content are required');

    $stmt = $db->prepare("INSERT INTO announcements (title, content, is_urgent, expires_at) VALUES (?,?,?,?)");
    $stmt->execute([$title, $content, $is_urgent, $expires_at]);
    jsonSuccess(['id' => $db->lastInsertId()], 'Announcement created');
}

elseif ($method === 'DELETE') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonError('ID required');
    $db->prepare("UPDATE announcements SET is_active = 0 WHERE id = ?")->execute([$id]);
    jsonSuccess(null, 'Deleted');
}

else {
    jsonError('Method not allowed', 405);
}
