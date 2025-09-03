import React, { useState } from "react";

interface Props {
  onBack: () => void;
}

const NuevoDoctor: React.FC<Props> = ({ onBack }) => {
  const [doctor, setDoctor] = useState({
    first_name: "",
    last_name: "",
    specialty: "",
    phone: "",
    email: "",
    ci: "",
    address: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDoctor({ ...doctor, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetch("/api/doctors", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(doctor),
    })
      .then((res) => res.json())
      .then(() => {
        alert("Médico registrado correctamente");
        onBack();
      })
      .catch(() => alert("Error al registrar médico"));
  };

  return (
    <div className="p-6 max-w-md">
      <h2 className="text-xl font-bold mb-4">➕ Registrar Nuevo Médico</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          name="first_name"
          placeholder="Nombre"
          value={doctor.first_name}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="text"
          name="last_name"
          placeholder="Apellido"
          value={doctor.last_name}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="text"
          name="specialty"
          placeholder="Especialidad"
          value={doctor.specialty}
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="text"
          name="phone"
          placeholder="Teléfono"
          value={doctor.phone}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={doctor.email}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="text"
          name="ci"
          placeholder="CI"
          value={doctor.ci}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <input
          type="text"
          name="address"
          placeholder="Dirección"
          value={doctor.address}
          onChange={handleChange}
          className="w-full border px-4 py-2 rounded"
        />
        <div className="flex gap-2 mt-2">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Guardar
          </button>
          <button
            type="button"
            onClick={onBack}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default NuevoDoctor;
