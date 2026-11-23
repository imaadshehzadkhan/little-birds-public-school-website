<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();

$success = $error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $id = (int)$_POST['delete_id'];
    $db->prepare("UPDATE events SET is_active=0 WHERE id=?")->execute([$id]);
    $success = 'Event deleted.';
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['title'])) {
    $title       = trim($_POST['title'] ?? '');
    $description = trim($_POST['description'] ?? '');
    $event_date  = trim($_POST['event_date'] ?? '');
    $event_time  = trim($_POST['event_time'] ?? '');
    $location    = trim($_POST['location'] ?? '');
    $edit_id     = (int)($_POST['edit_id'] ?? 0);

    if (empty($title) || empty($event_date)) {
        $error = 'Title and date are required';
    } else {
        $image_url = null;
        if (!empty($_FILES['image']['name'])) {
            $ext = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
            $fn  = 'event_' . time() . '.' . $ext;
            move_uploaded_file($_FILES['image']['tmp_name'], UPLOAD_DIR . $fn);
            $image_url = UPLOAD_URL . $fn;
        }

        if ($edit_id > 0) {
            if ($image_url) {
                $db->prepare("UPDATE events SET title=?, description=?, event_date=?, event_time=?, location=?, image_url=? WHERE id=?")
                   ->execute([$title, $description, $event_date, $event_time, $location, $image_url, $edit_id]);
            } else {
                $db->prepare("UPDATE events SET title=?, description=?, event_date=?, event_time=?, location=? WHERE id=?")
                   ->execute([$title, $description, $event_date, $event_time, $location, $edit_id]);
            }
            $success = 'Event updated!';
        } else {
            $db->prepare("INSERT INTO events (title,description,event_date,event_time,location,image_url) VALUES (?,?,?,?,?,?)")
               ->execute([$title, $description, $event_date, $event_time, $location, $image_url]);
            $success = 'Event added!';
        }
    }
}

$events = $db->query("SELECT * FROM events WHERE is_active=1 ORDER BY event_date DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <title>Events — LBPS Admin</title>
  <link rel="stylesheet" href="style.css"/>
</head>
<body>
<?php include 'partials/sidebar.php'; ?>
<div class="main">
  <?php include 'partials/topbar.php'; ?>
  <div class="content">

    <?php if ($success): ?><div class="alert alert-success"><?= htmlspecialchars($success) ?></div><?php endif; ?>
    <?php if ($error):   ?><div class="alert alert-error"><?= htmlspecialchars($error) ?></div><?php endif; ?>

    <div class="card" style="margin-bottom:24px">
      <div class="card-header"><span class="card-title" id="form-title">➕ Add New Event</span></div>
      <div class="card-body">
        <form method="POST" enctype="multipart/form-data" id="event-form">
          <input type="hidden" name="edit_id" id="edit_id" value="0"/>
          <div class="form-grid form-grid-2" style="margin-bottom:16px">
            <div class="form-group">
              <label>Event Title</label>
              <input type="text" name="title" id="title" class="form-control" required/>
            </div>
            <div class="form-group">
              <label>Event Date</label>
              <input type="date" name="event_date" id="event_date" class="form-control" required/>
            </div>
            <div class="form-group">
              <label>Time</label>
              <input type="text" name="event_time" id="event_time" class="form-control" placeholder="e.g. 10:00 AM"/>
            </div>
            <div class="form-group">
              <label>Location</label>
              <input type="text" name="location" id="location" class="form-control" placeholder="e.g. School Grounds"/>
            </div>
          </div>
          <div class="form-group" style="margin-bottom:16px">
            <label>Description</label>
            <textarea name="description" id="description" class="form-control"></textarea>
          </div>
          <div class="form-group" style="margin-bottom:16px">
            <label>Image (Optional, leave blank to keep current image if editing)</label>
            <input type="file" name="image" id="image" class="form-control" accept="image/*"/>
          </div>
          <div style="display:flex;gap:10px">
            <button type="submit" class="btn btn-primary" id="submit-btn">Add Event</button>
            <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
          </div>
        </form>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">📅 All Events (<?= count($events) ?>)</span></div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Title</th><th>Date</th><th>Time</th><th>Location</th><th>Actions</th></tr></thead>
          <tbody>
            <?php foreach ($events as $ev): ?>
            <tr>
              <td><strong><?= htmlspecialchars($ev['title']) ?></strong></td>
              <td><?= date('d M Y', strtotime($ev['event_date'])) ?></td>
              <td><?= htmlspecialchars($ev['event_time'] ?: '—') ?></td>
              <td><?= htmlspecialchars($ev['location'] ?: '—') ?></td>
              <td>
                <button type="button" class="btn btn-outline btn-sm" onclick="editEvent(<?= htmlspecialchars(json_encode($ev)) ?>)">Edit</button>
                <form method="POST" style="display:inline" onsubmit="return confirm('Delete?')">
                  <input type="hidden" name="delete_id" value="<?= $ev['id'] ?>"/>
                  <button class="btn btn-danger btn-sm">Delete</button>
                </form>
              </td>
            </tr>
            <?php endforeach; ?>
            <?php if (empty($events)): ?>
            <tr><td colspan="5" style="text-align:center;color:#94a3b8;padding:32px">No events yet</td></tr>
            <?php endif; ?>
          </tbody>
        </table>
      </div>
    </div>

  </div>
</div>
<script>
function editEvent(ev) {
  document.getElementById('form-title').innerText = '✏️ Edit Event';
  document.getElementById('edit_id').value = ev.id;
  document.getElementById('title').value = ev.title;
  document.getElementById('event_date').value = ev.event_date;
  document.getElementById('event_time').value = ev.event_time;
  document.getElementById('location').value = ev.location;
  document.getElementById('description').value = ev.description;
  document.getElementById('submit-btn').innerText = 'Update Event';
  document.getElementById('cancel-btn').style.display = 'inline-block';
  window.scrollTo(0,0);
}
function resetForm() {
  document.getElementById('form-title').innerText = '➕ Add New Event';
  document.getElementById('edit_id').value = '0';
  document.getElementById('event-form').reset();
  document.getElementById('submit-btn').innerText = 'Add Event';
  document.getElementById('cancel-btn').style.display = 'none';
}
</script>
</body>
</html>
