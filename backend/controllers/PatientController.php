<?php
ini_set('display_errors', '0');  
error_reporting(E_ALL);

// Loggea errores en un archivo
ini_set("log_errors", 1);
ini_set("error_log", __DIR__ . "/../logs/error.log");

header("Content-Type: application/json");

// Conexión a la base de datos
require_once __DIR__ . '/../config/db.php';
$pdo = DB::getConnection();
if (!$pdo) {
    error_log("No se pudo crear la conexión PDO");
    echo json_encode(["success" => false, "error" => "Error de conexión a la base de datos"]);
    exit;
}
// Habilitar CORS
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$action = $_GET['action'] ?? '';

if ($action === 'search') {
    $query = $_GET['query'] ?? '';
    $sql = "SELECT * FROM patients 
            WHERE last_name LIKE :query OR ci LIKE :query OR record LIKE :query";
    $stmt = $pdo->prepare($sql);
    $stmt->execute(['query' => "%$query%"]);
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

if ($action === 'update') {
    $data = json_decode(file_get_contents("php://input"), true);

    $sql = "UPDATE patients 
            SET name=:name, 
                last_name=:last_name, 
                phone=:phone, 
                ci=:ci, 
                address=:address 
            WHERE id=:id";
    $stmt = $pdo->prepare($sql);

    $ok = $stmt->execute([
        ':id'        => $data['id'],
        ':name'      => $data['name'],
        ':last_name' => $data['last_name'],
        ':phone'     => $data['phone'],
        ':ci'        => $data['ci'],
        ':address'   => $data['address']
    ]);

    echo json_encode(["success" => $ok]);
    exit;
}

if ($action === 'register') {
    $data = json_decode(file_get_contents("php://input"), true);

    // Validar campos
    if (empty($data['name']) || empty($data['last_name']) || empty($data['ci'])) {
        echo json_encode(["success" => false, "error" => "Datos incompletos o no enviados"]);
        exit;
    }

    // Verificar que el CI no exista
    $stmtCheck = $pdo->prepare("SELECT id FROM patients WHERE ci = :ci");
    $stmtCheck->execute([':ci' => $data['ci']]);
    if ($stmtCheck->rowCount() > 0) {
        echo json_encode([
            "success" => false,
            "error" => "Ya existe un paciente con la cédula de identidad {$data['ci']}"
        ]);
        exit;
    }

    // Insertar paciente (record se genera por trigger)
    $sql = "INSERT INTO patients (name, last_name, phone, ci, address)
            VALUES (:name, :last_name, :phone, :ci, :address)";
    $stmt = $pdo->prepare($sql);

    try {
        $stmt->execute([
            ':name' => $data['name'],
            ':last_name' => $data['last_name'],
            ':phone' => $data['phone'] ?? '',
            ':ci' => $data['ci'],
            ':address' => $data['address'] ?? ''
        ]);

        // Obtener el record generado por trigger
        $lastId = $pdo->lastInsertId();
        $stmtRecord = $pdo->prepare("SELECT record FROM patients WHERE id = :id");
        $stmtRecord->execute([':id' => $lastId]);
        $record = $stmtRecord->fetch(PDO::FETCH_ASSOC)['record'];

        echo json_encode(["success" => true, "record" => $record]);
    } catch (PDOException $e) {
        echo json_encode(["success" => false, "error" => $e->getMessage()]);
    }
    exit;
}



