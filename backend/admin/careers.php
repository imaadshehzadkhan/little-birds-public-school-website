<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();
$success = $error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $db->prepare("UPDATE careers SET is_active=0 WHERE id=?")->execute([(int)$_POST['delete_id']]);
    $success = 'Job posting removed.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['title'])) {
    $title        = trim($_POST['title'] ?? '');
    $department   = trim($_POST['department'] ?? '');
    $job_type     = trim($_POST['job_type'] ?? 'Full-Time');
    $description  = trim($_POST['description'] ?? '');
    $requirements = trim($_POST['requirements'] ?? '');
    $last_date    = trim($_POST['last_date'] ?? '') ?: null;
    $edit_id      = (int)($_POST['edit_id'] ?? 0);

    if (empty($title) || empty($description)) {
        $error = 'Title and description are required';
    } else {
        if ($edit_id > 0) {
            $db->prepare("UPDATE careers SET title=?, department=?, job_type=?, description=?, requirements=?, last_date=? WHERE id=?")
               ->execute([$title, $department, $job_type, $description, $requirements, $last_date, $edit_id]);
            $success = 'Job posting updated!';
        } else {
            $db->prepare("INSERT INTO careers (title,department,job_type,description,requirements,last_date) VALUES (?,?,?,?,?,?)")
               ->execute([$title, $department, $job_type, $description, $requirements, $last_date]);
            $success = 'Job posting published!';
        }
    }
}

$jobs = $db->query("SELECT * FROM careers WHERE is_active=1 ORDER BY created_at DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><title>Careers — LBPS Admin</title><link rel="stylesheet" href="style.css"/></head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>
    <?php if ($error):   ?><div class="alert alert-error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

    <div class="card" style="margin-bottom:24px">
      <div class="card-header"><span class="card-title" id="form-title">➕ Add Job Posting</span></div>
      <div class="card-body">
        <form method="POST" id="career-form">
          <input type="hidden" name="edit_id" id="edit_id" value="0"/>
          <div class="form-grid form-grid-2" style="margin-bottom:16px">
            <div class="form-group">
              <label>Job Title</label>
              <input type="text" name="title" id="title" class="form-control" placeholder="e.g. Mathematics Teacher" required/>
            </div>
            <div class="form-group">
              <label>Department</label>
              <input type="text" name="department" id="department" class="form-control" placeholder="e.g. Teaching Staff"/>
            </div>
            <div class="form-group">
              <label>Job Type</label>
              <select name="job_type" id="job_type" class="form-control">
                <option>Full-Time</option><option>Part-Time</option><option>Contract</option>
              </select>
            </div>
            <div class="form-group">
              <label>Last Date to Apply</label>
              <input type="date" name="last_date" id="last_date" class="form-control"/>
            </div>
          </div>
          <div class="form-grid" style="margin-bottom:16px">
            <div class="form-group">
              <label>Job Description</label>
              <textarea name="description" id="description" class="form-control" required></textarea>
            </div>
            <div class="form-group">
              <label>Requirements / Qualifications</label>
              <textarea name="requirements" id="requirements" class="form-control"></textarea>
            </div>
          </div>
          <div style="display:flex;gap:10px">
            <button type="submit" class="btn btn-primary" id="submit-btn">Publish Job</button>
            <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
          </div>
        </form>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">💼 Active Job Postings (<?= count($jobs) ?>)</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Department</th><th>Type</th><th>Last Date</th><th>Posted</th><th>Actions</th></tr></thead>
          <tbody>
            <?php foreach ($jobs as $j): ?>
            <tr>
              <td><strong><?= htmlspecialchars($j['title']) ?></strong></td>
              <td><?= htmlspecialchars($j['department'] ?: '—') ?></td>
              <td><span class="badge badge-reviewed"><?= htmlspecialchars($j['job_type']) ?></span></td>
              <td><?= $j['last_date'] ? date('d M Y', strtotime($j['last_date'])) : '∞' ?></td>
              <td><?= date('d M Y', strtotime($j['created_at'])) ?></td>
              <td>
                <button type="button" class="btn btn-outline btn-sm" onclick="editJob(<?= htmlspecialchars(json_encode($j)) ?>)">Edit</button>
                <form method="POST" style="display:inline" onsubmit="return confirm('Remove this job?')">
                  <input type="hidden" name="delete_id" value="<?= $j['id'] ?>"/>
                  <button class="btn btn-danger btn-sm">Remove</button>
                </form>
              </td>
            </tr>
            <?php endforeach; ?>
            <?php if (empty($jobs)): ?>
            <tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:32px">No job postings yet</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
<script>
function editJob(j) {
  document.getElementById('form-title').innerText = '✏️ Edit Job Posting';
  document.getElementById('edit_id').value = j.id;
  document.getElementById('title').value = j.title;
  document.getElementById('department').value = j.department || '';
  document.getElementById('job_type').value = j.job_type;
  document.getElementById('description').value = j.description;
  document.getElementById('requirements').value = j.requirements || '';
  document.getElementById('last_date').value = j.last_date || '';
  document.getElementById('submit-btn').innerText = 'Update Job';
  document.getElementById('cancel-btn').style.display = 'inline-block';
  window.scrollTo(0,0);
}
function resetForm() {
  document.getElementById('form-title').innerText = '➕ Add Job Posting';
  document.getElementById('edit_id').value = '0';
  document.getElementById('career-form').reset();
  document.getElementById('submit-btn').innerText = 'Publish Job';
  document.getElementById('cancel-btn').style.display = 'none';
}
</script>
</body>
</html>
