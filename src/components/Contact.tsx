import React from "react";

export const Contact: React.FC = () => {
  return (
    <section className="py-12 bg-gray-100">
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Contacto</h2>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <input
              type="text"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight"
              placeholder="Tu nombre"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight"
              placeholder="ejemplo@correo.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mensaje
            </label>
            <textarea
              rows="4"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight resize-none"
              placeholder="Escribe tu mensaje..."
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 bg-teal-600 text-white font-medium rounded-lg hover:bg-teal-700"
          >
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
};