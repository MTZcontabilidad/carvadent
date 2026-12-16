import {
  Appointment,
  ClinicNotification,
  DateOption,
  RoutineFocus,
  RoutineTask,
  ServiceItem,
  Specialist,
} from '../types/clinic';
import arancel from './arancel.json';
import negocio from './negocio.json'; // lo actualiza el bot: horario, días y bloqueos

export const HORARIO = negocio.horario;

export const ARANCEL = arancel;

function precio(nombre: string): number {
  const item = arancel.find((a) => a.nombre === nombre);
  if (!item) throw new Error(`No está en el arancel: ${nombre}`);
  return item.precio;
}
const EXAMEN = precio('Examen Inicial, plan de tratamiento y presupuesto');

const clpFormatter = new Intl.NumberFormat('es-CL', {
  style: 'currency',
  currency: 'CLP',
  maximumFractionDigits: 0,
});

export function formatCLP(amount: number): string {
  return clpFormatter.format(Math.round(amount));
}

export const CLINIC_INFO = {
  commercialName: 'CarvaDent',
  legalName: 'Servicios Odontológicos Claudia Marcela Carvajal Espinoza E.I.R.L.',
  rut: '77.096.296-K',
  activity: 'Centro de Atención Odontológica y Estética Facial',
  address: 'Sargento Aldea 1666, Iquique',
  city: 'Iquique, Región de Tarapacá',
  representative: 'Dra. Claudia Marcela Carvajal Espinoza',
  // Número del asistente de WhatsApp, solo dígitos con 56. Vacío = reservas apagadas.
  whatsapp: '56935268830' as string,
};

export function waLink(text: string): string {
  return CLINIC_INFO.whatsapp ? `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}` : '';
}

export const SPECIALISTS: Specialist[] = [
  {
    id: 'dr-claudia',
    name: 'Dra. Claudia Carvajal Espinoza',
    role: 'Directora Clínica · Odontología y Estética Facial',
    location: 'Sargento Aldea 1666, Iquique',
    consultationFee: EXAMEN,
    avatarVariant: 'emma',
    bio: 'Cirujano Dentista y representante de la clínica.',
  },

];

export const SERVICES: ServiceItem[] = [
  {
    id: 'radiance-whitening',
    title: 'Blanqueamiento Dental',
    shortTitle: 'Blanqueamiento',
    tagline: 'Blanqueamiento LED en la consulta.',
    category: 'Odontología',
    visualId: 'whitening',
    startingPrice: precio('Blanqueamiento LED'),
    consultationFee: EXAMEN,
    description:
      'Blanqueamiento dental con luz LED. En el examen inicial se revisa si es adecuado para ti.',
    recommendedSpecialistId: 'dr-claudia',
    popular: true,
  },
  {
    id: 'facial-harmonization',
    title: 'Estética Facial',
    shortTitle: 'Estética Facial',
    tagline: 'Tratamientos de estética facial.',
    category: 'Estética Facial',
    visualId: 'hydration',
    startingPrice: precio('Mesoterapia'),
    desde: true,
    consultationFee: EXAMEN,
    description:
      'Mesoterapia, toxina botulínica, ácido hialurónico y otros. Revisa cada valor en el arancel.',
    recommendedSpecialistId: 'dr-claudia',
    popular: true,
  },
  {
    id: 'deep-hygiene-spa',
    title: 'Limpieza Dental (Destartraje)',
    shortTitle: 'Limpieza Dental',
    tagline: 'Remoción de sarro.',
    category: 'Preventivo',
    visualId: 'cleaning',
    startingPrice: precio('Destartraje supra/subgingival total'),
    consultationFee: EXAMEN,
    description:
      'Destartraje supra y subgingival total.',
    recommendedSpecialistId: 'dr-claudia',
    popular: true,
  },
  {
    id: 'precision-implant',
    title: 'Coronas y Prótesis',
    shortTitle: 'Coronas',
    tagline: 'Rehabilitación dental.',
    category: 'Restaurativo',
    visualId: 'implant',
    startingPrice: precio('Prótesis Acrílica'),
    desde: true,
    consultationFee: EXAMEN,
    description:
      'Coronas, prótesis fijas y removibles. Los valores incluyen laboratorio.',
    recommendedSpecialistId: 'dr-claudia',
    popular: true,
  },
  {
    id: 'preventive-diagnostics',
    title: 'Examen Inicial',
    shortTitle: 'Examen Inicial',
    tagline: 'Plan de tratamiento y presupuesto.',
    category: 'Preventivo',
    visualId: 'diagnostics',
    startingPrice: EXAMEN,
    consultationFee: EXAMEN,
    description:
      'Examen inicial con plan de tratamiento y presupuesto.',
    recommendedSpecialistId: 'dr-claudia',
    popular: false,
  },
];

// Próximos 6 días con atención, según la agenda del bot
const iso = (d: Date) => d.toLocaleDateString('en-CA');
const bloqueado = (f: string) => (negocio.bloqueos as string[]).some((r) => { const [a, b = a] = r.split('..'); return f >= a && f <= b; });
export const DATE_OPTIONS: DateOption[] = Array.from({ length: 180 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i + 1);
  return d;
})
  .filter((d) => negocio.dias.includes(String(d.getDay() || 7)) && !bloqueado(iso(d)))
  .slice(0, 6)
  .map((d) => {
    const txt = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('es-CL', o).replace('.', '');
    return {
      id: d.toDateString(),
      dayName: txt({ weekday: 'short' }),
      dayNumber: String(d.getDate()),
      month: txt({ month: 'short' }),
      fullDate: txt({ weekday: 'long', day: 'numeric', month: 'long' }),
      unavailableSlots: [],
    };
  });

