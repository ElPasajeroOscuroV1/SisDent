<?php
ini_set('display_errors', 0);  
error_reporting(E_ALL);

ini_set("log_errors", 1);
ini_set("error_log", __DIR__ . "/../logs/error_doc.log");

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

require_once __DIR__ . '/../config/db.php';
$pdo = DB::getConnection();

$action = $_GET['action'] ?? '';

/**
 * REGISTRAR MÉDICO
 */
if ($action === 'register') {
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data['name']) || empty($data['last_name']) || empty($data['ci'])) {
        echo json_encode(["success" => false, "error" => "Datos incompletos"]);
        exit;
    }

    // Verificar duplicado por CI
    $stmt = $pdo->prepare("SELECT id FROM doctors WHERE ci = :ci");
    $stmt->execute([':ci' => $data['ci']]);
    if ($stmt->rowCount() > 0) {
        echo json_encode(["success" => false, "error" => "Ya existe un médico con ese CI"]);
        exit;
    }

    $sql = "INSERT INTO doctors (name, last_name, specialty, phone, email, ci, address) 
            VALUES (:name, :last_name, :specialty, :phone, :email, :ci, :address)";
    $stmt = $pdo->prepare($sql);

    try {
        $stmt->execute([
            ':name'      => $data['name'],
            ':last_name' => $data['last_name'],
            ':specialty' => $data['specialty'] ?? '',
            ':phone'     => $data['phone'] ?? '',
            ':email'     => $data['email'] ?? '',
            ':ci'        => $data['ci'],
            ':address'   => $data['address'] ?? ''
        ]);
        echo json_encode(["success" => true]);
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

/**
 * ACTUALIZAR MÉDICO
 */
if ($action === 'update') {
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data['id']) || empty($data['name']) || empty($data['last_name']) || empty($data['ci'])) {
        echo json_encode(["success" => false, "error" => "Datos incompletos"]);
        exit;
    }

    $sql = "UPDATE doctors 
            SET name=:name, last_name=:last_name, specialty=:specialty, 
                phone=:phone, email=:email, ci=:ci, address=:address 
            WHERE id=:id";
    $stmt = $pdo->prepare($sql);

    try {
        $ok = $stmt->execute([
            ':id'        => $data['id'],
            ':name'      => $data['name'],
            ':last_name' => $data['last_name'],
            ':specialty' => $data['specialty'] ?? '',
            ':phone'     => $data['phone'] ?? '',
            ':email'     => $data['email'] ?? '',
            ':ci'        => $data['ci'],
            ':address'   => $data['address'] ?? ''
        ]);
        echo json_encode(["success" => $ok]);
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

/**
 * LISTAR TODOS LOS MÉDICOS
 */
if ($action === 'list') {
    try {
        $stmt = $pdo->query("SELECT * FROM doctors ORDER BY last_name, name");
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

/**
 * BUSCAR MÉDICOS
 */
if ($action === 'search') {
    $query = $_GET['query'] ?? '';
    try {
        $stmt = $pdo->prepare("SELECT * FROM doctors 
                               WHERE last_name LIKE :query OR ci LIKE :query OR specialty LIKE :query
                               ORDER BY last_name, name");
        $stmt->execute([':query' => "%$query%"]);
        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

/**
 * REGISTRAR / ACTUALIZAR VACACIONES / PERMISOS
 */
if ($action === 'vacation') {
    $data = json_decode(file_get_contents("php://input"), true);

    if (empty($data['doctor_id']) || empty($data['start_date']) || empty($data['end_date'])) {
        echo json_encode(["success" => false, "error" => "Datos incompletos"]);
        exit;
    }

    // Si viene un ID => actualizar
    if (!empty($data['id'])) {
        $sql = "UPDATE doctor_vacations 
                SET start_date = :start_date, end_date = :end_date, type = :type, notes = :notes, status = :status
                WHERE id = :id AND doctor_id = :doctor_id";
        $stmt = $pdo->prepare($sql);

        try {
            $stmt->execute([
                ':start_date' => $data['start_date'],
                ':end_date'   => $data['end_date'],
                ':type'       => $data['type'] ?? 'permiso',
                ':notes'      => $data['notes'] ?? '',
                ':status'     => $data['status'] ?? 'active',
                ':id'         => $data['id'],
                ':doctor_id'  => $data['doctor_id']
            ]);
            echo json_encode(["success" => true, "message" => "Permiso actualizado"]);
        } catch (PDOException $e) {
            echo json_encode(["success" => false, "error" => $e->getMessage()]);
        }
    } else {
        // Registro nuevo
        $sql = "INSERT INTO doctor_vacations (doctor_id, start_date, end_date, type, notes, status)
                VALUES (:doctor_id, :start_date, :end_date, :type, :notes, 'active')";
        $stmt = $pdo->prepare($sql);

        try {
            $stmt->execute([
                ':doctor_id' => $data['doctor_id'],
                ':start_date'=> $data['start_date'],
                ':end_date'  => $data['end_date'],
                ':type'      => $data['type'] ?? 'permiso',
                ':notes'     => $data['notes'] ?? ''
            ]);
            echo json_encode(["success" => true, "message" => "Permiso registrado"]);
        } catch (PDOException $e) {
            echo json_encode(["success" => false, "error" => $e->getMessage()]);
        }
    }
    exit;
}

/**
 * CANCELAR VACACIÓN / PERMISO (modifica status a inactive)
 */
if ($action === 'cancelVacation') {
    $id = $_GET['id'] ?? null;

    if (!$id) {
        echo json_encode(["success" => false, "error" => "ID del permiso requerido"]);
        exit;
    }

    try {
        $stmt = $pdo->prepare("UPDATE doctor_vacations SET status = 'inactive' WHERE id = :id");
        $stmt->execute([':id' => $id]);
        echo json_encode(["success" => true, "message" => "Permiso cancelado"]);
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}

/**
 * LISTAR VACACIONES / PERMISOS ACTIVOS DE UN MÉDICO
 */
if ($action === 'vacations') {
    $doctor_id = $_GET['doctor_id'] ?? null;

    if (!$doctor_id) {
        echo json_encode([
            "success" => false,
            "error" => "doctor_id requerido"
        ]);
        exit;
    }

    try {
        $query = "SELECT v.id, v.type, v.start_date, v.end_date, v.notes, v.status,
                         d.id as doctor_id, d.name, d.last_name, d.ci, d.email
                  FROM doctor_vacations v
                  INNER JOIN doctors d ON d.id = v.doctor_id
                  WHERE v.doctor_id = :doctor_id
                  ORDER BY v.start_date DESC";

        $stmt = $pdo->prepare($query);
        $stmt->execute([':doctor_id' => $doctor_id]);

        echo json_encode([
            "success" => true,
            "vacations" => $stmt->fetchAll(PDO::FETCH_ASSOC)
        ]);
    } catch (PDOException $e) {
        echo json_encode([
            "success" => false,
            "error" => $e->getMessage()
        ]);
    }
    exit;
}
