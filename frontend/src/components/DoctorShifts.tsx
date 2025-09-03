import React, { useEffect, useState } from "react";

interface Doctor {
  id: number;
  name: string;
  last_name: string;
}

interface Shift {
  id?: number;
  doctor_id: number;
  date: string;
  start_hour: string;
  end_hour: string;
  notes: string;
}

interface Props {
  onBack: () => void;
}

const DoctorShifts: React.FC<Props> = ({ onBack }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [form, setForm] = useState<Shift>({ doctor_id: 0, date: "", start_hour: "", end_hour: "", notes: "" });

  const fetchDoctors = async () => {
    const res = await fetch("http://localhost/sisdent/backend/controllers/DoctorController.php?action=list");
    const data = await res.json();
    setDoctors(data);
  };

  const fetchShifts = async (doctor_id: number) => {
    const res = await fetch(`http://localhost/sisdent/backend/controllers/ShiftsController.php?action=list&doctor_id=${doctor_id}`);
    const data = await res.json();
    if (data.success) setShifts(data.shifts);
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setForm({ ...form, doctor_id: doctor.id, date: "", start_hour: "", end_hour: "", notes: "" });
    fetchShifts(doctor.id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;

    const res = await fetch(`http://localhost/sisdent/backend/controllers/ShiftsController.php?action=add`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (data.success) {
      alert("✅ Turno registrado");
      fetchShifts(selectedDoctor.id);
      setForm({ ...form, date: "", start_hour: "", end_hour: "", notes: "" });
    } else {
      alert("❌ " + data.error);
    }
  };

  return (
    <div className="p-6 grid md:grid-cols-3 gap-6">
      {/* Lista de médicos */}
      <div className="col-span-1 bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-2">🧑‍⚕️ Médicos</h3>
        <ul className="divide-y">
          {doctors.map(d => (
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

      {/* Turnos */}
      <div className="col-span-2 bg-white p-4 rounded shadow">
        {selectedDoctor ? (
          <>
            <h3 className="font-bold mb-4">📋 Turnos de {selectedDoctor.name} {selectedDoctor.last_name}</h3>

            <table className="w-full border-collapse mb-4">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Fecha</th>
                  <th className="p-2">Inicio</th>
                  <th className="p-2">Fin</th>
                  <th className="p-2">Notas</th>
                </tr>
              </thead>
              <tbody>
                {shifts.length > 0 ? (
                  shifts.map(s => (
                    <tr key={s.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">{s.date}</td>
                      <td className="p-2">{s.start_hour}</td>
                      <td className="p-2">{s.end_hour}</td>
                      <td className="p-2">{s.notes}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center p-4 text-gray-500">No hay turnos registrados.</td>
                  </tr>
                )}
              </tbody>
            </table>

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
              <input type="date" name="date" value={form.date} onChange={handleChange} className="border p-2 rounded" required />
              <input type="time" name="start_hour" value={form.start_hour} onChange={handleChange} className="border p-2 rounded" required />
              <input type="time" name="end_hour" value={form.end_hour} onChange={handleChange} className="border p-2 rounded" required />
              <textarea name="notes" value={form.notes} onChange={handleChange} placeholder="Notas" className="border p-2 rounded col-span-2" />
              <div className="col-span-2 flex gap-2 mt-2">
                <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">💾 Registrar Turno</button>
                <button type="button" onClick={onBack} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">⬅ Volver</button>
              </div>
            </form>
          </>
        ) : (
          <p className="text-gray-500">Seleccione un médico para ver sus turnos</p>
        )}
      </div>
    </div>
  );
};

export default DoctorShifts;
