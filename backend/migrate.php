<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

try {
    $pdo = new PDO(
        "mysql:host=localhost;dbname=u571951609_lbpsdb;charset=utf8mb4",
        "u571951609_lbpsdbuser",
        "ImaaD786.@",
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    // Add name column if it doesn't exist
    $pdo->exec("ALTER TABLE admin_users ADD COLUMN IF NOT EXISTS name VARCHAR(100) NOT NULL DEFAULT 'Admin' AFTER id");
    echo "<p>✅ Added 'name' column to admin_users</p>";

    // Add purpose column if it doesn't exist
    $pdo->exec("ALTER TABLE admin_users ADD COLUMN IF NOT EXISTS purpose VARCHAR(255) NOT NULL DEFAULT 'General Admin' AFTER name");
    echo "<p>✅ Added 'purpose' column to admin_users</p>";

    // Create the first default admin user if the table is empty
    $count = $pdo->query("SELECT COUNT(*) FROM admin_users")->fetchColumn();
    if ($count == 0) {
        $hash = password_hash('lbps@admin2025', PASSWORD_DEFAULT);
        $pdo->exec("INSERT INTO admin_users (name, purpose, username, password_hash) VALUES ('Super Admin', 'System Owner', 'admin', '$hash')");
        echo "<p>✅ Created default admin user</p>";
    }

} catch (PDOException $e) {
    echo "<p>❌ DB Error: " . $e->getMessage() . "</p>";
}
echo "<hr><p>Done. You can delete this file now.</p>";
