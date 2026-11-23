<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $name    = trim($body['name'] ?? '');
    $email   = trim($body['email'] ?? '');
    $phone   = trim($body['phone'] ?? '');
    $subject = trim($body['subject'] ?? '');
    $message = trim($body['message'] ?? '');

    if (empty($name) || empty($message)) {
        jsonError('Name and message are required');
    }

    $stmt = $db->prepare(
        "INSERT INTO contact_submissions (name, email, phone, subject, message) VALUES (?,?,?,?,?)"
    );
    $stmt->execute([$name, $email, $phone, $subject, $message]);

    jsonSuccess(['id' => $db->lastInsertId()], 'Message received');
}

elseif ($method === 'GET') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $stmt = $db->query("SELECT * FROM contact_submissions ORDER BY submitted_at DESC");
    jsonSuccess($stmt->fetchAll());
}

elseif ($method === 'PATCH') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $body = json_decode(file_get_contents('php://input'), true);
    $id   = (int)($body['id'] ?? 0);
    if (!$id) jsonError('ID required');

    $db->prepare("UPDATE contact_submissions SET is_read = 1 WHERE id = ?")->execute([$id]);
    jsonSuccess(null, 'Marked as read');
}

else {
    jsonError('Method not allowed', 405);
}
