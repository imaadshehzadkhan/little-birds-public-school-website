<?php
$titles = [
    'dashboard.php'      => 'Dashboard',
    'gallery.php'        => 'Gallery Management',
    'resources.php'      => 'Resources & Downloads',
    'events.php'         => 'Events & News',
    'announcements.php'  => 'Announcements',
    'careers.php'        => 'Careers / Job Postings',
    'applications.php'   => 'Admission Applications',
    'contacts.php'       => 'Contact Messages',
];
$page  = basename($_SERVER['PHP_SELF']);
$title = $titles[$page] ?? 'Admin Panel';
$admin = $_SESSION['admin_username'] ?? 'Admin';
?>
<div class="topbar">
  <div class="topbar-title"><?= $title ?></div>
  <div class="topbar-user">
    <span style="font-size:13px;color:#64748b">Welcome, <strong><?= htmlspecialchars($admin) ?></strong></span>
    <div class="topbar-avatar"><?= strtoupper(substr($admin, 0, 1)) ?></div>
  </div>
</div>
