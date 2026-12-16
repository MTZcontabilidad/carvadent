import { useEffect } from 'react';

export default function About() {
  useEffect(() => {
    document.title = 'Nosotros | CarvaDent';
  }, []);

  return (
    <section className="py-[80px] lg:py-[120px] overflow-x-hidden bg-white dark:bg-[#0D1522]">
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wider text-teal-600 bg-teal-50 dark:text-teal-400 dark:bg-teal-900/30"
            >
              15+ años de experiencia
            </span>

            <h1 className="font-display text-[40px] lg:text-[48px] font-bold tracking-tight mb-6 text-[#0F292E] dark:text-[#F1F5F9]">
              Sonrisas que transforman vidas
            </h1>

            <p className="text-[18px] lg:text-[20px] text-[#527076] dark:text-[#94A3B8] leading-relaxed mb-6">
              En CarvaDent combinamos tecnología de vanguardia con un trato humano y
              personalizado. Nuestro compromiso es recuperar y realzar la confianza de tu
              sonrisa mediante tratamientos éticos, seguros y resultados naturales.
            </p>

            <ul className="space-y-3 text-left text-[#527076] dark:text-[#94A3B8] leading-relaxed max-w-lg">
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Atención personalizada con plan de tratamiento a tu medida.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Tecnología de última generación en cada procedimiento.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-1" aria-hidden="true" />
                <span>
                  Equipo multidisciplinario con formación continua.
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="font-display text-[24px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-4">Equipo médico</h2>
              <ul className="space-y-3 text-left text-[#527076] dark:text-[#94A3B8] leading-relaxed">
                <li>
                  <strong className="font-semibold text-[#0F292E] dark:text-[#F1F5F9]">Dr. Andrés Martínez</strong>
                  <span className="text-sm">Odontólogo General</span>
                </li>
                <li>
                  <strong className="font-semibold text-[#0F292E] dark:text-[#F1F5F9]">Dra. Claudia Ríos</strong>
                  <span className="text-sm">Especialista en Estética Facial</span>
                </li>
                <li>
                  <strong className="font-semibold text-[#0F292E] dark:text-[#F1F5F9]">Dr. Sebastián Gómez</strong>
                  <span className="text-sm">Ortodoncista e Implantólogo</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-[24px] font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-4">Nuestra historia</h2>
              <p className="text-[18px] lg:text-[20px] text-[#527076] dark:text-[#94A3B8] leading-relaxed">
                Fundada en 2010 en Iquique, CarvaDent nace con la misión de ofrecer un
                servicio dental de excelencia con calidez humana. Desde nuestros inicios,
                hemos atendido a miles de pacientes, siempre con el mismo compromiso: tu
                salud y sonrisa son nuestra prioridad.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}