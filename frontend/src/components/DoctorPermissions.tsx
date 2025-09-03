import React, { useEffect, useState } from "react";

interface Doctor {
  id: number;
  name: string;
  last_name: string;
}

interface Permission {
  id?: number;
  doctor_id: number;
  start_date: string;
  end_date: string;
  type: "vacaciones" | "permiso";
  notes: string;
  status?: "active" | "inactive";
}

interface Props {
  onBack: () => void;
}

const DoctorPermissions: React.FC<Props> = ({ onBack }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [form, setForm] = useState<Permission>({
    doctor_id: 0,
    start_date: "",
    end_date: "",
    type: "permiso",
    notes: "",
  });
  const [editingId, setEditingId] = useState<number | null>(null);

  // Traer todos los médicos
  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost/sisdent/backend/controllers/DoctorController.php?action=list");
      const data = await res.json();
      setDoctors(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Traer permisos activos de un médico
  const fetchPermissions = async (doctor_id: number) => {
    try {
      const res = await fetch(`http://localhost/sisdent/backend/controllers/DoctorController.php?action=vacations&doctor_id=${doctor_id}`);
      const data = await res.json();
      if (data.success) {
        setPermissions(data.vacations.filter((v: Permission) => v.status === "active"));
      } else {
        setPermissions([]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setForm({ doctor_id: doctor.id, start_date: "", end_date: "", type: "permiso", notes: "" });
    setEditingId(null);
    fetchPermissions(doctor.id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const body = editingId ? { ...form, id: editingId } : form;

    try {
      const res = await fetch(`http://localhost/sisdent/backend/controllers/DoctorController.php?action=vacation`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (data.success) {
        alert("✅ Permiso guardado");
        if (selectedDoctor) fetchPermissions(selectedDoctor.id);
        setForm({ ...form, start_date: "", end_date: "", type: "permiso", notes: "" });
        setEditingId(null);
      } else {
        alert("❌ Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error en la conexión con el servidor");
    }
  };

  const handleEdit = (p: Permission) => {
    setForm({ ...p });
    setEditingId(p.id || null);
  };

  // Marcar permiso como inactive
  const handleCancel = async (p: Permission) => {
    if (!window.confirm("¿Desea cancelar este permiso?")) return;

    try {
      const res = await fetch(`http://localhost/sisdent/backend/controllers/DoctorController.php?action=cancelVacation&id=${p.id}`, {
        method: "POST",
      });
      const data = await res.json();
      if (data.success) {
        alert("✅ Permiso cancelado");
        if (selectedDoctor) fetchPermissions(selectedDoctor.id);
      } else {
        alert("❌ Error: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error en la conexión con el servidor");
    }
  };

  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {/* Lista de médicos */}
      <div className="col-span-1 bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2">🧑‍⚕️ Médicos</h3>
        <ul className="divide-y">
          {doctors.map((d) => (
            <li
              key={d.id}
              className={`p-2 cursor-pointer hover:bg-gray-100 ${selectedDoctor?.id === d.id ? "bg-gray-200" : ""}`}
              onClick={() => handleSelectDoctor(d)}
            >
              {d.name} {d.last_name}
            </li>
          ))}
        </ul>
      </div>

      {/* Tabla de permisos y formulario */}
      <div className="col-span-2 bg-white p-4 rounded shadow">
        {selectedDoctor ? (
          <>
            <h3 className="font-bold mb-4">📋 Permisos de {selectedDoctor.name} {selectedDoctor.last_name}</h3>

            {/* Tabla */}
            <table className="w-full border-collapse mb-4">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Inicio</th>
                  <th className="p-2">Fin</th>
                  <th className="p-2">Tipo</th>
                  <th className="p-2">Notas</th>
                  <th className="p-2">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {permissions.length > 0 ? (
                  permissions.map((p) => (
                    <tr key={p.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">{p.start_date}</td>
                      <td className="p-2">{p.end_date}</td>
                      <td className="p-2">{p.type}</td>
                      <td className="p-2">{p.notes}</td>
                      <td className="p-2 flex gap-2">
                        <button
                          className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700"
                          onClick={() => handleEdit(p)}
                        >
                          Editar
                        </button>
                        <button
                          className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                          onClick={() => handleCancel(p)}
                        >
                          Cancelar
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center p-4 text-gray-500">
                      No hay permisos activos.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Formulario */}
            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <input
                type="date"
                name="start_date"
                value={form.start_date}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />
              <input
                type="date"
                name="end_date"
                value={form.end_date}
                onChange={handleChange}
                className="border p-2 rounded"
                required
              />

              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="border p-2 rounded col-span-2"
              >
                <option value="permiso">Permiso</option>
                <option value="vacaciones">Vacaciones</option>
              </select>

              <textarea
                name="notes"
                placeholder="Notas"
                value={form.notes}
                onChange={handleChange}
                className="border p-2 rounded col-span-2"
              />

              <div className="col-span-2 flex gap-2 mt-2">
                <button
                  type="submit"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  {editingId ? "💾 Actualizar" : "💾 Guardar"}
                </button>
                <button
                  type="button"
                  onClick={onBack}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  ⬅ Cancelar
                </button>
              </div>
            </form>
          </>
        ) : (
          <p className="text-gray-500">Seleccione un médico para ver sus permisos</p>
        )}
      </div>
      <button
                  type="button"
                  onClick={onBack}
                  className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
                >
                  ⬅ Cancelar
                </button>
    </div>
  );
};

export default DoctorPermissions;
