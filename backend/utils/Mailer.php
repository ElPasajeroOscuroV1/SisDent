<?php
class Mailer {
    public static function send($to, $subject, $message){
        // En Windows usar mail() o SMTP configurado en WAMP/XAMPP
        echo "Enviado a $to: $subject - $message\n";
    }
}
