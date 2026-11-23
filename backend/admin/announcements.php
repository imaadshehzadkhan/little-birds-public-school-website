<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();
$success = $error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $db->prepare("UPDATE announcements SET is_active=0 WHERE id=?")->execute([(int)$_POST['delete_id']]);
    $success = 'Announcement deleted.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['title'])) {
    $title      = trim($_POST['title'] ?? '');
    $content    = trim($_POST['content'] ?? '');
    $is_urgent  = (int)($_POST['is_urgent'] ?? 0);
    $expires_at = trim($_POST['expires_at'] ?? '') ?: null;
    $edit_id    = (int)($_POST['edit_id'] ?? 0);

    if (empty($title) || empty($content)) {
        $error = 'Title and content are required';
    } else {
        if ($edit_id > 0) {
            $db->prepare("UPDATE announcements SET title=?, content=?, is_urgent=?, expires_at=? WHERE id=?")
               ->execute([$title, $content, $is_urgent, $expires_at, $edit_id]);
            $success = 'Announcement updated!';
        } else {
            $db->prepare("INSERT INTO announcements (title,content,is_urgent,expires_at) VALUES (?,?,?,?)")
               ->execute([$title, $content, $is_urgent, $expires_at]);
            $success = 'Announcement published!';
        }
    }
}

$list = $db->query("SELECT * FROM announcements ORDER BY created_at DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><title>Announcements — LBPS Admin</title><link rel="stylesheet" href="style.css"/></head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>
    <?php if ($error):   ?><div class="alert alert-error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

    <div class="card" style="margin-bottom:24px">
      <div class="card-header"><span class="card-title" id="form-title">➕ Add Announcement</span></div>
      <div class="card-body">
        <form method="POST" id="announce-form">
          <input type="hidden" name="edit_id" id="edit_id" value="0"/>
          <div class="form-grid" style="margin-bottom:16px">
            <div class="form-group">
              <label>Title</label>
              <input type="text" name="title" id="title" class="form-control" required/>
            </div>
            <div class="form-group">
              <label>Content</label>
              <textarea name="content" id="content" class="form-control" required></textarea>
            </div>
          </div>
          <div class="form-grid form-grid-2" style="margin-bottom:16px">
            <div class="form-group">
              <label>Expiry Date (Optional)</label>
              <input type="date" name="expires_at" id="expires_at" class="form-control"/>
            </div>
            <div class="form-group" style="display:flex;align-items:flex-end;gap:10px;padding-bottom:2px">
              <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#64748b;text-transform:none;letter-spacing:0">
                <input type="checkbox" name="is_urgent" id="is_urgent" value="1" style="width:16px;height:16px"/>
                Mark as Urgent (shown with red badge)
              </label>
            </div>
          </div>
          <div style="display:flex;gap:10px">
            <button type="submit" class="btn btn-primary" id="submit-btn">Publish</button>
            <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
          </div>
        </form>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">📣 All Announcements</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Urgent</th><th>Expires</th><th>Published</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            <?php foreach ($list as $a): ?>
            <tr>
              <td><strong><?= htmlspecialchars($a['title']) ?></strong><br><small style="color:#94a3b8"><?= htmlspecialchars(mb_substr($a['content'],0,60)) ?>...</small></td>
              <td><?= $a['is_urgent'] ? '<span class="badge badge-urgent">Urgent</span>' : '—' ?></td>
              <td><?= $a['expires_at'] ? date('d M Y', strtotime($a['expires_at'])) : '∞' ?></td>
              <td><?= date('d M Y', strtotime($a['created_at'])) ?></td>
              <td><?= $a['is_active'] ? '<span class="badge badge-approved">Active</span>' : '<span class="badge badge-rejected">Hidden</span>' ?></td>
              <td>
                <button type="button" class="btn btn-outline btn-sm" onclick="editAnnouncement(<?= htmlspecialchars(json_encode($a)) ?>)">Edit</button>
                <form method="POST" style="display:inline" onsubmit="return confirm('Delete?')">
                  <input type="hidden" name="delete_id" value="<?= $a['id'] ?>"/>
                  <button class="btn btn-danger btn-sm">Delete</button>
                </form>
              </td>
            </tr>
            <?php endforeach; ?>
            <?php if (empty($list)): ?>
            <tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:32px">No announcements yet</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
<script>
function editAnnouncement(a) {
  document.getElementById('form-title').innerText = '✏️ Edit Announcement';
  document.getElementById('edit_id').value = a.id;
  document.getElementById('title').value = a.title;
  document.getElementById('content').value = a.content;
  document.getElementById('expires_at').value = a.expires_at || '';
  document.getElementById('is_urgent').checked = (a.is_urgent == 1);
  document.getElementById('submit-btn').innerText = 'Update Announcement';
  document.getElementById('cancel-btn').style.display = 'inline-block';
  window.scrollTo(0,0);
}
function resetForm() {
  document.getElementById('form-title').innerText = '➕ Add Announcement';
  document.getElementById('edit_id').value = '0';
  document.getElementById('announce-form').reset();
  document.getElementById('submit-btn').innerText = 'Publish';
  document.getElementById('cancel-btn').style.display = 'none';
}
</script>
</body>
</html>
