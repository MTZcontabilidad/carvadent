import React from "react";

export const About: React.FC = () => {
  return (
    <section className="py-12">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Sobre nosotros</h2>
        <p className="text-gray-600 leading-relaxed">
          En CarvaDent combinamos experiencia y tecnología para ofrecerte la mejor salud bucal. Nuestro equipo está comprometido con tu comodidad y resultados duraderos.
        </p>
      </div>
    </section>
  );
};