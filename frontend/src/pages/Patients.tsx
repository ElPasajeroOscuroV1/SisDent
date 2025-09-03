import React, { useState, useEffect } from "react";

interface Patient {
  id: number;
  nombre: string;
  apellido: string;
  ci: string;
  telefono: string;
  direccion: string;
  historial: string;
  ultima_atencion?: {
    fecha: string;
    diagnostico: string;
    tratamiento: string;
  };
}

const Patients: React.FC = () => {
  const [search, setSearch] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [editMode, setEditMode] = useState(false);

  // Buscar pacientes
  const handleSearch = async () => {
    const response = await fetch(`/controllers/patientController.php?action=search&query=${search}`);
    const data = await response.json();
    setPatients(data);
  };

  // Guardar cambios del paciente
  const handleSave = async () => {
    if (!selectedPatient) return;

    const response = await fetch(`/controllers/patientController.php?action=update`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selectedPatient),
    });

    const result = await response.json();
    if (result.success) {
      alert("✅ Información actualizada correctamente");
      setEditMode(false);
      handleSearch();
    } else {
      alert("❌ Error al actualizar");
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow">
      <h2 className="text-2xl font-bold text-blue-600 mb-4">👩‍⚕️ Gestión de Pacientes</h2>

      {/* Buscador */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Buscar por apellido, CI o historial..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border px-4 py-2 rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Buscar
        </button>
      </div>

      {/* Resultados */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patients.map((p) => (
          <div
            key={p.id}
            className="p-4 border rounded cursor-pointer hover:bg-gray-50"
            onClick={() => {
              setSelectedPatient(p);
              setEditMode(false);
            }}
          >
            <h3 className="text-lg font-semibold">{p.nombre} {p.apellido}</h3>
            <p className="text-gray-600">CI: {p.ci}</p>
            <p className="text-gray-600">Tel: {p.telefono}</p>
          </div>
        ))}
      </div>

      {/* Detalle del paciente */}
      {selectedPatient && (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h3 className="text-xl font-bold mb-2">📋 Detalles del Paciente</h3>

          {!editMode ? (
            <>
              <p><strong>Nombre:</strong> {selectedPatient.nombre} {selectedPatient.apellido}</p>
              <p><strong>CI:</strong> {selectedPatient.ci}</p>
              <p><strong>Teléfono:</strong> {selectedPatient.telefono}</p>
              <p><strong>Dirección:</strong> {selectedPatient.direccion}</p>
              <p><strong>Historial:</strong> {selectedPatient.historial}</p>

              {selectedPatient.ultima_atencion && (
                <div className="mt-4 bg-white p-4 rounded shadow">
                  <h4 className="font-semibold text-green-600">🩺 Última Atención</h4>
                  <p><strong>Fecha:</strong> {selectedPatient.ultima_atencion.fecha}</p>
                  <p><strong>Diagnóstico:</strong> {selectedPatient.ultima_atencion.diagnostico}</p>
                  <p><strong>Tratamiento:</strong> {selectedPatient.ultima_atencion.tratamiento}</p>
                </div>
              )}

              <button
                onClick={() => setEditMode(true)}
                className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
              >
                Editar Información
              </button>
            </>
          ) : (
            <>
              <input
                type="text"
                value={selectedPatient.nombre}
                onChange={(e) => setSelectedPatient({ ...selectedPatient, nombre: e.target.value })}
                className="w-full border px-2 py-1 mb-2"
              />
              <input
                type="text"
                value={selectedPatient.apellido}
                onChange={(e) => setSelectedPatient({ ...selectedPatient, apellido: e.target.value })}
                className="w-full border px-2 py-1 mb-2"
              />
              <input
                type="text"
                value={selectedPatient.ci}
                onChange={(e) => setSelectedPatient({ ...selectedPatient, ci: e.target.value })}
                className="w-full border px-2 py-1 mb-2"
              />
              <input
                type="text"
                value={selectedPatient.telefono}
                onChange={(e) => setSelectedPatient({ ...selectedPatient, telefono: e.target.value })}
                className="w-full border px-2 py-1 mb-2"
              />
              <input
                type="text"
                value={selectedPatient.direccion}
                onChange={(e) => setSelectedPatient({ ...selectedPatient, direccion: e.target.value })}
                className="w-full border px-2 py-1 mb-2"
              />

              <button
                onClick={handleSave}
                className="mt-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Guardar Cambios
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="mt-2 ml-2 bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancelar
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Patients;
