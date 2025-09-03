<?php
// backend/controllers/PatientController.php

class PaymentController {
    public function getAll() {
        echo json_encode(["message" => "Lista de pagos"]);
    }
}
