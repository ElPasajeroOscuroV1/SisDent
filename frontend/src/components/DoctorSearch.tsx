import React, { useEffect, useState } from "react";

interface Props {
  onBack: () => void;
}

const DoctorSearch: React.FC<Props> = ({ onBack }) => {
  const [doctors, setDoctors] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost/sisdent/backend/controllers/DoctorController.php?action=vacations")
      .then((res) => res.json())
      .then(setDoctors);
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow mt-6 max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-4">Buscar / Modificar Médicos</h3>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Nombre</th>
            <th className="border px-2 py-1">Especialidad</th>
            <th className="border px-2 py-1">Email</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doc) => (
            <tr key={doc.id}>
              <td className="border px-2 py-1">{doc.name}</td>
              <td className="border px-2 py-1">{doc.specialty}</td>
              <td className="border px-2 py-1">{doc.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        onClick={onBack}
        className="mt-4 bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
      >
        Volver
      </button>
    </div>
  );
};

export default DoctorSearch;
