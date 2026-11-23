<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();

$success = $error = '';

$months = [
    1 => 'January', 2 => 'February', 3 => 'March', 4 => 'April',
    5 => 'May', 6 => 'June', 7 => 'July', 8 => 'August',
    9 => 'September', 10 => 'October', 11 => 'November', 12 => 'December'
];

$classes = [
    '10th', '9th', '8th', '7th', '6th', '5th', '4th', '3rd', '2nd', '1st', 'UKG', 'LKG', 'Nursery'
];

$current_year = date('Y');
$selected_month = isset($_GET['month']) ? (int)$_GET['month'] : (int)date('n');
$selected_year = isset($_GET['year']) ? (int)$_GET['year'] : $current_year;

// Handle Delete
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $id  = (int)$_POST['delete_id'];
    $stmt = $db->prepare("SELECT image_url FROM leaderboard WHERE id=?");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if ($row) {
        if ($row['image_url']) {
            $file = __DIR__ . '/..' . $row['image_url'];
            if (file_exists($file)) unlink($file);
        }
        $db->prepare("DELETE FROM leaderboard WHERE id=?")->execute([$id]);
        $success = 'Entry deleted.';
    }
}

// Handle Set SOM
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['mark_som_id'])) {
    $som_id = (int)$_POST['mark_som_id'];
    $month  = (int)($_POST['month'] ?? $selected_month);
    $year   = (int)($_POST['year'] ?? $selected_year);
    
    $db->prepare("UPDATE leaderboard SET is_student_of_month=0 WHERE month=? AND year=?")->execute([$month, $year]);
    $db->prepare("UPDATE leaderboard SET is_student_of_month=1 WHERE id=?")->execute([$som_id]);
    $success = 'Student of the Month set successfully!';
}


// Handle Add/Edit
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['student_name'])) {
    $student_name = trim($_POST['student_name'] ?? '');
    $class_level  = trim($_POST['class_level'] ?? '');
    $section      = trim($_POST['section'] ?? '');
    $details      = trim($_POST['details'] ?? '');
    $month        = (int)($_POST['month'] ?? $selected_month);
    $year         = (int)($_POST['year'] ?? $selected_year);
    $edit_id      = (int)($_POST['edit_id'] ?? 0);

    if (empty($student_name) || empty($class_level) || empty($section)) {
        $error = 'Student Name, Class, and Section are required.';
    } else {
        $url = null;
        if (!empty($_FILES['image']['name'])) {
            $ext     = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
            $allowed = ['jpg','jpeg','png','webp'];
            if (!in_array($ext, $allowed)) {
                $error = 'Only JPG, PNG, WEBP allowed';
            } else {
                $fn   = 'leaderboard_' . time() . '_' . rand(100,999) . '.' . $ext;
                $dest = UPLOAD_DIR . $fn;
                if (move_uploaded_file($_FILES['image']['tmp_name'], $dest)) {
                    $url = UPLOAD_URL . $fn;
                } else {
                    $error = 'Upload failed. Check folder permissions.';
                }
            }
        }

        if (empty($error)) {
            if ($edit_id > 0) {
                if ($url) {
                    $db->prepare("UPDATE leaderboard SET student_name=?, class_level=?, section=?, details=?, image_url=?, month=?, year=? WHERE id=?")
                       ->execute([$student_name, $class_level, $section, $details, $url, $month, $year, $edit_id]);
                } else {
                    $db->prepare("UPDATE leaderboard SET student_name=?, class_level=?, section=?, details=?, month=?, year=? WHERE id=?")
                       ->execute([$student_name, $class_level, $section, $details, $month, $year, $edit_id]);
                }
                $success = 'Entry updated successfully!';
            } else {
                $db->prepare("INSERT INTO leaderboard (student_name, class_level, section, details, image_url, month, year) VALUES (?,?,?,?,?,?,?)")
                   ->execute([$student_name, $class_level, $section, $details, $url, $month, $year]);
                $success = 'Entry added successfully!';
            }
        }
    }
}

// Fetch current view data
$entries = $db->prepare("SELECT * FROM leaderboard WHERE month=? AND year=? ORDER BY FIELD(class_level, '10th', '9th', '8th', '7th', '6th', '5th', '4th', '3rd', '2nd', '1st', 'UKG', 'LKG', 'Nursery'), section ASC, student_name ASC");
$entries->execute([$selected_month, $selected_year]);
$leaderboard = $entries->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Leaderboard — LBPS Admin</title>
  <link rel="stylesheet" href="style.css"/>
  <style>
    .star-badge {
      background: #F5A623; color: white; padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: bold;
    }
    .thumb { width: 50px; height: 50px; object-fit: cover; border-radius: 50%; }
  </style>
