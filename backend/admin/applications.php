<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();
$success = '';

// Update status
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['app_id'])) {
    $id     = (int)$_POST['app_id'];
    $status = $_POST['status'] ?? 'Pending';
    $notes  = trim($_POST['notes'] ?? '');
    $db->prepare("UPDATE admission_applications SET status=?, notes=? WHERE id=?")->execute([$status, $notes, $id]);
    $success = 'Application status updated.';
}

$filter = $_GET['status'] ?? 'all';
if ($filter !== 'all') {
    $stmt = $db->prepare("SELECT * FROM admission_applications WHERE status=? ORDER BY submitted_at DESC");
    $stmt->execute([$filter]);
} else {
    $stmt = $db->query("SELECT * FROM admission_applications ORDER BY submitted_at DESC");
}
$applications = $stmt->fetchAll();
$counts = $db->query("SELECT status, COUNT(*) as cnt FROM admission_applications GROUP BY status")->fetchAll(PDO::FETCH_KEY_PAIR);
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><title>Applications — LBPS Admin</title><link rel="stylesheet" href="style.css"/></head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>

    <!-- Filters -->
    <div style="display:flex;gap:10px;margin-bottom:24px;flex-wrap:wrap">
      <?php
      $statuses = ['all'=>'All','Pending'=>'Pending','Reviewed'=>'Reviewed','Approved'=>'Approved','Rejected'=>'Rejected'];
      foreach ($statuses as $k => $v):
        $active = $filter === $k ? 'btn-primary' : 'btn-outline';
        $cnt = $k === 'all' ? array_sum($counts) : ($counts[$k] ?? 0);
      ?>
      <a href="?status=<?= $k ?>" class="btn <?= $active ?>"><?= $v ?> (<?= $cnt ?>)</a>
      <?php endforeach; ?>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">📋 Admission Applications (<?= count($applications) ?>)</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>#</th><th>Student</th><th>Class</th><th>Father</th><th>Phone</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            <?php foreach ($applications as $a): ?>
            <tr>
              <td style="color:#94a3b8;font-size:12px">#<?= $a['id'] ?></td>
              <td><strong><?= htmlspecialchars($a['student_name']) ?></strong><br><small style="color:#94a3b8"><?= htmlspecialchars($a['email']) ?></small></td>
              <td><?= htmlspecialchars($a['class_applying']) ?></td>
              <td><?= htmlspecialchars($a['father_name'] ?: '—') ?></td>
              <td><?= htmlspecialchars($a['phone']) ?></td>
              <td><span class="badge badge-<?= strtolower($a['status']) ?>"><?= $a['status'] ?></span></td>
              <td><?= date('d M Y', strtotime($a['submitted_at'])) ?></td>
              <td>
                <button class="btn btn-outline btn-sm" onclick="openModal(<?= htmlspecialchars(json_encode($a)) ?>)">Update</button>
              </td>
            </tr>
            <?php endforeach; ?>
            <?php if (empty($applications)): ?>
            <tr><td colspan="8" style="text-align:center;color:#94a3b8;padding:32px">No applications found</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>

<!-- Status Update Modal -->
<div id="modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:999;display:flex;align-items:center;justify-content:center">
  <div style="background:#fff;border-radius:16px;width:100%;max-width:480px;padding:32px;box-shadow:0 20px 60px rgba(0,0,0,.3)">
    <h3 style="font-size:16px;font-weight:800;margin-bottom:20px">Update Application Status</h3>
    <form method="POST">
      <input type="hidden" name="app_id" id="modal_id"/>
      <p id="modal_student" style="font-size:14px;margin-bottom:16px;color:#64748b"></p>
      <div class="form-group" style="margin-bottom:16px">
        <label>Status</label>
        <select name="status" id="modal_status" class="form-control">
          <option>Pending</option><option>Reviewed</option><option>Approved</option><option>Rejected</option>
        </select>
      </div>
      <div class="form-group" style="margin-bottom:20px">
        <label>Notes</label>
        <textarea name="notes" id="modal_notes" class="form-control" rows="3"></textarea>
      </div>
      <div style="display:flex;gap:10px">
        <button type="submit" class="btn btn-primary">Save</button>
        <button type="button" class="btn btn-outline" onclick="document.getElementById('modal').style.display='none'">Cancel</button>
      </div>
    </form>
  </div>
</div>

<script>
function openModal(app) {
  document.getElementById('modal').style.display = 'flex';
  document.getElementById('modal_id').value      = app.id;
  document.getElementById('modal_status').value  = app.status;
  document.getElementById('modal_notes').value   = app.notes || '';
  document.getElementById('modal_student').textContent = 
    'Student: ' + app.student_name + ' | Class: ' + app.class_applying + ' | Phone: ' + app.phone;
}
</script>
</body>
</html>
