<?php
 // tu conexión PDO o MySQLi


// Mostrar errores en pantalla (solo en desarrollo)
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require 'config/db.php'; // archivo de conexión con PDO

try {
    // Obtener conexión usando la clase DB
    $pdo = DB::getConnection();

    $usuarios = [
        ['username' => 'adm', 'password' => 'admin123', 'role' => 'admin'],
        
    ];

    foreach ($usuarios as $u) {
        $hashed = password_hash($u['password'], PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT IGNORE INTO users (username, password, role) VALUES (?, ?, ?)");
        $stmt->execute([$u['username'], $hashed, $u['role']]);
    }

    echo "✅ Usuarios creados correctamente.";
} catch (PDOException $e) {
    echo "❌ Error: " . $e->getMessage();
}