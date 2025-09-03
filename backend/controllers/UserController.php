<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/../vendor/autoload.php'; // Para JWT

use \Firebase\JWT\JWT;
use \Firebase\JWT\Key;

class UserController {
    private $db;
    private $jwt_key = "SISDENT_SECRET_KEY"; // Cambiar por clave segura

    public function __construct() {
        $this->db = DB::getConnection();
    }

    // LOGIN
    public function login($username, $password) {
        $sql = "SELECT id, username, password, role FROM users WHERE username = :username LIMIT 1";
        $stmt = $this->db->prepare($sql);
        $stmt->bindParam(':username', $username);
        $stmt->execute();

        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && hash('sha256', $password) === $user['password']) {
            $payload = [
                "iss" => "sisdent.local",      // emisor
                "iat" => time(),                // emitido en
                "exp" => time() + 3600,         // expira en 1 hora
                "user_id" => $user['id'],
                "username" => $user['username'],
                "role" => $user['role']
            ];

            $jwt = JWT::encode($payload, $this->jwt_key, 'HS256');

            return [
                "success" => true,
                "token" => $jwt,
                "user" => [
                    "id" => $user['id'],
                    "username" => $user['username'],
                    "role" => $user['role']
                ]
            ];
        } else {
            return [
                "success" => false,
                "message" => "Usuario o contraseña incorrecta"
            ];
        }
    }

    // Verificar JWT
    public function verifyToken($token) {
        try {
            $decoded = JWT::decode($token, new Key($this->jwt_key, 'HS256'));
            return (array)$decoded;
        } catch (Exception $e) {
            return null;
        }
    }

    // Ejemplo: obtener lista de usuarios según rol
    public function listUsers($role = null) {
        $sql = "SELECT id, username, role FROM users";
        if ($role) {
            $sql .= " WHERE role = :role";
        }

        $stmt = $this->db->prepare($sql);
        if ($role) {
            $stmt->bindParam(':role', $role);
        }
        $stmt->execute();

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
