<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();

// Counts for stat cards
$counts = [
    'gallery'       => $db->query("SELECT COUNT(*) FROM gallery WHERE is_active=1")->fetchColumn(),
    'applications'  => $db->query("SELECT COUNT(*) FROM admission_applications WHERE status='Pending'")->fetchColumn(),
    'contacts'      => $db->query("SELECT COUNT(*) FROM contact_submissions WHERE is_read=0")->fetchColumn(),
    'events'        => $db->query("SELECT COUNT(*) FROM events WHERE is_active=1")->fetchColumn(),
    'resources'     => $db->query("SELECT COUNT(*) FROM resources WHERE is_active=1")->fetchColumn(),
    'careers'       => $db->query("SELECT COUNT(*) FROM careers WHERE is_active=1")->fetchColumn(),
];

// Recent applications
$recentApps = $db->query("SELECT * FROM admission_applications ORDER BY submitted_at DESC LIMIT 5")->fetchAll();
// Recent contacts
$recentContacts = $db->query("SELECT * FROM contact_submissions ORDER BY submitted_at DESC LIMIT 5")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Dashboard — LBPS Admin</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <!-- Stats Grid -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background:#eff4ff">📋</div>
        <div><div class="stat-label">Pending Applications</div><div class="stat-value" style="color:#1A3FA8"><?= $counts['applications'] ?></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#fef9ec">✉️</div>
        <div><div class="stat-label">Unread Messages</div><div class="stat-value" style="color:#F5A623"><?= $counts['contacts'] ?></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#f0fdf4">🖼️</div>
        <div><div class="stat-label">Gallery Photos</div><div class="stat-value" style="color:#16a34a"><?= $counts['gallery'] ?></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#fdf2f8">📅</div>
        <div><div class="stat-label">Active Events</div><div class="stat-value" style="color:#9333ea"><?= $counts['events'] ?></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#fff1f2">📚</div>
        <div><div class="stat-label">Resources</div><div class="stat-value" style="color:#e11d48"><?= $counts['resources'] ?></div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon" style="background:#f0fdfa">💼</div>
        <div><div class="stat-label">Active Jobs</div><div class="stat-value" style="color:#0891b2"><?= $counts['careers'] ?></div></div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">

      <!-- Recent Applications -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">Recent Admission Applications</span>
          <a href="applications.php" class="btn btn-outline btn-sm">View All</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Student</th><th>Class</th><th>Date</th><th>Status</th></tr></thead>
            <tbody>
              <?php foreach ($recentApps as $app): ?>
              <tr>
                <td><strong><?= htmlspecialchars($app['student_name']) ?></strong><br><small style="color:#94a3b8"><?= htmlspecialchars($app['phone']) ?></small></td>
                <td><?= htmlspecialchars($app['class_applying']) ?></td>
                <td><?= date('d M Y', strtotime($app['submitted_at'])) ?></td>
                <td><span class="badge badge-<?= strtolower($app['status']) ?>"><?= $app['status'] ?></span></td>
              </tr>
              <?php endforeach; ?>
              <?php if (empty($recentApps)): ?>
              <tr><td colspan="4" style="text-align:center;color:#94a3b8;padding:32px">No applications yet</td></tr>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Recent Contact Messages -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">Recent Contact Messages</span>
          <a href="contacts.php" class="btn btn-outline btn-sm">View All</a>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>From</th><th>Subject</th><th>Date</th></tr></thead>
            <tbody>
              <?php foreach ($recentContacts as $msg): ?>
              <tr style="<?= !$msg['is_read'] ? 'font-weight:700' : '' ?>">
                <td><?= htmlspecialchars($msg['name']) ?><br><small style="color:#94a3b8"><?= htmlspecialchars($msg['email']) ?></small></td>
                <td><?= htmlspecialchars($msg['subject'] ?: '—') ?></td>
                <td><?= date('d M', strtotime($msg['submitted_at'])) ?></td>
              </tr>
              <?php endforeach; ?>
              <?php if (empty($recentContacts)): ?>
              <tr><td colspan="3" style="text-align:center;color:#94a3b8;padding:32px">No messages yet</td></tr>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </div>
</div>
</body>
</html>
