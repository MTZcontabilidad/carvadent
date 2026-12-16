import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="max-w-3xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <img
              src="/logo.png"
              alt="CarvaDent"
              className="h-8 w-auto"
            />
            <p className="mt-2 text-sm">
              © 2025 CarvaDent. Todos los derechos reservados.
            </p>
          </div>
          <nav className="flex space-x-6 text-sm">
            <a href="#servicios" className="hover:text-teal-600">Servicios</a>
            <a href="#about" className="hover:text-teal-600">Nosotros</a>
            <a href="#contacto" className="hover:text-teal-600">Contacto</a>
            <a href="#horario" className="hover:text-teal-600">Horario</a>
          </nav>
        </div>
      </div>
    </footer>
  );
};