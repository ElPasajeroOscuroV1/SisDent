import React, { useEffect, useState } from "react";

interface Doctor {
  id: number;
  name: string;
  last_name: string;
  phone: string;
  email: string;
  ci: string;
  address: string;
}

interface Props {
  onBack: () => void;
  onRegister: (doctor?: Doctor) => void;  // abrir formulario nuevo/editar
  onPermissions: (doctorId?: number) => void; // abrir permisos de un médico
}

const DoctorsList: React.FC<Props> = ({ onBack, onRegister, onPermissions }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost/sisdent/backend/controllers/DoctorController.php?action=list");
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error("Error cargando médicos:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  if (loading) return <div className="p-6">Cargando médicos...</div>;

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">👨‍⚕️ Médicos</h2>

      <div className="flex gap-2 mb-4">
        <button
          onClick={() => onRegister()} 
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          ➕ Nuevo Médico
        </button>
        <button
          onClick={() => onPermissions()} 
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          🔑 Permisos
        </button>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          ⬅ Volver
        </button>
      </div>

      <table className="w-full bg-white shadow rounded-lg">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Nombre</th>
            <th className="p-2">Apellido</th>
            <th className="p-2">Teléfono</th>
            <th className="p-2">Email</th>
            <th className="p-2">CI</th>
            <th className="p-2">Dirección</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {doctors.length > 0 ? (
            doctors.map((d) => (
              <tr key={d.id} className="border-b hover:bg-gray-50">
                <td className="p-2">{d.name}</td>
                <td className="p-2">{d.last_name}</td>
                <td className="p-2">{d.phone}</td>
                <td className="p-2">{d.email}</td>
                <td className="p-2">{d.ci}</td>
                <td className="p-2">{d.address}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => onRegister(d)}
                    className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onPermissions(d.id)}
                    className="bg-purple-600 text-white px-2 py-1 rounded hover:bg-purple-700"
                  >
                    Permisos
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="p-4 text-center text-gray-500">
                No hay médicos registrados.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DoctorsList;
