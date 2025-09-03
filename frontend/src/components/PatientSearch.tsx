import React, { useState } from "react";

interface Patient {
  id: number;
  name: string;
  last_name: string;
  phone: string;
  ci: string;
  address: string;
  record: string;
}

interface Props {
  onBack: () => void;
}

// 👉 Aquí centralizamos la URL del backend
const API_URL = "http://localhost/sisdent/backend/controllers/PatientController.php";

const PatientSearch: React.FC<Props> = ({ onBack }) => {
  const [query, setQuery] = useState("");
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selected, setSelected] = useState<Patient | null>(null);
  const [message, setMessage] = useState("");

  const handleSearch = async () => {
    try {
      const res = await fetch(
        `${API_URL}?action=search&query=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setPatients(data);
      if (data.length === 0) {
        setMessage("⚠️ No se encontraron pacientes");
      } else {
        setMessage("");
      }
    } catch {
      setMessage("⚠️ Error al buscar pacientes");
    }
  };

  const handleUpdate = async () => {
    if (!selected) return;
    try {
      const res = await fetch(`${API_URL}?action=update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selected),
      });

      const data = await res.json();
      if (data.success) {
        setMessage("✅ Paciente actualizado correctamente");
        handleSearch();
      } else {
        setMessage("❌ Error al actualizar paciente");
      }
    } catch {
      setMessage("⚠️ Error de conexión con el servidor");
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Buscar Pacientes</h2>

      <div className="mb-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por apellido, CI o historial"
          className="border p-2 mr-2"
        />
        <button
          onClick={handleSearch}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Buscar
        </button>
        <button
          onClick={onBack}
          className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
        >
          Volver al panel
        </button>
      </div>

      {patients.length > 0 && (
        <table className="border-collapse border w-full mt-2">
          <thead>
            <tr>
              <th className="border p-2">Historial</th>
              <th className="border p-2">Nombre</th>
              <th className="border p-2">Apellido</th>
              <th className="border p-2">CI</th>
              <th className="border p-2">Teléfono</th>
              <th className="border p-2">Dirección</th>
              <th className="border p-2">Acción</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id}>
                <td className="border p-2">{p.record}</td>
                <td className="border p-2">{p.name}</td>
                <td className="border p-2">{p.last_name}</td>
                <td className="border p-2">{p.ci}</td>
                <td className="border p-2">{p.phone}</td>
                <td className="border p-2">{p.address}</td>
                <td className="border p-2">
                  <button
                    onClick={() => setSelected(p)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selected && (
        <div className="mt-4">
          <h3 className="font-bold">Editar Paciente</h3>
          <input
            type="text"
            value={selected.name}
            onChange={(e) =>
              setSelected({ ...selected, name: e.target.value })
            }
            className="border p-2 block mb-2"
          />
          <input
            type="text"
            value={selected.last_name}
            onChange={(e) =>
              setSelected({ ...selected, last_name: e.target.value })
            }
            className="border p-2 block mb-2"
          />
          <input
            type="text"
            value={selected.ci}
            onChange={(e) =>
              setSelected({ ...selected, ci: e.target.value })
            }
            className="border p-2 block mb-2"
          />
          <input
            type="text"
            value={selected.phone}
            onChange={(e) =>
              setSelected({ ...selected, phone: e.target.value })
            }
            className="border p-2 block mb-2"
          />
          <input
            type="text"
            value={selected.address}
            onChange={(e) =>
              setSelected({ ...selected, address: e.target.value })
            }
            className="border p-2 block mb-2"
          />

          <button
            onClick={handleUpdate}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Guardar Cambios
          </button>
        </div>
      )}

      {message && <p className="mt-2">{message}</p>}
    </div>
  );
};

export default PatientSearch;
