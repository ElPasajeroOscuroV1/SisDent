<?php
use Firebase\JWT\JWT;
use Firebase\JWT\Key;

class Auth {
    private static $secret_key = 'TU_SECRETO_SUPER_SEGURA';

    public static function generateToken($user) {
        $payload = [
            'iss' => 'sisdent',
            'aud' => 'sisdent_client',
            'iat' => time(),
            'exp' => time() + (60*60), // 1 hora
            'data' => [
                'id' => $user['id'],
                'role' => $user['role'],
                'email' => $user['email']
            ]
        ];

        return JWT::encode($payload, self::$secret_key, 'HS256');
    }

    public static function validateToken($token) {
        try {
            $decoded = JWT::decode($token, new Key(self::$secret_key, 'HS256'));
            return (array)$decoded->data;
        } catch (Exception $e) {
            return false;
        }
    }
}
