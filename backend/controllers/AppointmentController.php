<?php
ini_set('display_errors', '0');  
error_reporting(E_ALL);

// Loggea errores en un archivo
ini_set("log_errors", 1);
ini_set("error_log", __DIR__ . "/../logs/error.log");

require_once __DIR__ . '/../config/db.php';
$pdo = DB::getConnection();
$action = $_GET['action'] ?? '';

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

// Listar todos los pacientes
if ($action === "patients") {
    $stmt = $pdo->query("SELECT id, name, last_name, ci FROM patients ORDER BY name");
    $patients = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(["success" => true, "patients" => $patients]);
    exit;
}

// Listar médicos disponibles con fechas y horas libres
if ($action === "available_doctors") {
    try {
        $date = $_GET['date'] ?? null;

        $query = "
            SELECT d.id, d.name, d.last_name,
                   s.id as shift_id, s.date as shift_date, s.start_hour, s.end_hour
            FROM doctors d
            JOIN doctor_shifts s ON d.id = s.doctor_id
            WHERE 1=1
        ";
        $params = [];

        if ($date) {
            $query .= " AND s.date = ?";
            $params[] = $date;
        }

        $query .= " ORDER BY s.date, s.start_hour";

        $stmt = $pdo->prepare($query);
        $stmt->execute($params);
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);

        $available = [];
        foreach ($results as $row) {
            // Verificar si hay cita ocupando ese turno
            $check = $pdo->prepare("
                SELECT COUNT(*) 
                FROM appointments 
                WHERE doctor_id = ? 
                  AND appointment_date = ? 
                  AND appointment_time >= ? 
                  AND appointment_time < ? 
                  AND status = 'scheduled'
            ");
            $check->execute([$row['id'], $row['shift_date'], $row['start_hour'], $row['end_hour']]);
            $count = $check->fetchColumn();

            if ($count == 0) {
                $available[] = $row;
            }
        }

        echo json_encode(["success" => true, "available" => $available]);
    } catch (Exception $e) {
        error_log("Error en available_doctors: " . $e->getMessage());
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

// Listar todas las citas
if ($action === "list") {
    $stmt = $pdo->query("
        SELECT a.id, a.appointment_date, a.appointment_time, a.status, 
               p.name as patient_name, p.last_name as patient_lastname, p.ci,
               d.name as doctor_name, d.last_name as doctor_lastname
        FROM appointments a
        JOIN patients p ON a.patient_id = p.id
        JOIN doctors d ON a.doctor_id = d.id
        ORDER BY a.appointment_date, a.appointment_time
    ");
    echo json_encode(["success" => true, "appointments" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
    exit;
}

// Registrar nueva cita
if ($action === "register") {
    $data = json_decode(file_get_contents("php://input"), true);

    $patient_id = $data['patient_id'] ?? null;
    $doctor_id  = $data['doctor_id'] ?? null;
    $date       = $data['date'] ?? null;
    $time       = $data['time'] ?? null;

    if (!$patient_id || !$doctor_id || !$date || !$time) {
        echo json_encode(["success" => false, "error" => "Datos incompletos"]);
        exit;
    }

    // Verificar paciente
    $stmt = $pdo->prepare("SELECT id FROM patients WHERE id = ?");
    $stmt->execute([$patient_id]);
    if (!$stmt->fetch()) {
        echo json_encode(["success" => false, "error" => "Paciente no encontrado"]);
        exit;
    }

    // Buscar turno disponible para ese doctor, fecha y hora
    $stmt = $pdo->prepare("
        SELECT id FROM doctor_shifts 
        WHERE doctor_id=? AND date=? AND start_hour <= ? AND end_hour > ?
    ");
    $stmt->execute([$doctor_id, $date, $time, $time]);
    $shift = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$shift) {
        echo json_encode(["success" => false, "error" => "No hay un turno disponible para este horario"]);
        exit;
    }

    $shift_id = $shift['id'];

    // Verificar cita activa existente
    $stmt = $pdo->prepare("
        SELECT * FROM appointments 
        WHERE doctor_id=? AND appointment_date=? AND appointment_time=? AND status='scheduled'
    ");
    $stmt->execute([$doctor_id, $date, $time]);
    if ($stmt->fetch()) {
        echo json_encode(["success" => false, "error" => "Horario ya ocupado"]);
        exit;
    }

    // Registrar cita
    $stmt = $pdo->prepare("
        INSERT INTO appointments (patient_id, doctor_id, shift_id, appointment_date, appointment_time, status) 
        VALUES (?, ?, ?, ?, ?, 'scheduled')
    ");
    $stmt->execute([$patient_id, $doctor_id, $shift_id, $date, $time]);

    echo json_encode(["success" => true, "message" => "Cita registrada correctamente"]);
    exit;
}

// Cancelar cita
if ($action === "cancel") {
    $id = $_GET['id'] ?? null;
    if (!$id) {
        echo json_encode(["success" => false, "error" => "ID de cita requerido"]);
        exit;
    }

    $stmt = $pdo->prepare("UPDATE appointments SET status='canceled' WHERE id=?");
    $stmt->execute([$id]);

    echo json_encode(["success" => true, "message" => "Cita cancelada"]);
    exit;
}

// Modificar cita
if ($action === "update") {
    $data = json_decode(file_get_contents("php://input"), true);

    $id         = $data['id'] ?? null;
    $doctor_id  = $data['doctor_id'] ?? null;
    $date       = $data['date'] ?? null;
    $time       = $data['time'] ?? null;

    if (!$id || !$doctor_id || !$date || !$time) {
        echo json_encode(["success" => false, "error" => "Datos incompletos"]);
        exit;
    }

    // Verificar conflicto
    $stmt = $pdo->prepare("
        SELECT * FROM appointments 
        WHERE doctor_id=? AND appointment_date=? AND appointment_time=? AND status='scheduled' AND id<>?
    ");
    $stmt->execute([$doctor_id, $date, $time, $id]);
    if ($stmt->fetch()) {
        echo json_encode(["success" => false, "error" => "Horario ya ocupado por otra cita"]);
        exit;
    }

    $stmt = $pdo->prepare("
        UPDATE appointments SET doctor_id=?, appointment_date=?, appointment_time=?, status='scheduled' 
        WHERE id=?
    ");
    $stmt->execute([$doctor_id, $date, $time, $id]);

    echo json_encode(["success" => true, "message" => "Cita modificada correctamente"]);
    exit;
}