const minutos = (h: string) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3));
export const TIME_SLOTS: string[] = Array.from(
  { length: Math.floor((minutos(negocio.fin) - minutos(negocio.inicio)) / negocio.duracion_min) },
  (_, i) => {
    const m = minutos(negocio.inicio) + i * negocio.duracion_min;
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  },
);

export const INITIAL_APPOINTMENTS: Appointment[] = [];

export const INITIAL_NOTIFICATIONS: ClinicNotification[] = [];

export const DEFAULT_ROUTINE_TASKS: RoutineTask[] = [
  {
    id: 'rt-brush-am',
    title: 'Cepillado suave de 2 minutos + lengua',
    tip: 'Usa cepillo de cerdas extrasuaves en ángulo de 45° hacia la encía sin presionar en exceso.',
    timeOfDay: 'Mañana',
    area: 'Higiene Dental',
    focuses: ['Combinada', 'Dental', 'Post-Blanqueamiento'],
    completed: false,
  },
  {
    id: 'rt-spf',
    title: 'Protector solar facial FPS 50+ (clima Iquique)',
    tip: 'Reaplica cada 3 horas para proteger el colágeno y prolongar resultados de estética facial.',
    timeOfDay: 'Mañana',
    area: 'Estética Facial',
    focuses: ['Combinada', 'Estética Facial'],
    completed: false,
  },
  {
    id: 'rt-stain-guard',
    title: 'Enjuague con agua tras café, té o frutos oscuros',
    tip: 'Neutraliza pigmentos en los primeros 5 minutos y ayuda a mantener el tono de tu blanqueamiento.',
    timeOfDay: 'Tarde',
    area: 'Higiene Dental',
    focuses: ['Combinada', 'Dental', 'Post-Blanqueamiento'],
    completed: false,
  },
  {
    id: 'rt-hydration',
    title: 'Hidratación de piel y labios (2 L de agua)',
    tip: 'Mantiene la barrera cutánea elástica y mejora la recuperación tras tratamientos de armonización.',
    timeOfDay: 'Tarde',
    area: 'Estética Facial',
    focuses: ['Combinada', 'Estética Facial', 'Post-Blanqueamiento'],
    completed: false,
  },
  {
    id: 'rt-floss-pm',
    title: 'Hilo dental e higiene interdental antes de dormir',
    tip: 'Remueve placa donde el cepillo no llega y previene inflamación gingival nocturna.',
    timeOfDay: 'Noche',
    area: 'Higiene Dental',
    focuses: ['Combinada', 'Dental', 'Post-Blanqueamiento'],
    completed: false,
  },
  {
    id: 'rt-cleanser-pm',
    title: 'Limpieza facial suave y sérum reparador nocturno',
    tip: 'Retira protector solar e impurezas urbanas con limpiador sin sulfatos y movimientos ascendentes.',
    timeOfDay: 'Noche',
    area: 'Estética Facial',
    focuses: ['Combinada', 'Estética Facial'],
    completed: false,
  },
];

export const DAILY_CLINICAL_TIPS: Record<RoutineFocus, { title: string; body: string }[]> = {
  Combinada: [
    {
      title: 'Espera 30 minutos tras comidas ácidas',
      body: 'Si tomaste jugo cítrico o café, enjuaga primero con agua y espera media hora antes de cepillarte para cuidar tu esmalte.',
    },
    {
      title: 'Cuidado facial frente a radiación costera',
      body: 'En Iquique la radiación UV refleja en el entorno todo el año: combina hidratante con ácido hialurónico y FPS 50+ cada mañana.',
    },
  ],
  Dental: [
    {
      title: 'Cambia tu cabezal cada 3 meses',
      body: 'Las cerdas abiertas limpian un 30% menos y pueden irritar tus encías. Renueva tu cepillo apenas notes desgaste.',
    },
    {
      title: 'No enjuagues todo el flúor por la noche',
      body: 'Al cepillarte antes de dormir, escupe el exceso de pasta sin enjuagar con abundante agua para reforzar el esmalte nocturno.',
    },
  ],
  'Estética Facial': [
    {
      title: 'Evita calor directo tras armonización',
      body: 'Durante las 48 horas posteriores a un tratamiento facial, evita sauna, ejercicio intenso y masajes fuertes en la zona tratada.',
    },
    {
      title: 'Descansa boca arriba para preservar firmeza',
      body: 'Dormir con funda de tela suave y buena hidratación nocturna reduce líneas de compresión en pómulos y contorno de ojos.',
    },
  ],
  'Post-Blanqueamiento': [
    {
      title: 'Dieta blanca las primeras 48 horas',
      body: 'Prefiere agua, lácteos claros, pollo, arroz y frutas peladas; evita vino tinto, café, té negro y salsa de soya para fijar el tono.',
    },
    {
      title: 'Pasta desensibilizante de apoyo',
      body: 'Si notas leve sensibilidad al frío, aplica pasta con nitrato de potasio o hidroxiapatita antes de dormir por 5 días.',
    },
  ],
};

