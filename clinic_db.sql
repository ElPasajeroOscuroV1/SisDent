-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 29, 2025 at 05:13 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `clinic_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `appointments`
--

CREATE TABLE `appointments` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `shift_id` int(11) NOT NULL,
  `appointment_date` date NOT NULL,
  `appointment_time` time NOT NULL,
  `status` enum('scheduled','completed','canceled') NOT NULL DEFAULT 'scheduled',
  `reason` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `appointments`
--

INSERT INTO `appointments` (`id`, `patient_id`, `doctor_id`, `shift_id`, `appointment_date`, `appointment_time`, `status`, `reason`, `created_at`, `updated_at`) VALUES
(6, 2, 1, 1, '2025-08-28', '09:00:00', 'scheduled', NULL, '2025-08-28 23:12:33', '2025-08-28 23:12:33'),
(7, 3, 1, 1, '2025-08-28', '09:20:00', 'scheduled', NULL, '2025-08-29 00:28:05', '2025-08-29 00:28:05'),
(8, 45, 1, 2, '2025-08-30', '18:00:00', 'scheduled', NULL, '2025-08-29 00:30:02', '2025-08-29 00:30:02');

-- --------------------------------------------------------

--
-- Table structure for table `doctors`
--

CREATE TABLE `doctors` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) NOT NULL,
  `specialty` varchar(50) DEFAULT NULL,
  `phone` varchar(50) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `ci` varchar(50) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctors`
--

INSERT INTO `doctors` (`id`, `name`, `last_name`, `specialty`, `phone`, `email`, `ci`, `address`) VALUES
(1, 'Dr. Juan Pérez', '', 'Odontología General', NULL, NULL, NULL, NULL),
(2, 'Dra. María Gómez', '', 'Ortodoncia', NULL, NULL, NULL, NULL),
(3, 'Pedro', 'Mamani Perez', 'odontologo', '123', 'pcastro09@gmail.com', '852', 'ayacucho y junin');

-- --------------------------------------------------------

--
-- Table structure for table `doctor_shifts`
--

CREATE TABLE `doctor_shifts` (
  `id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `date` date NOT NULL,
  `start_hour` time NOT NULL,
  `end_hour` time NOT NULL,
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctor_shifts`
--

INSERT INTO `doctor_shifts` (`id`, `doctor_id`, `date`, `start_hour`, `end_hour`, `notes`) VALUES
(1, 1, '2025-08-28', '09:00:00', '13:00:00', ''),
(2, 1, '2025-08-30', '16:00:00', '19:00:00', 'Especial'),
(3, 2, '2025-08-28', '09:09:00', '18:00:00', '');

-- --------------------------------------------------------

--
-- Table structure for table `doctor_vacations`
--

CREATE TABLE `doctor_vacations` (
  `id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `type` enum('vacaciones','permiso') DEFAULT 'permiso',
  `notes` text DEFAULT NULL,
  `status` enum('active','inactive') NOT NULL DEFAULT 'active'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `doctor_vacations`
--

INSERT INTO `doctor_vacations` (`id`, `doctor_id`, `start_date`, `end_date`, `type`, `notes`, `status`) VALUES
(1, 3, '2025-08-28', '2025-08-28', 'permiso', '', 'inactive'),
(2, 3, '2025-08-28', '2025-08-28', 'permiso', 'asunto familiar', 'inactive');

-- --------------------------------------------------------

--
-- Table structure for table `medical_history`
--

CREATE TABLE `medical_history` (
  `id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `doctor_id` int(11) NOT NULL,
  `appointment_id` int(11) NOT NULL,
  `diagnosis` text DEFAULT NULL,
  `treatment` text DEFAULT NULL,
  `prescriptions` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `patients`
--

CREATE TABLE `patients` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) NOT NULL,
  `ci` varchar(20) DEFAULT NULL,
  `phone` varchar(15) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `record` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `patients`
--

INSERT INTO `patients` (`id`, `name`, `last_name`, `ci`, `phone`, `address`, `record`) VALUES
(1, 'Carlos', 'Lopez', '12345678', '+59171234567', 'bolivar y ayacucho', NULL),
(2, 'Ana Torres', '', NULL, '+59170123456', NULL, NULL),
(3, 'Pedro', 'Mamani Perez', '123123', '78547963', 'pisiga y obrajes', NULL),
(7, 'Pedro', 'Llanos Pardo', '123', '12345678', 'pisiga y obrajes', NULL),
(42, 'Pedro', 'Llanos Pardo', '12345', '123', 'pisiga y obrajes', NULL),
(43, 'Jose', 'Mamani Perez', '4072979', '78547963', 'pisiga y obrajes', NULL),
(44, 'Carlos', 'Perez Mamani', '987654', '78547963', 'pisiga y obrajes', NULL),
(45, 'Jose', 'Mamani Perez', '456', '77425017', 'pisiga y obrajes', 1),
(46, 'luis', 'perez', '987', '123', 'ayacucho y junin', 2),
(47, 'Pedro', 'Mamani Perez', '852', '123', 'ayacucho y junin', 3);

--
-- Triggers `patients`
--
DELIMITER $$
CREATE TRIGGER `trg_patients_record` BEFORE INSERT ON `patients` FOR EACH ROW BEGIN
    IF NEW.record IS NULL THEN
        SET NEW.record = (SELECT IFNULL(MAX(record),0) + 1 FROM patients);
    END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `appointment_id` int(11) DEFAULT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `paid_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` enum('admin','reception','doctor') DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `password`, `role`) VALUES
