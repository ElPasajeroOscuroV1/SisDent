import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PatientSearch from "../components/PatientSearch";
import PatientRegister from "../components/PatientRegister";

// imports
import DoctorsList from "../components/DoctorsList";
import DoctorRegister from "../components/DoctorRegister";
import DoctorPermissions from "../components/DoctorPermissions";
import DoctorShifts from "../components/DoctorShifts"; 
import Appointments from "../components/Appointments"; 
import Payments from "../components/Payments";          
import MedicalHistory from "../components/MedicalHistory"; 
import Reports from "../components/Reports";
import MedicalAttention from "../components/MedicalAttention";              

interface User {
  id: string;
  username: string;
  role: "admin" | "reception" | "doctor";
}

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<
    | "panel"
    | "search"
    | "register"
    | "doctors"
    | "doctorRegister"
    | "doctorPermissions"
    | "doctorShifts"
    | "appointments"
    | "payments"         
    | "medicalHistory"   
    | "reports"  
    | "medicalAttention"
        
  >("panel");

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      window.location.href = "/";
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) return null;
  const role = user.role;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar username={user.username} />
      <div className="p-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-700">Panel de Control</h2>
      </div>

      {/* Panel principal */}
      {view === "panel" && (
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          {/* ADMIN */}
          {role === "admin" && (
            <>
              {/* Pacientes */}
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer">
                <h3 className="text-lg font-semibold text-blue-600">👩‍⚕️ Pacientes</h3>
                <p className="text-gray-600 mt-2">Gestiona la información de los pacientes.</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => setView("search")}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Buscar Paciente
                  </button>
                  <button
                    onClick={() => setView("register")}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Registrar Paciente
                  </button>
                </div>
              </div>

              {/* Citas */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("appointments")}
              >
                <h3 className="text-lg font-semibold text-purple-600">📅 Citas</h3>
                <p className="text-gray-600 mt-2">Gestiona las citas de los pacientes.</p>
              </div>

              {/* Pagos */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("payments")}
              >
                <h3 className="text-lg font-semibold text-yellow-600">💳 Pagos</h3>
                <p className="text-gray-600 mt-2">Registra y gestiona pagos de pacientes.</p>
              </div>

              {/* Historial Médico */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("medicalHistory")}
              >
                <h3 className="text-lg font-semibold text-teal-600">📋 Historial Médico</h3>
                <p className="text-gray-600 mt-2">Consulta y actualiza historiales médicos.</p>
              </div>

              {/* Reportes */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("reports")}
              >
                <h3 className="text-lg font-semibold text-indigo-600">📊 Reportes</h3>
                <p className="text-gray-600 mt-2">Genera reportes de gestión y estadísticas.</p>
              </div>

              {/* Médicos */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("doctors")}
              >
                <h3 className="text-lg font-semibold text-pink-600">🧑‍⚕️ Médicos</h3>
                <p className="text-gray-600 mt-2">Gestiona los médicos del sistema.</p>
              </div>

              {/* Turnos */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("doctorShifts")}
              >
                <h3 className="text-lg font-semibold text-green-600">🕒 Registro de Turnos</h3>
                <p className="text-gray-600 mt-2">Asigna turnos considerando permisos y vacaciones.</p>
              </div>
            </>
          )}

          {/* RECEPCIONISTA */}
          {role === "reception" && (
            <>
              {/* Pacientes */}
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer">
                <h3 className="text-lg font-semibold text-blue-600">👩‍⚕️ Pacientes</h3>
                <p className="text-gray-600 mt-2">Gestiona la información de los pacientes.</p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => setView("search")}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Buscar Paciente
                  </button>
                  <button
                    onClick={() => setView("register")}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                  >
                    Registrar Paciente
                  </button>
                </div>
              </div>

              {/* Citas */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("appointments")}
              >
                <h3 className="text-lg font-semibold text-purple-600">📅 Citas</h3>
                <p className="text-gray-600 mt-2">Gestiona las citas de los pacientes.</p>
              </div>

              {/* Pagos */}
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("payments")}
              >
                <h3 className="text-lg font-semibold text-yellow-600">💳 Pagos</h3>
                <p className="text-gray-600 mt-2">Registra y gestiona pagos.</p>
              </div>
            </>
          )}

          {/* DOCTOR */}
          {role === "doctor" && (
            <>
              <div
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
                onClick={() => setView("medicalHistory")}
              >
                <h3 className="text-lg font-semibold text-teal-600">📋 Historial Médico</h3>
                <p className="text-gray-600 mt-2">Accede al historial de tus pacientes.</p>
              </div>
            </>
          )}
          {/* ADMIN y DOCTOR */}
          {(role === "admin" || role === "doctor") && (
         <div
             className="bg-white p-6 rounded-xl shadow hover:shadow-lg cursor-pointer"
             onClick={() => setView("medicalAttention")}
            >
             <h3 className="text-lg font-semibold text-red-600">🩺 Atención Médica</h3>
             <p className="text-gray-600 mt-2">Registrar y consultar atenciones médicas.</p>
          </div>
         )}
        </div>
      )}
      
      {/* Vistas secundarias */}
      {view === "search" && <PatientSearch onBack={() => setView("panel")} />}
      {view === "register" && <PatientRegister onBack={() => setView("panel")} />}
      {view === "doctors" && (
        <DoctorsList
          onBack={() => setView("panel")}
          onRegister={() => setView("doctorRegister")}
          onPermissions={() => setView("doctorPermissions")}
        />
      )}
      {view === "doctorRegister" && (
       <DoctorRegister 
        onBack={() => setView("doctors")} 
        onSaved={() => setView("doctors")} 
       />
      )}
      {view === "doctorPermissions" && <DoctorPermissions onBack={() => setView("doctors")} />}
      {view === "doctorShifts" && <DoctorShifts onBack={() => setView("panel")} />}
      {view === "appointments" && <Appointments onBack={() => setView("panel")} />}
      {view === "payments" && <Payments onBack={() => setView("panel")} />}             
      {view === "medicalHistory" && <MedicalHistory onBack={() => setView("panel")} />} 
      {view === "reports" && <Reports onBack={() => setView("panel")} />}               
      {view === "medicalAttention" && <MedicalAttention onBack={() => setView("panel")} />}

    </div>
  );
};

export default Dashboard;
