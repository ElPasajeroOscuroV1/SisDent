import React, { useEffect, useState } from "react";
import { api } from "../services/api";
import PatientModal from "./PatientModal";

const PatientList: React.FC = () => {
  const [patients, setPatients] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchPatients = async () => {
    const res = await api.get("/controllers/patientController.php");
    setPatients(res.data);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const handleSave = async (data: any) => {
    if (data.id) {
      await api.put(`/controllers/patientController.php?id=${data.id}`, data);
    } else {
      await api.post("/controllers/patientController.php", data);
    }
    fetchPatients();
  };

  const filtered = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.lastname.toLowerCase().includes(search.toLowerCase()) ||
      p.ci.includes(search)
  );

  return (
    <div className="mt-6">
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Buscar por nombre, apellido o CI"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border px-2 py-1 rounded flex-1"
        />
        <button
          onClick={() => { setSelectedPatient(null); setModalOpen(true); }}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Crear Paciente
        </button>
      </div>

      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="border px-2 py-1">Nombre</th>
            <th className="border px-2 py-1">Apellido</th>
            <th className="border px-2 py-1">CI</th>
            <th className="border px-2 py-1">Teléfono</th>
            <th className="border px-2 py-1">Última atención</th>
            <th className="border px-2 py-1">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((p) => (
            <tr key={p.id}>
              <td className="border px-2 py-1">{p.name}</td>
              <td className="border px-2 py-1">{p.lastname}</td>
              <td className="border px-2 py-1">{p.ci}</td>
              <td className="border px-2 py-1">{p.phone}</td>
              <td className="border px-2 py-1">{p.last_history || "N/A"}</td>
              <td className="border px-2 py-1">
                <button
                  onClick={() => { setSelectedPatient(p); setModalOpen(true); }}
                  className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                >
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <PatientModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        patient={selectedPatient}
      />
    </div>
  );
};

export default PatientList;
