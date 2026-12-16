import { useEffect } from 'react';
import { formatCLP } from '../data/clinicData';

export default function Home() {
  useEffect(() => {
    document.title = 'CarvaDent | Clínica Dental Iquique';
  }, []);

  return (
    <section className="relative py-[80px] lg:py-[120px] overflow-x-hidden bg-gradient-to-br from-[#E2F4F4] via-[#F4FAFA] to-[#DCF0F0] dark:bg-gradient-to-br dark:from-[#0A1019] dark:via-[#0F1724] dark:to-[#0C141F]">
      <div className="absolute inset-0 -z-10">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#8ADCE1]/30 dark:bg-[#15808D]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed -bottom-28 -right-24 w-[480px] h-[480px] rounded-full bg-[#5BC5CE]/22 dark:bg-[#1E3A5F]/28 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-1/3 right-1/4 w-[320px] h-[320px] rounded-full bg-white/55 dark:bg-[#22A7B5]/10 blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="text-center mb-20">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wider text-teal-600 bg-teal-50 dark:text-teal-400 dark:bg-teal-900/30"
          >
            Cuidado dental integral
          </span>
        </div>

        <h1 className="font-display text-[48px] lg:text-[64px] font-bold tracking-tight mb-6 text-[#0F292E] dark:text-[#F1F5F9]">
          Sonrisas saludables sonrisas radiantes
        </h1>

        <p className="text-[20px] lg:text-[24px] text-[#527076] dark:text-[#94A3B8] leading-relaxed max-w-2xl mx-auto mb-10">
          Recupera la confianza de tu sonrisa con tratamientos dentales avanzados. En
          CarvaDent combinamos tecnología de última generación con un trato cálido y
          personalizado para cada paciente.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* CTA */}
          <div>
            <a
              href="/reservar"
              className="teal-cta text-center py-4 rounded-full text-lg lg:text-xl font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1522]"
            >
              Reserva tu hora
            </a>
          </div>

          {/* Servicios destacados */}
          <div>
            <h2 className="font-display text-[20px] lg:text-[24px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-4">Nuestros servicios</h2>
            <ul className="space-y-3 text-left text-[#527076] dark:text-[#94A3B8] leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Limpieza y prevención profesional</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Blanqueamiento dental profesional</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Estética facial y armonía bucal</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Rehabilitación con prótesis y coronas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>Implantes dentales y ortodoncia</span>
              </li>
            </ul>
          </div>

          {/* Testimonios rápidos */}
          <div>
            <h2 className="font-display text-[20px] lg:text-[24px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-4">Lo que dicen nuestros pacientes</h2>
            <ul className="space-y-3 text-left text-[#527076] dark:text-[#94A3B8] leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-gray-100 dark:bg-gray-800 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>
                  "El mejor tratamiento y atención cálida. Súper recomendado para
                  quienes temen al dentista." — María P.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}