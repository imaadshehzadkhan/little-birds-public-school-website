<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    $stmt = $db->query("SELECT * FROM careers WHERE is_active = 1 ORDER BY created_at DESC");
    jsonSuccess($stmt->fetchAll());
}

elseif ($method === 'POST') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $title        = trim($_POST['title'] ?? '');
    $department   = trim($_POST['department'] ?? '');
    $job_type     = trim($_POST['job_type'] ?? 'Full-Time');
    $description  = trim($_POST['description'] ?? '');
    $requirements = trim($_POST['requirements'] ?? '');
    $last_date    = trim($_POST['last_date'] ?? '') ?: null;

    if (empty($title) || empty($description)) jsonError('Title and description are required');

    $stmt = $db->prepare(
        "INSERT INTO careers (title, department, job_type, description, requirements, last_date) VALUES (?,?,?,?,?,?)"
    );
    $stmt->execute([$title, $department, $job_type, $description, $requirements, $last_date]);
    jsonSuccess(['id' => $db->lastInsertId()], 'Job posting created');
}

elseif ($method === 'DELETE') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonError('ID required');
    $db->prepare("UPDATE careers SET is_active = 0 WHERE id = ?")->execute([$id]);
    jsonSuccess(null, 'Deleted');
}

else {
    jsonError('Method not allowed', 405);
}
