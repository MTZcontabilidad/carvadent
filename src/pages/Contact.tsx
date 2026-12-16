import { useEffect } from 'react';
import { formatCLP } from '../data/clinicData';

export default function Contact() {
  useEffect(() => {
    document.title = 'Contacto | CarvaDent';
  }, []);

  return (
    <section className="py-[80px] lg:py-[120px] overflow-x-hidden bg-gradient-to-br from-[#E2F4F4] via-[#F4FAFA] to-[#DCF0F0] dark:bg-gradient-to-br dark:from-[#0A1019] dark:via-[#0F1724] dark:to-[#0C141F]">
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[400px]">
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wider text-teal-600 bg-teal-50 dark:text-teal-400 dark:bg-teal-900/30"
            >
              Contacto
            </span>

            <h1 className="font-display text-[40px] lg:text-[48px] font-bold tracking-tight mb-6 text-[#0F292E] dark:text-[#F1F5F9]">
              Estamos aquí para ti
            </h1>

            <p className="text-[18px] lg:text-[20px] text-[#527076] dark:text-[#94A3B8] leading-relaxed mb-8">
              Agenda una cita o envíanos tu consulta. Responderemos rápidamente.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <svg
                  className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <div>
                  <p className="font-medium text-[#0F292E] dark:text-[#F1F5F9]">Dirección</p>
                  <p className="text-[#527076] dark:text-[#94A3B8] mt-0.5 line-clamp-2">{CLINIC_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg
                  className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9a3 3 0 0 0-1.89 2h7a3 3 0 0 0 1.89-2h-3.91l.35 3.36a2 2 0 0 1-2.11.45 12.82 12.82 0 0 0-2.81.7A2 2 0 0 1 4.11 2h3z" />
                </svg>
                <div>
                  <p className="font-medium text-[#0F292E] dark:text-[#F1F5F9]">Teléfono</p>
                  <p className="text-[#527076] dark:text-[#94A3B8] mt-0.5 line-clamp-1">
                    <a href="tel:+56935268830" className="hover:text-teal-600 transition-colors">
                      +56 9 3526 8830
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg
                  className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M8 2v2h2v2H5V5h3v7H5v2H3a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-1v-2H8z" />
                  <line x1="9" y1="9" x2="12" y2="12" />
                  <line x1="15" y1="9" x2="18" y2="12" />
                </svg>
                <div>
                  <p className="font-medium text-[#0F292E] dark:text-[#F1F5F9]">Email</p>
                  <p className="text-[#527076] dark:text-[#94A3B8] mt-0.5 line-clamp-1">
                    <a href="mailto:carvadent@gmail.com" className="hover:text-teal-600 transition-colors">
                      carvadent@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <svg
                  className="w-5 h-5 text-teal-500 flex-shrink-0 mt-1"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 4 12.83 8 4 4 0 0 4.16 5.93l4.77 3.15a4 4 0 4 1 1.37 3.1-1.74 3.11-3.11 1.74-1.37z" />
                  <line x1="17" y1="11" x2="23" y2="11" />
                  <line x1="17" y1="15" x2="23" y2="15" />
                </svg>
                <div>
                  <p className="font-medium text-[#0F292E] dark:text-[#F1F5F9]">Redes sociales</p>
                  <p className="text-[#527076] dark:text-[#94A3B8] mt-0.5 line-clamp-1">
                    Síguenos en Instagram para novedades y consejos de salud bucal
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-0">
            <h2 className="font-display text-[24px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-6">Envíanos un mensaje</h2>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label
                  className="block text-sm font-medium text-[#0F292E] dark:text-[#F1F5F9] mb-1.5"
                  htmlFor="nombre"
                >
                  Nombre completo
                </label>
                <input
                  id="nombre"
                  type="text"
                  required
                  className="w-full rounded-xl border border-gray-300 dark:border-teal-700 bg-white dark:bg-[#1A2535] px-4 py-3 text-sm shadow-sm focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-[#0D1522] transition-colors"
                  placeholder="Ej: María Pérez"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-[#0F292E] dark:text-[#F1F5F9] mb-1.5"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-gray-300 dark:border-teal-700 bg-white dark:bg-[#1A2535] px-4 py-3 text-sm shadow-sm focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-[#0D1522] transition-colors"
                  placeholder="ejemplo@dominio.com"
                />
              </div>

              <div>
                <label
                  className="block text-sm font-medium text-[#0F292E] dark:text-[#F1F5F9] mb-1.5"
                  htmlFor="mensaje"
                >
                  Mensaje
                </label>
                <textarea
                  id="mensaje"
                  rows={4}
                  required
                  className="w-full rounded-xl border border-gray-300 dark:border-teal-700 bg-white dark:bg-[#1A2535] px-4 py-3 text-sm shadow-sm resize-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 dark:focus:ring-offset-[#0D1522] transition-colors"
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="teal-cta w-full py-4 rounded-full text-lg lg:text-xl font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1522]"
              >
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}