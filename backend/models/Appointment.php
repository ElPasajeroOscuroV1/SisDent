<?php
require_once __DIR__.'/../config/db.php';
class Appointment {
    private $pdo;
    public function __construct() {
        $cfg = require __DIR__.'/../config/db.php';
        $this->pdo = new PDO("mysql:host={$cfg['host']};dbname={$cfg['dbname']}", $cfg['user'], $cfg['password']);
    }

    public function getAll() {
        $stmt = $this->pdo->query("SELECT a.*, p.name as patient_name, d.name as doctor_name 
                                   FROM appointments a 
                                   JOIN patients p ON a.patient_id = p.id 
                                   JOIN doctors d ON a.doctor_id = d.id");
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}