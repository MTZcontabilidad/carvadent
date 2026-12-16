import React from "react";

export const Services: React.FC = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 text-center mb-6">Servicios</h2>
        <ul className="space-y-4">
          <li className="flex items-center space-x-3">
            <span className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center text-sm text-white">1</span>
            <div>
              <h3 className="font-medium">Limpieza y prevención</h3>
              <p className="text-gray-600 text-sm">Limpieza dental, fluorosis y sellantes.</p>
            </div>
          </li>
          <li className="flex items-center space-x-3">
            <span className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center text-sm text-white">2</span>
            <div>
              <h3 className="font-medium">Ortodoncia</h3>
              <p className="text-gray-600 text-sm">Aparatos fijos y transparentes para alinear dientes.</p>
            </div>
          </li>
          <li className="flex items-center space-x-3">
            <span className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center text-sm text-white">3</span>
            <div>
              <h3 className="font-medium">Implantes</h3>
              <p className="text-gray-600 text-sm">Implantes dentales para reemplazar piezas perdidas.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};