</head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>
    <?php if ($error):   ?><div class="alert alert-error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

    <!-- Filter -->
    <div class="card" style="margin-bottom:24px">
      <div class="card-body">
        <form method="GET" style="display:flex; gap:16px; align-items:flex-end;">
          <div class="form-group" style="margin:0;">
            <label>Month</label>
            <select name="month" class="form-control" style="width:150px">
              <?php foreach ($months as $num => $name): ?>
                <option value="<?= $num ?>" <?= $num === $selected_month ? 'selected' : '' ?>><?= $name ?></option>
              <?php endforeach; ?>
            </select>
          </div>
          <div class="form-group" style="margin:0;">
            <label>Year</label>
            <input type="number" name="year" class="form-control" value="<?= $selected_year ?>" style="width:100px" />
          </div>
          <button type="submit" class="btn btn-primary">Filter</button>
        </form>
      </div>
    </div>

    <!-- Form -->
    <div class="card" style="margin-bottom:24px">
      <div class="card-header"><span class="card-title" id="form-title">📤 Add Student to Leaderboard</span></div>
      <div class="card-body">
        <form method="POST" enctype="multipart/form-data" id="leaderboard-form">
          <input type="hidden" name="edit_id" id="edit_id" value="0"/>
          <input type="hidden" name="month" value="<?= $selected_month ?>"/>
          <input type="hidden" name="year" value="<?= $selected_year ?>"/>
          
          <div class="form-grid form-grid-2" style="margin-bottom:16px">
            <div class="form-group">
              <label>Student Name</label>
              <input type="text" name="student_name" id="student_name" class="form-control" required/>
            </div>
            <div class="form-group">
              <label>Class</label>
              <select name="class_level" id="class_level" class="form-control" required>
                <?php foreach ($classes as $c): ?>
                  <option value="<?= $c ?>"><?= $c ?></option>
                <?php endforeach; ?>
              </select>
            </div>
            <div class="form-group">
              <label>Section</label>
              <input type="text" name="section" id="section" class="form-control" placeholder="A, B, etc." required/>
            </div>
          </div>
          
          <div class="form-group" style="margin-bottom:16px">
            <label>Details / Achievements</label>
            <textarea name="details" id="details" class="form-control" rows="2"></textarea>
          </div>

          <div class="form-group" style="margin-bottom:16px">
            <label>Student Picture (Optional if editing)</label>
            <input type="file" name="image" id="image" class="form-control" accept="image/*"/>
          </div>
          
          <div style="display:flex;gap:10px">
            <button type="submit" class="btn btn-primary" id="submit-btn">Save Entry</button>
            <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Table -->
    <div class="card">
      <div class="card-header">
        <span class="card-title">🏆 Leaderboard: <?= $months[$selected_month] ?> <?= $selected_year ?></span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Picture</th>
              <th>Student</th>
              <th>Class</th>
              <th>Section</th>
              <th>Details</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <?php if (empty($leaderboard)): ?>
            <tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:32px">No entries found for this month.</td></tr>
            <?php else: ?>
              <?php foreach ($leaderboard as $row): ?>
              <tr style="<?= $row['is_student_of_month'] ? 'background:#fffbf0' : '' ?>">
                <td>
                  <?php if ($row['image_url']): ?>
                    <img src="..<?= htmlspecialchars($row['image_url']) ?>" class="thumb" />
                  <?php else: ?>
                    <div class="thumb" style="background:#e2e8f0;display:flex;align-items:center;justify-content:center;color:#94a3b8">No Img</div>
                  <?php endif; ?>
                </td>
                <td>
                  <strong><?= htmlspecialchars($row['student_name']) ?></strong>
                  <?php if ($row['is_student_of_month']): ?><br/><span class="star-badge">⭐ Student of the Month</span><?php endif; ?>
                </td>
                <td><?= htmlspecialchars($row['class_level']) ?></td>
                <td><?= htmlspecialchars($row['section']) ?></td>
                <td><small><?= htmlspecialchars($row['details']) ?></small></td>
                <td>
                  <div style="display:flex;gap:8px;">
                    <?php if (!$row['is_student_of_month']): ?>
                    <form method="POST">
                      <input type="hidden" name="mark_som_id" value="<?= $row['id'] ?>"/>
                      <input type="hidden" name="month" value="<?= $selected_month ?>"/>
                      <input type="hidden" name="year" value="<?= $selected_year ?>"/>
                      <button type="submit" class="btn btn-outline btn-sm" style="color:#F5A623; border-color:#F5A623;">⭐ Set SOM</button>
                    </form>
                    <?php endif; ?>
                    <button type="button" class="btn btn-primary btn-sm" onclick="editEntry(<?= htmlspecialchars(json_encode($row)) ?>)">Edit</button>
                    <form method="POST" onsubmit="return confirm('Delete this entry?')">
                      <input type="hidden" name="delete_id" value="<?= $row['id'] ?>"/>
                      <button type="submit" class="btn btn-danger btn-sm">Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
              <?php endforeach; ?>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</div>
<script>
function editEntry(row) {
  document.getElementById('form-title').innerText = '✏️ Edit Student Entry';
  document.getElementById('edit_id').value = row.id;
  document.getElementById('student_name').value = row.student_name;
  document.getElementById('class_level').value = row.class_level;
  document.getElementById('section').value = row.section;
  document.getElementById('details').value = row.details || '';
  document.getElementById('submit-btn').innerText = 'Update Entry';
  document.getElementById('cancel-btn').style.display = 'inline-block';
  window.scrollTo(0,0);
}
function resetForm() {
  document.getElementById('form-title').innerText = '📤 Add Student to Leaderboard';
  document.getElementById('edit_id').value = '0';
  document.getElementById('leaderboard-form').reset();
  document.getElementById('submit-btn').innerText = 'Save Entry';
  document.getElementById('cancel-btn').style.display = 'none';
}
</script>
</body>
</html>
