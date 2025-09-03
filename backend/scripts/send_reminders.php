<?php
require __DIR__.'/../utils/Mailer.php';
require __DIR__.'/../models/Appointment.php';

$appt = new Appointment();
$all = $appt->getAll();
$tomorrow = date('Y-m-d', strtotime('+1 day'));

foreach($all as $a){
    if(substr($a['scheduled_at'],0,10) === $tomorrow){
        Mailer::send("+59177425017","Recordatorio Cita","Su cita con ".$a['doctor_name']." es mañana a las ".substr($a['scheduled_at'],11,5));
    }
}
