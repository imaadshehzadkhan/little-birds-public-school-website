<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();
$success = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['mark_id'])) {
    $db->prepare("UPDATE contact_submissions SET is_read=1 WHERE id=?")->execute([(int)$_POST['mark_id']]);
    $success = 'Marked as read.';
}

$contacts = $db->query("SELECT * FROM contact_submissions ORDER BY submitted_at DESC")->fetchAll();
$unread = $db->query("SELECT COUNT(*) FROM contact_submissions WHERE is_read=0")->fetchColumn();
?>
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><title>Contact Messages — LBPS Admin</title><link rel="stylesheet" href="style.css"/></head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>

    <div class="card">
      <div class="card-header">
        <span class="card-title">✉️ Contact Messages (<?= $unread ?> unread)</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Subject</th><th>Message</th><th>Date</th><th>Status</th></tr></thead>
          <tbody>
            <?php foreach ($contacts as $c): ?>
            <tr style="<?= !$c['is_read'] ? 'background:#fffff5;font-weight:600' : '' ?>">
              <td><?= htmlspecialchars($c['name']) ?></td>
              <td><?= htmlspecialchars($c['email'] ?: '—') ?></td>
              <td><?= htmlspecialchars($c['phone'] ?: '—') ?></td>
              <td><?= htmlspecialchars($c['subject'] ?: '—') ?></td>
              <td style="max-width:250px;white-space:normal"><?= htmlspecialchars(mb_substr($c['message'],0,120)) ?>...</td>
              <td><?= date('d M Y', strtotime($c['submitted_at'])) ?></td>
              <td>
                <?php if (!$c['is_read']): ?>
                <form method="POST" style="display:inline">
                  <input type="hidden" name="mark_id" value="<?= $c['id'] ?>"/>
                  <button class="btn btn-gold btn-sm">Mark Read</button>
                </form>
                <?php else: ?>
                <span class="badge badge-approved">Read</span>
                <?php endif; ?>
              </td>
            </tr>
            <?php endforeach; ?>
            <?php if (empty($contacts)): ?>
            <tr><td colspan="7" style="text-align:center;color:#94a3b8;padding:32px">No messages yet</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
</body>
</html>
