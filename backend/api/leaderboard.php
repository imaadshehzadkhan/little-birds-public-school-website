<?php
require_once __DIR__ . '/_cors.php';
require_once __DIR__ . '/../config/db.php';

header('Content-Type: application/json');

try {
    $db = getDB();
    
    // Determine the month to fetch
    // If specific month/year is passed, use it, otherwise use previous month
    if (isset($_GET['month']) && isset($_GET['year'])) {
        $month = (int)$_GET['month'];
        $year = (int)$_GET['year'];
    } else {
        // Current date
        $currentMonth = (int)date('n');
        $currentYear = (int)date('Y');
        
        // Calculate previous month
        if ($currentMonth === 1) {
            $month = 12;
            $year = $currentYear - 1;
        } else {
            $month = $currentMonth - 1;
            $year = $currentYear;
        }
    }

    $stmt = $db->prepare("
        SELECT * FROM leaderboard 
        WHERE month = ? AND year = ? 
        ORDER BY FIELD(class_level, '10th', '9th', '8th', '7th', '6th', '5th', '4th', '3rd', '2nd', '1st', 'UKG', 'LKG', 'Nursery'), section ASC, student_name ASC
    ");
    $stmt->execute([$month, $year]);
    $entries = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Group by class
    $grouped = [];
    $studentOfMonth = null;

    foreach ($entries as $entry) {
        if ($entry['is_student_of_month']) {
            $studentOfMonth = $entry;
        }
        $cls = $entry['class_level'];
        if (!isset($grouped[$cls])) {
            $grouped[$cls] = [];
        }
        $grouped[$cls][] = $entry;
    }

    echo json_encode([
        'success' => true,
        'month' => $month,
        'year' => $year,
        'student_of_month' => $studentOfMonth,
        'leaderboard' => $grouped
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => 'Database error']);
}
