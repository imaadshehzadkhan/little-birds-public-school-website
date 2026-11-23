<?php
$current = basename($_SERVER['PHP_SELF']);
$nav = [
    ['dashboard.php', '📊', 'Dashboard'],
    ['gallery.php',   '🖼️', 'Gallery'],
    ['resources.php', '📚', 'Resources'],
    ['events.php',    '📅', 'Events'],
    ['announcements.php', '📣', 'Announcements'],
    ['careers.php',   '💼', 'Careers'],
    ['applications.php','📋','Applications'],
    ['contacts.php',  '✉️', 'Contact Messages'],
    ['leaderboard.php', '🏆', 'Leaderboard'],
    ['users.php',     '👥', 'Users'],
];
?>
<aside class="sidebar">
  <div class="sidebar-logo">
    <img src="/images/lbpslogo.jpg" alt="" onerror="this.style.display='none'" />
    <div class="sidebar-logo-text">
      LBPS Admin <span>Little Buds Public School</span>
    </div>
  </div>
  <nav class="sidebar-nav">
    <div class="nav-label">Main Menu</div>
    <?php foreach ($nav as $item): ?>
      <a href="<?= $item[0] ?>" class="nav-item <?= $current === $item[0] ? 'active' : '' ?>">
        <span><?= $item[1] ?></span>
        <span><?= $item[2] ?></span>
      </a>
    <?php endforeach; ?>
  </nav>
  <div class="sidebar-footer">
    <a href="logout.php">🚪 Sign Out</a>
  </div>
</aside>
