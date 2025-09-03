<?php
require_once "../config/db.php";

class AuthController {
    private $pdo;

    public function __construct() {
        $this->pdo = DB::getConnection();
    }

    public function login($username, $password) {
        $stmt = $this->pdo->prepare("SELECT * FROM users WHERE username = ?");
        $stmt->execute([$username]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if ($user && password_verify($password, $user['password'])) {
            return ["success" => true, "user" => ["id"=>$user['id'], "username"=>$user['username'], "role"=>$user['role']]];
        } else {
            return ["success" => false, "message" => "Credenciales incorrectas"];
        }
    }

    public function logout() {
        session_destroy();
        return ["success" => true];
    }
}
