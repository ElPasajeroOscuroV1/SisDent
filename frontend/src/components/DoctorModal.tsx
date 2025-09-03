import React, { useState, useEffect } from "react";

interface DoctorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
  doctor: any | null;
}

const DoctorModal: React.FC<DoctorModalProps> = ({ isOpen, onClose, onSave, doctor }) => {
  const [form, setForm] = useState({
    id: "",
    name: "",
    last_name: "",
    ci: "",
    phone: "",
    email: "",
    address: ""
  });

  useEffect(() => {
    if (doctor) {
      setForm(doctor);
    } else {
      setForm({
        id: "",
        name: "",
        last_name: "",
        ci: "",
        phone: "",
        email: "",
        address: ""
      });
    }
  }, [doctor]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-lg font-bold mb-4">
          {form.id ? "Editar Médico" : "Nuevo Médico"}
        </h2>

        <input name="name" value={form.name} onChange={handleChange} placeholder="Nombre" className="border w-full mb-2 px-2 py-1 rounded" />
        <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Apellido" className="border w-full mb-2 px-2 py-1 rounded" />
        <input name="ci" value={form.ci} onChange={handleChange} placeholder="CI" className="border w-full mb-2 px-2 py-1 rounded" />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Teléfono" className="border w-full mb-2 px-2 py-1 rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border w-full mb-2 px-2 py-1 rounded" />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Dirección" className="border w-full mb-2 px-2 py-1 rounded" />

        <div className="flex justify-end gap-2 mt-4">
          <button onClick={onClose} className="bg-gray-500 text-white px-4 py-2 rounded">
            Cancelar
          </button>
          <button onClick={handleSubmit} className="bg-green-600 text-white px-4 py-2 rounded">
            Guardar
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorModal;
