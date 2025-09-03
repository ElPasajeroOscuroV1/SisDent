INSERT INTO doctors (name, specialty) VALUES ('Dr. Juan Pérez','Odontología General'),('Dra. María Gómez','Ortodoncia');
INSERT INTO patients (name, phone) VALUES ('Carlos López','+59171234567'),('Ana Torres','+59170123456');
INSERT INTO users (username, password, role) VALUES ('admin', SHA2('admin123',256), 'admin'),('recep', SHA2('recep123',256), 'reception');
