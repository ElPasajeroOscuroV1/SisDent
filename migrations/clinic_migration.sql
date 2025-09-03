CREATE DATABASE clinic_db;
USE clinic_db;

CREATE TABLE doctors (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), specialty VARCHAR(50));
CREATE TABLE patients (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100), phone VARCHAR(15));
CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(50), password VARCHAR(255), role ENUM('admin','reception','doctor'));
CREATE TABLE appointments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT,
    doctor_id INT,
    scheduled_at DATETIME,
    status ENUM('pending','completed','cancelled'),
    FOREIGN KEY(patient_id) REFERENCES patients(id),
    FOREIGN KEY(doctor_id) REFERENCES doctors(id)
);
CREATE TABLE payments (id INT AUTO_INCREMENT PRIMARY KEY, appointment_id INT, amount DECIMAL(10,2), paid_at DATETIME, FOREIGN KEY(appointment_id) REFERENCES appointments(id));