import React, { useState, useEffect } from "react";

interface Doctor {
  id?: number;
  name: string;
  last_name: string;
  specialty: string;
  phone: string;
  email: string;
  ci: string;
  address: string;
}

interface Props {
  doctor?: Doctor; // si viene doctor → edición
  onBack: () => void;
  onSaved: () => void; // recargar lista después de guardar
}

const DoctorRegister: React.FC<Props> = ({ doctor, onBack, onSaved }) => {
  const [form, setForm] = useState<Doctor>({
    id: doctor?.id,
    name: doctor?.name || "",
    last_name: doctor?.last_name || "",
    specialty: doctor?.specialty || "",
    phone: doctor?.phone || "",
    email: doctor?.email || "",
    ci: doctor?.ci || "",
    address: doctor?.address || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const action = form.id ? "update" : "register";

    try {
      const res = await fetch(`http://localhost/sisdent/backend/controllers/DoctorController.php?action=${action}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        alert("✅ Médico guardado correctamente");
        onSaved();
      } else {
        alert("❌ Error al guardar médico");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Error en la conexión con el servidor");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">
        {form.id ? "✏️ Editar Médico" : "➕ Nuevo Médico"}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <input
          name="name"
          placeholder="Nombre"
          value={form.name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="last_name"
          placeholder="Apellido"
          value={form.last_name}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="specialty"
          placeholder="Especialidad"
          value={form.specialty}
          onChange={handleChange}
          className="border p-2 rounded"
          required
        />
        <input
          name="phone"
          placeholder="Teléfono"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="ci"
          placeholder="CI"
          value={form.ci}
          onChange={handleChange}
          className="border p-2 rounded"
        />
        <input
          name="address"
          placeholder="Dirección"
          value={form.address}
          onChange={handleChange}
          className="border p-2 rounded col-span-2"
        />

        <div className="col-span-2 flex gap-2 mt-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            💾 Guardar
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
    </div>
  );
};

export default DoctorRegister;
