<?php
ini_set('display_errors', '0');
error_reporting(E_ALL);
ini_set("log_errors", 1);
ini_set("error_log", __DIR__ . "/../logs/error.log");
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . '/../config/db.php';
$pdo = DB::getConnection();

$action = $_GET['action'] ?? '';

/**
 * LISTAR TURNOS DE UN MÉDICO
 */
if ($action === 'list') {
    $doctor_id = $_GET['doctor_id'] ?? null;
    if (!$doctor_id) {
        echo json_encode(["success" => false, "error" => "doctor_id requerido"]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("SELECT * FROM doctor_shifts WHERE doctor_id = :doctor_id ORDER BY date, start_hour");
        $stmt->execute([':doctor_id' => $doctor_id]);
        echo json_encode(["success" => true, "shifts" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

/**
 * REGISTRAR NUEVO TURNO
 */
if ($action === 'add') {
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data['doctor_id']) || empty($data['date']) || empty($data['start_hour']) || empty($data['end_hour'])) {
        echo json_encode(["success" => false, "error" => "Datos incompletos"]);
        exit;
    }

    // Verificar permisos/vacaciones
    $stmt = $pdo->prepare("SELECT * FROM doctor_vacations 
                           WHERE doctor_id = :doctor_id 
                             AND status = 'active' 
                             AND :date BETWEEN start_date AND end_date");
    $stmt->execute([
        ':doctor_id' => $data['doctor_id'],
        ':date' => $data['date']
    ]);

    if ($stmt->rowCount() > 0) {
        echo json_encode(["success" => false, "error" => "El médico tiene permiso o vacaciones ese día"]);
        exit;
    }

    // Verificar conflictos de horario
    $stmt = $pdo->prepare("SELECT * FROM doctor_shifts 
                           WHERE doctor_id = :doctor_id 
                             AND date = :date 
                             AND ((start_hour < :end_hour AND end_hour > :start_hour))");
    $stmt->execute([
        ':doctor_id' => $data['doctor_id'],
        ':date' => $data['date'],
        ':start_hour' => $data['start_hour'],
        ':end_hour' => $data['end_hour']
    ]);

    if ($stmt->rowCount() > 0) {
        echo json_encode(["success" => false, "error" => "El horario ya está ocupado"]);
        exit;
    }

    // Insertar turno
    $stmt = $pdo->prepare("INSERT INTO doctor_shifts (doctor_id, date, start_hour, end_hour, notes)
                           VALUES (:doctor_id, :date, :start_hour, :end_hour, :notes)");
    try {
        $stmt->execute([
            ':doctor_id' => $data['doctor_id'],
            ':date' => $data['date'],
            ':start_hour' => $data['start_hour'],
            ':end_hour' => $data['end_hour'],
            ':notes' => $data['notes'] ?? ''
        ]);
        echo json_encode(["success" => true]);
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}
