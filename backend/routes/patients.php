<?php
header("Content-Type: application/json");
require_once "../controllers/patientController.php";

$controller = new PatientController();
$method = $_SERVER['REQUEST_METHOD'];

switch($method){
    case 'GET':
        echo json_encode($controller->getAll());
        break;
    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);
        echo json_encode($controller->create($data));
        break;
    default:
        http_response_code(405);
        echo json_encode(["error" => "Método no permitido"]);
}
