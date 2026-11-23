<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    $type = $_GET['type'] ?? null;
    if ($type) {
        $stmt = $db->prepare("SELECT * FROM resources WHERE is_active = 1 AND resource_type = ? ORDER BY created_at DESC");
        $stmt->execute([$type]);
    } else {
        $stmt = $db->query("SELECT * FROM resources WHERE is_active = 1 ORDER BY created_at DESC");
    }
    jsonSuccess($stmt->fetchAll());
}

elseif ($method === 'POST') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $title         = trim($_POST['title'] ?? '');
    $description   = trim($_POST['description'] ?? '');
    $resource_type = trim($_POST['resource_type'] ?? '');
    $class_level   = trim($_POST['class_level'] ?? '');
    $subject       = trim($_POST['subject'] ?? '');

    if (empty($title) || empty($resource_type)) jsonError('Title and resource type are required');
    if (empty($_FILES['file']['name'])) jsonError('File is required');

    $ext     = strtolower(pathinfo($_FILES['file']['name'], PATHINFO_EXTENSION));
    $allowed = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx'];
    if (!in_array($ext, $allowed)) jsonError('Invalid file type');

    $filename = 'res_' . time() . '_' . rand(1000, 9999) . '.' . $ext;
    $dest     = UPLOAD_DIR . $filename;

    if (!move_uploaded_file($_FILES['file']['tmp_name'], $dest)) {
        jsonError('Failed to save file');
    }

    $url = UPLOAD_URL . $filename;
    $stmt = $db->prepare(
        "INSERT INTO resources (title, description, file_url, file_type, resource_type, class_level, subject) VALUES (?,?,?,?,?,?,?)"
    );
    $stmt->execute([$title, $description, $url, $ext, $resource_type, $class_level, $subject]);

    jsonSuccess(['id' => $db->lastInsertId()], 'Resource uploaded');
}

elseif ($method === 'DELETE') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonError('ID required');

    $stmt = $db->prepare("SELECT file_url FROM resources WHERE id = ?");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if ($row) {
        $file = __DIR__ . '/..' . $row['file_url'];
        if (file_exists($file)) unlink($file);
    }

    $db->prepare("DELETE FROM resources WHERE id = ?")->execute([$id]);
    jsonSuccess(null, 'Deleted');
}

else {
    jsonError('Method not allowed', 405);
}
