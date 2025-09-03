import React from "react";

const Payments: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-yellow-600">💳 Módulo de Pagos</h2>
      <p className="mt-2 text-gray-600">Aquí podrás registrar y gestionar pagos de los pacientes.</p>
      <button onClick={onBack} className="mt-4 bg-gray-600 text-white px-4 py-2 rounded">
        Volver
      </button>
    </div>
  );
};

export default Payments;
