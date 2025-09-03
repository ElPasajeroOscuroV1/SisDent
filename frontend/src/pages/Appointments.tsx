import { useEffect, useState } from "react";

const Appointments = () => {
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost/sisdent/backend/public/index.php?endpoint=appointments")
      .then(res => res.json())
      .then(data => setAppointments(data));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Citas</h2>
      <ul>
        {appointments.map((a) => (
          <li key={a.id}>{a.patient_name} - {a.date}</li>
        ))}
      </ul>
    </div>
  );
};

export default Appointments;
