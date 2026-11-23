<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];
$db = getDB();

// POST = public submission from Apply Now form
if ($method === 'POST') {
    $body = json_decode(file_get_contents('php://input'), true) ?? $_POST;

    $student_name    = trim($body['studentName'] ?? '');
    $dob             = trim($body['dob'] ?? '') ?: null;
    $gender          = trim($body['gender'] ?? '');
    $class_applying  = trim($body['classApplying'] ?? '');
    $previous_school = trim($body['previousSchool'] ?? '');
    $father_name     = trim($body['fatherName'] ?? '');
    $mother_name     = trim($body['motherName'] ?? '');
    $phone           = trim($body['phone'] ?? '');
    $email           = trim($body['email'] ?? '');
    $address         = trim($body['address'] ?? '');

    if (empty($student_name) || empty($class_applying) || empty($phone)) {
        jsonError('Student name, class, and phone are required');
    }

    $stmt = $db->prepare(
        "INSERT INTO admission_applications 
        (student_name, dob, gender, class_applying, previous_school, father_name, mother_name, phone, email, address)
        VALUES (?,?,?,?,?,?,?,?,?,?)"
    );
    $stmt->execute([
        $student_name, $dob, $gender, $class_applying, $previous_school,
        $father_name, $mother_name, $phone, $email, $address
    ]);

    jsonSuccess(['application_id' => $db->lastInsertId()], 'Application submitted successfully');
}

// GET = admin only - view all applications
elseif ($method === 'GET') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $status = $_GET['status'] ?? null;
    if ($status) {
        $stmt = $db->prepare("SELECT * FROM admission_applications WHERE status = ? ORDER BY submitted_at DESC");
        $stmt->execute([$status]);
    } else {
        $stmt = $db->query("SELECT * FROM admission_applications ORDER BY submitted_at DESC");
    }
    jsonSuccess($stmt->fetchAll());
}

// PATCH = update status (admin)
elseif ($method === 'PATCH') {
    require_once __DIR__ . '/../auth/session.php';
    if (!isLoggedIn()) jsonError('Unauthorized', 401);

    $body   = json_decode(file_get_contents('php://input'), true);
    $id     = (int)($body['id'] ?? 0);
    $status = $body['status'] ?? '';
    $notes  = trim($body['notes'] ?? '');

    if (!$id || !$status) jsonError('ID and status required');

    $stmt = $db->prepare("UPDATE admission_applications SET status = ?, notes = ? WHERE id = ?");
    $stmt->execute([$status, $notes, $id]);
    jsonSuccess(null, 'Status updated');
}

else {
    jsonError('Method not allowed', 405);
}
