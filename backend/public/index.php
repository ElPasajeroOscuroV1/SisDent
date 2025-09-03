<?php
header('Content-Type: application/json');

require_once __DIR__ . '/../controllers/UserController.php';

$controller = new UserController();

// Obtener ruta desde REQUEST_URI
$requestUri = $_SERVER['REQUEST_URI'];
$scriptName = $_SERVER['SCRIPT_NAME'];

// Eliminar base path /sisdent/backend/public
$path = str_replace(dirname($scriptName), '', $requestUri);
$path = strtok($path, '?'); // eliminar query string

$method = $_SERVER['REQUEST_METHOD'];

// POST /login
if ($path === '/login' && $method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $response = $controller->login($data['username'], $data['password']);
    echo json_encode($response);
    exit;
}

// Ruta no encontrada
echo json_encode(["error" => "Endpoint not found", "route" => $path]);
