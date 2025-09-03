import React, { useState, useEffect } from "react";
import axios from "axios";

interface Props {
  onBack: () => void;
}

const MedicalAttention: React.FC<Props> = ({ onBack }) => {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<string>("");
  const [diagnosis, setDiagnosis] = useState("");
  const [treatment, setTreatment] = useState("");
  const [prescriptions, setPrescriptions] = useState("");

  useEffect(() => {
    // Cargar citas médicas pendientes
    axios
      .get("http://localhost/sisdent/backend/controllers/AppointmentController.php?action=list_pending")
      .then((res) => {
        if (res.data.success) {
          setAppointments(res.data.appointments);
        }
      });
  }, []);

  const handleSave = () => {
    if (!selectedAppointment || !diagnosis || !treatment) {
      alert("Debe llenar todos los campos obligatorios.");
      return;
    }

    axios
      .post("http://localhost/sisdent/backend/controllers/MedicalHistoryController.php?action=register", {
        appointment_id: selectedAppointment,
        diagnosis,
        treatment,
        prescriptions,
      })
      .then((res) => {
        if (res.data.success) {
          alert("Atención médica registrada correctamente");
          onBack();
        } else {
          alert(res.data.error);
        }
      });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4 text-teal-600">🩺 Atención Médica</h2>

      {/* Selección de cita */}
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Seleccionar cita:</label>
        <select
          value={selectedAppointment}
          onChange={(e) => setSelectedAppointment(e.target.value)}
          className="border p-2 rounded w-full"
        >
          <option value="">Seleccione cita</option>
          {appointments.map((a) => (
            <option key={a.id} value={a.id}>
              Paciente: {a.patient_name} {a.patient_last_name} - Fecha: {a.date} {a.time}
            </option>
          ))}
        </select>
      </div>

      {/* Diagnóstico */}
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Diagnóstico:</label>
        <textarea
          value={diagnosis}
          onChange={(e) => setDiagnosis(e.target.value)}
          className="border p-2 rounded w-full"
          rows={3}
        />
      </div>

      {/* Tratamiento */}
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Tratamiento:</label>
        <textarea
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className="border p-2 rounded w-full"
          rows={3}
        />
      </div>

      {/* Prescripciones */}
      <div className="mb-4">
        <label className="block mb-1 font-semibold">Prescripciones:</label>
        <textarea
          value={prescriptions}
          onChange={(e) => setPrescriptions(e.target.value)}
          className="border p-2 rounded w-full"
          rows={2}
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSave}
          className="bg-teal-600 text-white px-4 py-2 rounded hover:bg-teal-700"
        >
          Guardar Atención
        </button>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          ← Volver
        </button>
      </div>
    </div>
  );
};

export default MedicalAttention;
