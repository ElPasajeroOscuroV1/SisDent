// components/Reports.tsx
import React from "react";

const Reports: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  return (
    <div className="p-6">
      <h2 className="text-xl font-bold text-indigo-600">📊 Reportes</h2>
      <p className="mt-2 text-gray-600">Genera reportes de citas, pagos y médicos.</p>
      <button onClick={onBack} className="mt-4 bg-gray-600 text-white px-4 py-2 rounded">
        Volver
      </button>
    </div>
  );
};

export default Reports;
