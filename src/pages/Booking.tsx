import { useEffect } from 'react';

export default function Booking() {
  useEffect(() => {
    document.title = 'Reservar hora | CarvaDent';
  }, []);

  return (
    <section className="py-[80px] lg:py-[120px] overflow-x-hidden bg-white dark:bg-[#0D1522]">
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="text-center mb-20">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wider text-teal-600 bg-teal-50 dark:text-teal-400 dark:bg-teal-900/30"
          >
            Reserva tu cita
          </span>

          <h1 className="font-display text-[40px] lg:text-[48px] font-bold tracking-tight mb-6 text-[#0F292E] dark:text-[#F1F5F9]">
            Agenda tu hora
          </h1>

          <p className="text-[18px] lg:text-[20px] text-[#527076] dark:text-[#94A3B8] leading-relaxed max-w-xl mb-8">
            Elige el servicio y el especialista que necesitas, y te contactaremos para
            confirmar tu cita.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Servicios disponibles */}
          <div className="space-y-3">
            <h2 className="font-display text-[16px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-3">Servicios disponibles</h2>
            <ul className="space-y-2 text-left text-[#527076] dark:text-[#94A3B8] leading-relaxed">
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Limpieza dental</span>
              </li>
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Blanqueamiento</span>
              </li>
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Estética facial</span>
              </li>
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Implantes</span>
              </li>
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Ortodoncia</span>
              </li>
            </ul>
          </div>

          {/* Especialistas disponibles */}
          <div className="space-y-3">
            <h2 className="font-display text-[16px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-3">Nuestros especialistas</h2>
            <ul className="space-y-2 text-left text-[#527076] dark:text-[#94A3B8] leading-relaxed">
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Dra. Claudia Ríos</span>
              </li>
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Dr. Sebastián Gómez</span>
              </li>
              <li className="flex items-center gap-3 cursor-pointer select-none group">
                <span className="w-4 h-4 rounded-full bg-teal-100 dark:bg-teal-900/30 flex-shrink-0" aria-hidden="true" />
                <span className="font-medium transition-colors hover:text-teal-600 dark:hover:text-teal-400">Dr. Andrés Martínez</span>
              </li>
            </ul>
          </div>

          {/* Formulario rápido de reserva */}
          <div className="space-y-3">
            <h2 className="font-display text-[16px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-3">Reserva rápida</h2>

            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label
                  className="block text-sm font-medium text-[#0F292E] dark:text-[#F1F5F9] mb-1.5"
                  htmlFor="servicio-select"
                >
                  Servicio
                </label>
                <select
                  id="servicio-select"
                  className="w-full rounded-xl border border-gray-300 dark:border-teal-700 bg-white dark:bg-[#1A2535] px-4 py-3 text-sm shadow-sm focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-[#0D1522] transition-colors appearance-none"
                >
                  <option value="">Selecciona un servicio</option>
                  <option value="cleaning">Limpieza dental</option>
                  <option value="whitening">Blanqueamiento dental</option>
                  <option value="aesthetic">Estética facial</option>
                  <option value="crowns">Coronas y prótesis</option>
                  <option value="implants">Implantes dentales</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-[#0F292E] dark:text-[#F1F5F9] mb-1.5"
                  htmlFor="especialist-select"
                >
                  Especialista
                </label>
                <select
                  id="especialist-select"
                  className="w-full rounded-xl border border-gray-300 dark:border-teal-700 bg-white dark:bg-[#1A2535] px-4 py-3 text-sm shadow-sm focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-[#0D1522] transition-colors appearance-none"
                >
                  <option value="">Selecciona un especialista</option>
                  <option value="claudiarios">Dra. Claudia Ríos</option>
                  <option value="sebastiangomez">Dr. Sebastián Gómez</option>
                  <option value="andresmartinez">Dr. Andrés Martínez</option>
                </select>
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-[#0F292E] dark:text-[#F1F5F9] mb-1.5"
                  htmlFor="fecha-select"
                >
                  Fecha preferida
                </label>
                <select
                  id="fecha-select"
                  className="w-full rounded-xl border border-gray-300 dark:border-teal-700 bg-white dark:bg-[#1A2535] px-4 py-3 text-sm shadow-sm focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-[#0D1522] transition-colors appearance-none"
                >
                  <option value="">Selecciona una fecha</option>
                  <option value="2024-01-15">15 de enero 2024</option>
                  <option value="2024-01-16">16 de enero 2024</option>
                  <option value="2024-01-17">17 de enero 2024</option>
                </select>
              </div>

              <button
                type="submit"
                className="teal-cta w-full py-4 rounded-full text-lg lg:text-xl font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1522]"
              >
                Solicitar hora
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}