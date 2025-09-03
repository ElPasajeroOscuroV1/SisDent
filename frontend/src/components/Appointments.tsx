import React, { useEffect, useState } from "react";
import axios from "axios";

interface Patient {
  id: number;
  name: string;
  last_name: string;
  carnet: string;
}

interface Doctor {
  id: number;
  name: string;
  last_name: string;
}

interface Shift {
  id: number;
  doctor_id: number;
  date: string; // YYYY-MM-DD
  start_hour: string; // HH:MM:SS
  end_hour: string;   // HH:MM:SS
}

interface Appointment {
  id: number;
  patient_id: number;
  doctor_id: number;
  date: string;
  time: string;
  status: string;
}

interface Props {
  onBack: () => void;
}

const Appointments: React.FC<Props> = ({ onBack }) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [availableHours, setAvailableHours] = useState<string[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<string>("");
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  useEffect(() => {
    // Cargar pacientes
    axios.get("http://localhost/sisdent/backend/controllers/AppointmentController.php?action=patients").then((res) => {
      if (res.data.success) {
        setPatients(res.data.patients);
      }
    });

    // Cargar médicos
    axios.get("http://localhost/sisdent/backend/controllers/AppointmentController.php?action=available_doctors").then((res) => {
      if (res.data.success) {
        setDoctors(res.data.available);
      }
    });
  }, []);

  const handleDoctorSelect = (doctorId: string) => {
    setSelectedDoctor(doctorId);
    setSelectedDate("");
    setAvailableHours([]);
    // Cargar turnos de este médico
    axios
      .get(`http://localhost/sisdent/backend/controllers/ShiftsController.php?action=list&doctor_id=${doctorId}`)
      .then((res) => {
        if (res.data.success) {
          const shiftsData: Shift[] = res.data.shifts;
          setShifts(shiftsData);
          const dates: string[] = shiftsData.map((s) => s.date);
          setAvailableDates([...new Set(dates)]);
        }
      });
  };

  const handleDateSelect = (date: string) => {
  setSelectedDate(date);
  setSelectedTime("");

  const hours: string[] = [];

  // Filtrar los turnos del médico y fecha seleccionada
  const doctorShifts = shifts.filter(
    (s) => s.doctor_id.toString() === selectedDoctor && s.date === date
  );

  doctorShifts.forEach((s) => {
    let start = new Date(`${s.date}T${s.start_hour}`);
    const end = new Date(`${s.date}T${s.end_hour}`);

    while (start < end) {
      const hourStr = start.toTimeString().slice(0, 5); // HH:MM
      // Verificar que la hora no esté ocupada
      const occupied = false; // Puedes hacer consulta a appointments si quieres bloquear horas ya registradas
      if (!occupied) hours.push(hourStr);
      start.setMinutes(start.getMinutes() + 20);
    }
  });

  setAvailableHours(hours);
};


  const handleRegister = () => {
    if (!selectedPatient || !selectedDoctor || !selectedDate || !selectedTime) {
      alert("Seleccione paciente, médico, fecha y hora");
      return;
    }

    axios
      .post("http://localhost/sisdent/backend/controllers/AppointmentController.php?action=register", {
        patient_id: selectedPatient,
        doctor_id: selectedDoctor,
        date: selectedDate,
        time: selectedTime,
      })
      .then((res) => {
        if (res.data.success) {
          alert(res.data.message);
          // Reset
          setSelectedPatient("");
          setSelectedDoctor("");
          setSelectedDate("");
          setSelectedTime("");
          setAvailableHours([]);
          setAvailableDates([]);
        } else {
          alert(res.data.error);
        }
      });
  };

  return (
    <div className="p-6">
      <button
        onClick={onBack}
        className="mb-4 bg-gray-500 text-white px-4 py-2 rounded"
      >
        ← Volver
      </button>

      <h2 className="text-xl font-bold mb-4">Registrar Cita Médica</h2>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Paciente:</label>
        <select
          value={selectedPatient}
          onChange={(e) => setSelectedPatient(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Seleccione paciente</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name} {p.last_name} ({p.carnet})
            </option>
          ))}
        </select>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-semibold">Médico:</label>
        <select
          value={selectedDoctor}
          onChange={(e) => handleDoctorSelect(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Seleccione médico</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name} {d.last_name}
            </option>
          ))}
        </select>
      </div>

      {availableDates.length > 0 && (
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Fechas disponibles:</label>
          <div className="flex flex-wrap gap-2">
            {availableDates.map((date) => (
              <button
                key={date}
                className={`px-3 py-1 rounded border ${
                  selectedDate === date ? "bg-blue-600 text-white" : ""
                }`}
                onClick={() => handleDateSelect(date)}
              >
                {date}
              </button>
            ))}
          </div>
        </div>
      )}

      {availableHours.length > 0 && (
        <div className="mb-4">
          <label className="block mb-1 font-semibold">Horas disponibles:</label>
          <div className="flex flex-wrap gap-2">
            {availableHours.map((hour) => (
              <button
                key={hour}
                className={`px-3 py-1 rounded border ${
                  selectedTime === hour ? "bg-green-600 text-white" : ""
                }`}
                onClick={() => setSelectedTime(hour)}
              >
                {hour}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={handleRegister}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Registrar Cita
      </button>
    </div>
  );
};

export default Appointments;
