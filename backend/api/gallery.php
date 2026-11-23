<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

if ($method === 'GET') {
    $stmt = $db->query("SELECT * FROM gallery WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC");
    jsonSuccess($stmt->fetchAll());
}

elseif ($method === 'POST') {
    // Require admin session for write operations
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $title    = trim($_POST['title'] ?? '');
    $category = trim($_POST['category'] ?? 'General');

    if (empty($title)) jsonError('Title is required');
    if (empty($_FILES['image']['name'])) jsonError('Image is required');

    // Handle file upload
    $ext      = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
    $allowed  = ['jpg', 'jpeg', 'png', 'webp'];
    if (!in_array($ext, $allowed)) jsonError('Invalid image type. Use JPG, PNG, or WEBP');

    $filename = 'gallery_' . time() . '_' . rand(1000, 9999) . '.' . $ext;
    $dest     = UPLOAD_DIR . $filename;

    if (!move_uploaded_file($_FILES['image']['tmp_name'], $dest)) {
        jsonError('Failed to save image');
    }

    $url = UPLOAD_URL . $filename;
    $stmt = $db->prepare("INSERT INTO gallery (title, image_url, category) VALUES (?, ?, ?)");
    $stmt->execute([$title, $url, $category]);

    jsonSuccess(['id' => $db->lastInsertId(), 'image_url' => $url], 'Image uploaded');
}

elseif ($method === 'DELETE') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $id = (int)($_GET['id'] ?? 0);
    if (!$id) jsonError('ID required');

    $stmt = $db->prepare("SELECT image_url FROM gallery WHERE id = ?");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if ($row) {
        $file = __DIR__ . '/..' . $row['image_url'];
        if (file_exists($file)) unlink($file);
    }

    $db->prepare("DELETE FROM gallery WHERE id = ?")->execute([$id]);
    jsonSuccess(null, 'Deleted');
}

else {
    jsonError('Method not allowed', 405);
}
