import React, { useState, useEffect } from "react";

interface PatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  patient?: any;
}

const PatientModal: React.FC<PatientModalProps> = ({ isOpen, onClose, onSave, patient }) => {
  const [name, setName] = useState("");
  const [lastname, setLastname] = useState("");
  const [ci, setCi] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (patient) {
      setName(patient.name);
      setLastname(patient.lastname);
      setCi(patient.ci);
      setPhone(patient.phone);
    }
  }, [patient]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSave({ name, lastname, ci, phone, id: patient?.id });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg w-96">
        <h2 className="text-xl font-bold mb-4">{patient ? "Editar Paciente" : "Crear Paciente"}</h2>
        <div className="space-y-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre"
            className="w-full border px-2 py-1 rounded"
          />
          <input
            type="text"
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
            placeholder="Apellido"
            className="w-full border px-2 py-1 rounded"
          />
          <input
            type="text"
            value={ci}
            onChange={(e) => setCi(e.target.value)}
            placeholder="CI"
            className="w-full border px-2 py-1 rounded"
          />
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Teléfono"
            className="w-full border px-2 py-1 rounded"
          />
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400">
            Cancelar
          </button>
          <button onClick={handleSubmit} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientModal;
