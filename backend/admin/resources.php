<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();

$success = $error = '';

// Delete
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $id = (int)$_POST['delete_id'];
    $stmt = $db->prepare("SELECT file_url FROM resources WHERE id=?");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if ($row) {
        $file = __DIR__ . '/..' . $row['file_url'];
        if (file_exists($file)) unlink($file);
        $db->prepare("DELETE FROM resources WHERE id=?")->execute([$id]);
        $success = 'Resource deleted.';
    }
}

// Upload
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['title'])) {
    $title         = trim($_POST['title'] ?? '');
    $description   = trim($_POST['description'] ?? '');
    $resource_type = trim($_POST['resource_type'] ?? '');
    $class_level   = trim($_POST['class_level'] ?? '');
    $subject       = trim($_POST['subject'] ?? '');
    $edit_id       = (int)($_POST['edit_id'] ?? 0);

    if (empty($title) || empty($resource_type)) {
        $error = 'Title and type are required';
    } else {
        $url = null;
        $ext = null;
        if (!empty($_FILES['file']['name'])) {
            $ext     = strtolower(pathinfo($_FILES['file']['name'], PATHINFO_EXTENSION));
            $allowed = ['pdf','doc','docx','xls','xlsx','ppt','pptx'];
            if (!in_array($ext, $allowed)) {
                $error = 'Only PDF, Word, Excel, PPT files allowed';
            } else {
                $fn   = 'res_' . time() . '.' . $ext;
                $dest = UPLOAD_DIR . $fn;
                if (move_uploaded_file($_FILES['file']['tmp_name'], $dest)) {
                    $url = UPLOAD_URL . $fn;
                } else {
                    $error = 'Upload failed. Check permissions.';
                }
            }
        }

        if (empty($error)) {
            if ($edit_id > 0) {
                if ($url) {
                    $db->prepare("UPDATE resources SET title=?, description=?, file_url=?, file_type=?, resource_type=?, class_level=?, subject=? WHERE id=?")
                       ->execute([$title, $description, $url, $ext, $resource_type, $class_level, $subject, $edit_id]);
                } else {
                    $db->prepare("UPDATE resources SET title=?, description=?, resource_type=?, class_level=?, subject=? WHERE id=?")
                       ->execute([$title, $description, $resource_type, $class_level, $subject, $edit_id]);
                }
                $success = 'Resource updated!';
            } else {
                if (!$url) {
                    $error = 'File is required for new resource';
                } else {
                    $db->prepare("INSERT INTO resources (title,description,file_url,file_type,resource_type,class_level,subject) VALUES (?,?,?,?,?,?,?)")
                       ->execute([$title, $description, $url, $ext, $resource_type, $class_level, $subject]);
                    $success = 'Resource uploaded!';
                }
            }
        }
    }
}

$resources = $db->query("SELECT * FROM resources WHERE is_active=1 ORDER BY created_at DESC")->fetchAll();
$typeLabel = ['download'=>'Download','syllabus'=>'Syllabus','study_material'=>'Study Material','assignment'=>'Assignment'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Resources — LBPS Admin</title>
  <link rel="stylesheet" href="style.css"/>
</head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>
    <?php if ($error):   ?><div class="alert alert-error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

    <!-- Upload Form -->
    <div class="card" style="margin-bottom:24px">
      <div class="card-header"><span class="card-title" id="form-title">📤 Upload Resource / File</span></div>
      <div class="card-body">
        <form method="POST" enctype="multipart/form-data" id="resource-form">
          <input type="hidden" name="edit_id" id="edit_id" value="0"/>
          <div class="form-grid form-grid-2" style="margin-bottom:16px">
            <div class="form-group">
              <label>Title</label>
              <input type="text" name="title" id="title" class="form-control" placeholder="e.g. Class 8 Science Syllabus" required/>
            </div>
            <div class="form-group">
              <label>Type</label>
              <select name="resource_type" id="resource_type" class="form-control">
                <option value="download">Download</option>
                <option value="syllabus">Syllabus</option>
                <option value="study_material">Study Material</option>
                <option value="assignment">Assignment</option>
              </select>
            </div>
            <div class="form-group">
              <label>Class / Level</label>
              <select name="class_level" id="class_level" class="form-control">
                <option value="">All Classes</option>
                <option>Pre-Primary</option>
                <option>Class 1</option><option>Class 2</option><option>Class 3</option>
                <option>Class 4</option><option>Class 5</option><option>Class 6</option>
                <option>Class 7</option><option>Class 8</option><option>Class 9</option>
                <option>Class 10</option>
              </select>
            </div>
            <div class="form-group">
              <label>Subject</label>
              <input type="text" name="subject" id="subject" class="form-control" placeholder="e.g. Mathematics"/>
            </div>
          </div>
          <div class="form-group" style="margin-bottom:16px">
            <label>Description</label>
            <input type="text" name="description" id="description" class="form-control" placeholder="Brief description"/>
          </div>
          <div class="form-group" style="margin-bottom:16px">
            <label>File (Optional if editing)</label>
            <input type="file" name="file" id="file" class="form-control" accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"/>
          </div>
          <div style="display:flex;gap:10px">
            <button type="submit" class="btn btn-primary" id="submit-btn">Upload</button>
            <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Resources Table -->
    <div class="card">
      <div class="card-header"><span class="card-title">📚 All Resources (<?= count($resources) ?>)</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Type</th><th>Class</th><th>Subject</th><th>Uploaded</th><th>Actions</th></tr></thead>
          <tbody>
            <?php foreach ($resources as $r): ?>
            <tr>
              <td><a href="<?= htmlspecialchars($r['file_url']) ?>" target="_blank" style="color:#1A3FA8;font-weight:600"><?= htmlspecialchars($r['title']) ?></a></td>
              <td><span class="badge badge-reviewed"><?= $typeLabel[$r['resource_type']] ?? $r['resource_type'] ?></span></td>
              <td><?= htmlspecialchars($r['class_level'] ?: '—') ?></td>
              <td><?= htmlspecialchars($r['subject'] ?: '—') ?></td>
              <td><?= date('d M Y', strtotime($r['created_at'])) ?></td>
              <td>
                <button type="button" class="btn btn-outline btn-sm" onclick="editResource(<?= htmlspecialchars(json_encode($r)) ?>)">Edit</button>
                <form method="POST" style="display:inline" onsubmit="return confirm('Delete?')">
                  <input type="hidden" name="delete_id" value="<?= $r['id'] ?>"/>
                  <button class="btn btn-danger btn-sm">Delete</button>
                </form>
              </td>
            </tr>
            <?php endforeach; ?>
            <?php if (empty($resources)): ?>
            <tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:32px">No resources yet</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</div>
<script>
function editResource(r) {
  document.getElementById('form-title').innerText = '✏️ Edit Resource';
  document.getElementById('edit_id').value = r.id;
  document.getElementById('title').value = r.title;
  document.getElementById('resource_type').value = r.resource_type;
  document.getElementById('class_level').value = r.class_level || '';
  document.getElementById('subject').value = r.subject || '';
  document.getElementById('description').value = r.description || '';
  document.getElementById('submit-btn').innerText = 'Update Resource';
  document.getElementById('cancel-btn').style.display = 'inline-block';
  window.scrollTo(0,0);
}
function resetForm() {
  document.getElementById('form-title').innerText = '📤 Upload Resource / File';
  document.getElementById('edit_id').value = '0';
  document.getElementById('resource-form').reset();
  document.getElementById('submit-btn').innerText = 'Upload';
  document.getElementById('cancel-btn').style.display = 'none';
}
</script>
</body>
</html>
