<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    $stmt = $db->query("SELECT * FROM events WHERE is_active = 1 ORDER BY event_date DESC");
    jsonSuccess($stmt->fetchAll());
}

elseif ($method === 'POST') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $title       = trim($_POST['title'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $event_date  = trim($_POST['event_date'] ?? '');
    $event_time  = trim($_POST['event_time'] ?? '');
    $location    = trim($_POST['location'] ?? '');

    if (empty($title) || empty($event_date)) jsonError('Title and date are required');

    $image_url = null;
    if (!empty($_FILES['image']['name'])) {
        $ext      = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
        $filename = 'event_' . time() . '.' . $ext;
        move_uploaded_file($_FILES['image']['tmp_name'], UPLOAD_DIR . $filename);
        $image_url = UPLOAD_URL . $filename;
    }

    $stmt = $db->prepare(
        "INSERT INTO events (title, description, event_date, event_time, location, image_url) VALUES (?,?,?,?,?,?)"
    );
    $stmt->execute([$title, $description, $event_date, $event_time, $location, $image_url]);
    jsonSuccess(['id' => $db->lastInsertId()], 'Event created');
}

elseif ($method === 'DELETE') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonError('ID required');
    $db->prepare("UPDATE events SET is_active = 0 WHERE id = ?")->execute([$id]);
    jsonSuccess(null, 'Deleted');
}

else {
    jsonError('Method not allowed', 405);
}
