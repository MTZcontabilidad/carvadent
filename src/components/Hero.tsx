import React from "react";

export const Hero: React.FC = () => {
  return (
    <section className="bg-white shadow overflow-hidden sm:rounded-lg max-w-2xl mx-auto my-8">
      <img
        src="/logo.png"
        alt="CarvaDent"
        className="h-20 w-auto block mx-auto"
      />
      <div className="p-6 text-center">
        <h1 className="text-3xl font-bold text-gray-900">CarvaDent</h1>
        <p className="mt-2 text-lg text-gray-600">Clínica de odontología estética</p>
        <a
          href="/#contact"
          className="mt-4 inline-block px-4 py-2 bg-teal-600 text-white rounded"
        >
          Reservar hora
        </a>
      </div>
    </section>
  );
};