<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();

$success = $error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $id  = (int)$_POST['delete_id'];
    $row = $db->prepare("SELECT image_url FROM gallery WHERE id=?")->execute([$id]) ? $db->prepare("SELECT image_url FROM gallery WHERE id=?"): null;
    $stmt = $db->prepare("SELECT image_url FROM gallery WHERE id=?");
    $stmt->execute([$id]);
    $row = $stmt->fetch();
    if ($row) {
        $file = __DIR__ . '/..' . $row['image_url'];
        if (file_exists($file)) unlink($file);
        $db->prepare("DELETE FROM gallery WHERE id=?")->execute([$id]);
        $success = 'Image deleted.';
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['title'])) {
    $title    = trim($_POST['title'] ?? '');
    $category = trim($_POST['category'] ?? 'General');
    $edit_id  = (int)($_POST['edit_id'] ?? 0);

    if (empty($title)) {
        $error = 'Title is required';
    } else {
        $url = null;
        if (!empty($_FILES['image']['name'])) {
            $ext     = strtolower(pathinfo($_FILES['image']['name'], PATHINFO_EXTENSION));
            $allowed = ['jpg','jpeg','png','webp'];
            if (!in_array($ext, $allowed)) {
                $error = 'Only JPG, PNG, WEBP allowed';
            } else {
                $fn   = 'gallery_' . time() . '_' . rand(100,999) . '.' . $ext;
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
                    $db->prepare("UPDATE gallery SET title=?, category=?, image_url=? WHERE id=?")
                       ->execute([$title, $category, $url, $edit_id]);
                } else {
                    $db->prepare("UPDATE gallery SET title=?, category=? WHERE id=?")
                       ->execute([$title, $category, $edit_id]);
                }
                $success = 'Image updated successfully!';
            } else {
                if (!$url) {
                    $error = 'Image is required for new photos';
                } else {
                    $db->prepare("INSERT INTO gallery (title,image_url,category) VALUES (?,?,?)")
                       ->execute([$title, $url, $category]);
                    $success = 'Image uploaded successfully!';
                }
            }
        }
    }
}

$images = $db->query("SELECT * FROM gallery WHERE is_active=1 ORDER BY created_at DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>Gallery — LBPS Admin</title>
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
      <div class="card-header"><span class="card-title" id="form-title">📤 Upload New Photo</span></div>
      <div class="card-body">
        <form method="POST" enctype="multipart/form-data" id="gallery-form">
          <input type="hidden" name="edit_id" id="edit_id" value="0"/>
          <div class="form-grid form-grid-2" style="margin-bottom:16px">
            <div class="form-group">
              <label>Photo Title</label>
              <input type="text" name="title" id="title" class="form-control" placeholder="e.g. Annual Sports Day 2025" required/>
            </div>
            <div class="form-group">
              <label>Category</label>
              <select name="category" id="category" class="form-control">
                <option>General</option>
                <option>Sports</option>
                <option>Science Exhibition</option>
                <option>Cultural Events</option>
                <option>Classroom</option>
                <option>Graduation</option>
              </select>
            </div>
          </div>
          <div class="form-group" style="margin-bottom:16px">
            <label>Image File (Optional if editing)</label>
            <input type="file" name="image" id="image" class="form-control" accept="image/*"/>
          </div>
          <div style="display:flex;gap:10px">
            <button type="submit" class="btn btn-primary" id="submit-btn">Upload Photo</button>
            <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Gallery Grid -->
    <div class="card">
      <div class="card-header">
        <span class="card-title">🖼️ All Gallery Photos (<?= count($images) ?>)</span>
      </div>
      <div class="card-body">
        <?php if (empty($images)): ?>
          <p style="text-align:center;color:#94a3b8;padding:40px">No images uploaded yet.</p>
        <?php else: ?>
        <div class="gallery-grid">
          <?php foreach ($images as $img): ?>
          <div class="gallery-item">
            <img src="..<?= htmlspecialchars($img['image_url']) ?>" alt="<?= htmlspecialchars($img['title']) ?>" />
            <div class="overlay" style="display:flex;flex-direction:column;gap:5px;justify-content:center;align-items:center;">
              <button type="button" class="btn btn-primary btn-sm" onclick="editGallery(<?= htmlspecialchars(json_encode($img)) ?>)" style="width:80px">✏️ Edit</button>
              <form method="POST" onsubmit="return confirm('Delete this photo?')">
                <input type="hidden" name="delete_id" value="<?= $img['id'] ?>" />
                <button type="submit" class="btn btn-danger btn-sm" style="width:80px">🗑 Delete</button>
              </form>
            </div>
          </div>
          <?php endforeach; ?>
        </div>
        <?php endif; ?>
      </div>
    </div>

  </div>
</div>
<script>
function editGallery(img) {
  document.getElementById('form-title').innerText = '✏️ Edit Photo';
  document.getElementById('edit_id').value = img.id;
  document.getElementById('title').value = img.title;
  document.getElementById('category').value = img.category;
  document.getElementById('submit-btn').innerText = 'Update Photo';
  document.getElementById('cancel-btn').style.display = 'inline-block';
  window.scrollTo(0,0);
}
function resetForm() {
  document.getElementById('form-title').innerText = '📤 Upload New Photo';
  document.getElementById('edit_id').value = '0';
  document.getElementById('gallery-form').reset();
  document.getElementById('submit-btn').innerText = 'Upload Photo';
  document.getElementById('cancel-btn').style.display = 'none';
}
</script>
</body>
</html>
