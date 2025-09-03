<?php
require_once __DIR__ . '/../vendor/autoload.php'; // Firebase JWT
use \Firebase\JWT\JWT;

class JwtHandler {
    private $secret_key = "TU_SECRETO_SUPER_SEGURO";
    private $issuer = "http://localhost/sisdent";

    public function generateToken($payload, $expire = 3600) {
        $issuedAt = time();
        $expireAt = $issuedAt + $expire;

        $token = [
            "iss" => $this->issuer,
            "iat" => $issuedAt,
            "exp" => $expireAt,
            "data" => $payload
        ];

        return JWT::encode($token, $this->secret_key, 'HS256');
    }

    public function validateToken($jwt) {
        try {
            $decoded = JWT::decode($jwt, $this->secret_key, ['HS256']);
            return (array) $decoded->data;
        } catch (Exception $e) {
            return false;
        }
    }
}
