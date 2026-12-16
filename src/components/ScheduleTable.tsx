import React from "react";

const scheduleData = [
  { id: 1, name: "Limpieza", service: "Limpieza", hours: "09:00‑18:00" },
  { id: 2, name: "Empaste", service: "Empaste", hours: "09:00‑18:00" },
  { id: 3, name: "Brackets", service: "Ortodoncia", hours: "10:00‑19:00" },
  { id: 4, name: "Implante", service: "Implantes", hours: "10:00‑18:00" },
];

export const ScheduleTable: React.FC = () => {
  return (
    <section className="py-12 bg-teal-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-teal-900 text-center mb-6">Horario de servicios</h2>
        <table className="w-full border-collapse border-teal-200">
          <thead>
            <tr className="border-b border-teal-300">
              <th className="p-3 text-left text-sm font-medium text-teal-700">Tratamiento</th>
              <th className="p-3 text-left text-sm font-medium text-teal-700">Servicio</th>
              <th className="p-3 text-left text-sm font-medium text-teal-700">Horario</th>
            </tr>
          </thead>
          <tbody>
            {scheduleData.map((row) => (
              <tr key={row.id} className="border-b border-teal-200">
                <td className="p-3 text-teal-600">{row.name}</td>
                <td className="p-3 text-teal-600">{row.service}</td>
                <td className="p-3 text-teal-600">{row.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};