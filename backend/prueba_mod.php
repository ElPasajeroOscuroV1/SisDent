<?php
require_once __DIR__ . '/config/db.php';

$pdo = DB::getConnection();

// Nuevo password para admin y recepcionista
$adminPassword = password_hash("admin123", PASSWORD_DEFAULT);
$recepPassword = password_hash("recep123", PASSWORD_DEFAULT);

// Actualizar tabla
$stmt = $pdo->prepare("UPDATE users SET password = ? WHERE username = ?");
$stmt->execute([$adminPassword, "admin"]);

$stmt = $pdo->prepare("UPDATE users SET password = ? WHERE username = ?");
$stmt->execute([$recepPassword, "recep"]);

echo "Contraseñas actualizadas correctamente.";
