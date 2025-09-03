import React, { useState } from "react";

interface Patient {
  name: string;
  last_name: string;
  phone: string;
  ci: string;
  address: string;
}

interface Props {
  onBack: () => void;
}

const PatientRegister: React.FC<Props> = ({ onBack }) => {
  const [form, setForm] = useState<Patient>({
    name: "",
    last_name: "",
    phone: "",
    ci: "",
    address: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch(
        "http://localhost/sisdent/backend/controllers/PatientController.php?action=register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (!res.ok) throw new Error("Error HTTP: " + res.status);

      const data = await res.json();

      if (data.success) {
        setMessage(`✅ Paciente registrado correctamente. Historial: ${data.record}`);
        setForm({ name: "", last_name: "", phone: "", ci: "", address: "" });
      } else {
        setMessage(`❌ Error al registrar paciente: ${data.error || "Datos incompletos"}`);
      }
    } catch (err: any) {
      setMessage(`⚠️ Error de conexión con el servidor: ${err.message}`);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Registrar Paciente</h2>

      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          name="name"
          placeholder="Nombre"
          value={form.name}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="last_name"
          placeholder="Apellido"
          value={form.last_name}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="ci"
          placeholder="Cédula de Identidad"
          value={form.ci}
          onChange={handleChange}
          className="border p-2 w-full"
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Teléfono"
          value={form.phone}
          onChange={handleChange}
          className="border p-2 w-full"
        />
        <input
          type="text"
          name="address"
          placeholder="Dirección"
          value={form.address}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <div className="flex mt-2 gap-2">
          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
            Guardar
          </button>
          <button type="button" onClick={onBack} className="bg-gray-500 text-white px-4 py-2 rounded">
            Volver al panel
          </button>
        </div>
      </form>

      {message && <p className="mt-2">{message}</p>}
    </div>
  );
};

export default PatientRegister;
