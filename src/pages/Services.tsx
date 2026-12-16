import { useEffect } from 'react';
import { formatCLP } from '../data/clinicData';

export default function Services() {
  useEffect(() => {
    document.title = 'Servicios | CarvaDent';
  }, []);

  const SERVICES = [
    {
      id: 'clean',
      title: 'Limpieza dental profesional',
      description: 'Limpieza profunda para remover placa, sarro y manchas. Incluye pulido y sellado de fosas.',
      icon: 'Leaf',
      features: ['Remoción de placa y sarro', 'Polido dental', 'Sellado de fosas', 'Evaluación de salud periodontal'],
    },
    {
      id: 'whitening',
      title: 'Blanqueamiento dental',
      description: 'Tratamiento profesional para aclarar el tono de los dientes de forma segura y duradera.',
      icon: 'Sparkles',
      features: ['Aplicación de gel especializado', 'Luz activadora LED', 'Resultados visibles en una sesión', 'Mantenimiento domiciliario'],
    },
    {
      id: 'aesthetic',
      title: 'Estética facial y armonía bucal',
      description: 'Tratamientos para mejorar la armonía de tu rostro y sonrisa, incluyendo bótox y rellenos.',
      icon: 'Palette',
      features: ['Arreglo de líneas de expresión', 'Rellenos labiales', 'Harmonía facial integral'],
    },
    {
      id: 'crowns',
      title: 'Coronas y prótesis dentales',
      description: 'Coronas dentales y prótesis fija para restaurar la función y estética de dientes dañados.',
      icon: 'Zap',
      features: ['Coronas de porcelana y zirconia', 'Prótesis fija completa', 'Restauración de mordida', 'Estética natural'],
    },
    {
      id: 'implants',
      title: 'Implantes dentales y ortodoncia',
      description: 'Soluciones permanentes para dientes perdidos y alineación dental con implantes o brackets.',
      icon: 'Cpu',
      features: ['Implantes de titanio', 'Ortodoncia metálica o estética', 'Rehabilitación completa'],
    },
  ];

  return (
    <section className="py-[80px] lg:py-[120px] overflow-x-hidden bg-white dark:bg-[#0D1522]">
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 lg:px-8">
        <div className="text-center mb-20">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium uppercase tracking-wider text-teal-600 bg-teal-50 dark:text-teal-400 dark:bg-teal-900/30"
          >
            Nuestros tratamientos
          </span>
        </div>

        <h1 className="font-display text-[40px] lg:text-[52px] font-bold tracking-tight mb-6 text-[#0F292E] dark:text-[#F1F5F9]">
          Restauramos y realzamos tu sonrisa
        </h1>

        <p className="text-[18px] lg:text-[20px] text-[#527076] dark:text-[#94A3B8] leading-relaxed max-w-xl mx-auto mb-10">
          En CarvaDent ofrecemos una amplia gama de tratamientos diseñados para mejorar tanto la salud como la estética de tu sonrisa.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#1A2535] transition-colors hover:shadow-xl hover:dark:shadow-slate-600"
            >
              <div
                className="relative h-[280px] w-full bg-gradient-to-b from-transparent via-teal-50 to-transparent dark:from-teal-900/20 dark:to-teal-900/10"
                aria-hidden="true"
              >
                <svg
                  className="absolute top-0 left-0 w-full h-full opacity-20 group-hover:opacity-10 transition-opacity duration-300"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5" />
                </svg>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-[#0F292E] dark:text-[#F1F5F9] mb-2">{service.title}</h3>
                <p className="text-[#527076] dark:text-[#94A3B8] text-sm leading-relaxed mb-4">{service.description}</p>

                <ul className="space-y-2 text-left text-sm text-[#527076] dark:text-[#94A3B8]">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <span className="w-1.5 h-1.5 rounded-full bg-teal-500 dark:bg-teal-400 flex-shrink-0 mt-0.5 me-2" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="/reservar"
                  className="mt-4 inline-flex items-center gap-2 text-teal-600 font-medium transition-colors hover:dark:text-teal-400 underline"
                >
                  Reservar cita
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}