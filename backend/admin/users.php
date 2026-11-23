<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../auth/session.php';
requireLogin();
$db = getDB();

$success = $error = '';

// Delete user
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $id = (int)$_POST['delete_id'];
    
    // Prevent deleting the only user
    $count = $db->query("SELECT COUNT(*) FROM admin_users")->fetchColumn();
    
    if ($count <= 1) {
        $error = 'Cannot delete the only admin user.';
    } else {
        // Prevent deleting oneself (optional but good practice)
        $currentUser = $_SESSION['admin_username'] ?? '';
        $stmt = $db->prepare("SELECT username FROM admin_users WHERE id=?");
        $stmt->execute([$id]);
        $row = $stmt->fetch();
        
        if ($row && $row['username'] === $currentUser) {
            $error = 'You cannot delete your own account.';
        } else {
            $db->prepare("DELETE FROM admin_users WHERE id=?")->execute([$id]);
            $success = 'User deleted.';
        }
    }
}

// Add / Edit user
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['username'])) {
    $name = trim($_POST['name'] ?? '');
    $purpose = trim($_POST['purpose'] ?? '');
    $username = trim($_POST['username'] ?? '');
    $password = trim($_POST['password'] ?? '');
    $edit_id = (int)($_POST['edit_id'] ?? 0);

    if (empty($name) || empty($purpose) || empty($username)) {
        $error = 'Name, Purpose, and Username are required.';
    } else {
        if ($edit_id > 0) {
            // Update
            if (empty($password)) {
                // Update without changing password
                $stmt = $db->prepare("UPDATE admin_users SET name=?, purpose=?, username=? WHERE id=?");
                $stmt->execute([$name, $purpose, $username, $edit_id]);
                $success = 'User updated successfully.';
            } else {
                // Update with new password
                $hash = password_hash($password, PASSWORD_DEFAULT);
                $stmt = $db->prepare("UPDATE admin_users SET name=?, purpose=?, username=?, password_hash=? WHERE id=?");
                $stmt->execute([$name, $purpose, $username, $hash, $edit_id]);
                $success = 'User and password updated successfully.';
            }
        } else {
            // Create
            if (empty($password)) {
                $error = 'Password is required for new users.';
            } else {
                try {
                    $hash = password_hash($password, PASSWORD_DEFAULT);
                    $stmt = $db->prepare("INSERT INTO admin_users (name, purpose, username, password_hash) VALUES (?, ?, ?, ?)");
                    $stmt->execute([$name, $purpose, $username, $hash]);
                    $success = 'New user created successfully.';
                } catch (PDOException $e) {
                    if ($e->getCode() == 23000) { // Integrity constraint violation (duplicate entry)
                        $error = 'Username already exists.';
                    } else {
                        $error = 'Database error: ' . $e->getMessage();
                    }
                }
            }
        }
    }
}

$users = $db->query("SELECT * FROM admin_users ORDER BY id DESC")->fetchAll();
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Admin Users — LBPS</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <?php include 'partials/sidebar.php'; ?>
  <div class="main">
    <?php include 'partials/topbar.php'; ?>
    <div class="content">
      
      <div class="header">
        <h1 class="page-title">👥 Admin Users</h1>
      </div>

      <?php if ($success): ?>
        <div class="alert alert-success"><?= htmlspecialchars($success) ?></div>
      <?php endif; ?>
      <?php if ($error): ?>
        <div class="alert alert-error"><?= htmlspecialchars($error) ?></div>
      <?php endif; ?>

      <div class="card" style="margin-bottom:24px">
        <div class="card-header">
          <span class="card-title" id="form-title">➕ Add New User</span>
        </div>
        <div class="card-body">
          <form method="POST" action="users.php" id="user-form">
            <input type="hidden" name="edit_id" id="edit_id" value="0" />
            
            <div style="display:flex;gap:16px;margin-bottom:16px;flex-wrap:wrap">
              <div class="form-group" style="flex:1;min-width:200px">
                <label>Full Name</label>
                <input type="text" name="name" id="name" class="form-control" placeholder="e.g. John Doe" required />
              </div>
              <div class="form-group" style="flex:1;min-width:200px">
                <label>Role / Purpose</label>
                <input type="text" name="purpose" id="purpose" class="form-control" placeholder="e.g. Principal, IT Admin" required />
              </div>
            </div>
            
            <div style="display:flex;gap:16px;margin-bottom:16px;flex-wrap:wrap">
              <div class="form-group" style="flex:1;min-width:200px">
                <label>Username</label>
                <input type="text" name="username" id="username" class="form-control" required />
              </div>
              <div class="form-group" style="flex:1;min-width:200px">
                <label>Password <small style="font-weight:normal;color:#64748b">(Leave blank to keep existing if editing)</small></label>
                <input type="password" name="password" id="password" class="form-control" />
              </div>
            </div>
            
            <div style="display:flex;gap:10px">
              <button type="submit" class="btn btn-primary" id="submit-btn">Add User</button>
              <button type="button" class="btn btn-outline" style="display:none" id="cancel-btn" onclick="resetForm()">Cancel Edit</button>
            </div>
          </form>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">👥 All Users (<?= count($users) ?>)</span>
        </div>
        <div class="table-responsive">
          <table class="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Purpose / Role</th>
                <th>Username</th>
                <th style="width:150px">Actions</th>
              </tr>
            </thead>
            <tbody>
              <?php if (empty($users)): ?>
                <tr><td colspan="5" style="text-align:center;color:#94a3b8">No users found.</td></tr>
              <?php else: ?>
                <?php foreach ($users as $row): ?>
                <tr>
                  <td>#<?= $row['id'] ?></td>
                  <td style="font-weight:600;color:#0f172a"><?= htmlspecialchars($row['name'] ?? 'Admin') ?></td>
                  <td><span style="background:#e2e8f0;padding:2px 8px;border-radius:12px;font-size:12px;color:#475569"><?= htmlspecialchars($row['purpose'] ?? 'System Owner') ?></span></td>
                  <td><?= htmlspecialchars($row['username']) ?></td>
                  <td style="display:flex;gap:8px">
                    <button class="btn btn-primary btn-sm" onclick="editUser(<?= htmlspecialchars(json_encode($row)) ?>)">Edit</button>
                    <form method="POST" onsubmit="return confirm('Delete this user?')">
                      <input type="hidden" name="delete_id" value="<?= $row['id'] ?>" />
                      <button type="submit" class="btn btn-danger btn-sm">Del</button>
                    </form>
                  </td>
                </tr>
                <?php endforeach; ?>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  </div>

  <script>
    function editUser(user) {
      document.getElementById('form-title').innerText = '✏️ Edit User';
      document.getElementById('edit_id').value = user.id;
      document.getElementById('name').value = user.name || 'Admin';
      document.getElementById('purpose').value = user.purpose || 'System Owner';
      document.getElementById('username').value = user.username;
      document.getElementById('password').value = '';
      
      document.getElementById('submit-btn').innerText = 'Save Changes';
      document.getElementById('cancel-btn').style.display = 'inline-flex';
      
      document.getElementById('user-form').scrollIntoView({ behavior: 'smooth' });
    }

    function resetForm() {
      document.getElementById('form-title').innerText = '➕ Add New User';
      document.getElementById('edit_id').value = '0';
      document.getElementById('user-form').reset();
      
      document.getElementById('submit-btn').innerText = 'Add User';
      document.getElementById('cancel-btn').style.display = 'none';
    }
  </script>
</body>
</html>