(3, 'admin', '$2y$10$vqE6H8ewRW6Zv8yidcyag.KVFu4hbCz5Mi9DIOtI/GFphrwgb9lR.', 'admin'),
(4, 'recep', '$2y$10$a6//p76pmpykBQsuJBpDVeF/MTV5mxcouTnOmIcqosINho4hQyg1C', 'reception'),
(8, 'adm', '$2y$10$SJupnnYQff1qrvdMtiCcE.NjKc2lp4UL4Ef6mZM33HSQJXj5kP5DW', 'admin');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `appointments`
--
ALTER TABLE `appointments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_patient` (`patient_id`),
  ADD KEY `fk_doctor` (`doctor_id`),
  ADD KEY `fk_shift` (`shift_id`);

--
-- Indexes for table `doctors`
--
ALTER TABLE `doctors`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `doctor_shifts`
--
ALTER TABLE `doctor_shifts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `doctor_id` (`doctor_id`);

--
-- Indexes for table `doctor_vacations`
--
ALTER TABLE `doctor_vacations`
  ADD PRIMARY KEY (`id`),
  ADD KEY `doctor_id` (`doctor_id`);

--
-- Indexes for table `medical_history`
--
ALTER TABLE `medical_history`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_history_patient` (`patient_id`),
  ADD KEY `fk_history_appointment` (`appointment_id`),
  ADD KEY `fk_history_doctor` (`doctor_id`);

--
-- Indexes for table `patients`
--
ALTER TABLE `patients`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `ci` (`ci`),
  ADD UNIQUE KEY `record` (`record`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `appointment_id` (`appointment_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `appointments`
--
ALTER TABLE `appointments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `doctors`
--
ALTER TABLE `doctors`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `doctor_shifts`
--
ALTER TABLE `doctor_shifts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `doctor_vacations`
--
ALTER TABLE `doctor_vacations`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `medical_history`
--
ALTER TABLE `medical_history`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `patients`
--
ALTER TABLE `patients`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=48;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `appointments`
--
ALTER TABLE `appointments`
  ADD CONSTRAINT `fk_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_shift` FOREIGN KEY (`shift_id`) REFERENCES `doctor_shifts` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `doctor_shifts`
--
ALTER TABLE `doctor_shifts`
  ADD CONSTRAINT `doctor_shifts_ibfk_1` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`);

--
-- Constraints for table `doctor_vacations`
--
ALTER TABLE `doctor_vacations`
  ADD CONSTRAINT `doctor_vacations_ibfk_1` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`);

--
-- Constraints for table `medical_history`
--
ALTER TABLE `medical_history`
  ADD CONSTRAINT `fk_history_appointment` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_history_doctor` FOREIGN KEY (`doctor_id`) REFERENCES `doctors` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_history_patient` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`appointment_id`) REFERENCES `appointments` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
