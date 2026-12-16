import arancel from './arancel.json';

export const ARANCEL = arancel;

export const CLINIC_INFO = {
  commercialName: 'CarvaDent',
  legalName: 'Servicios Odontológicos Claudia Marcela Carvajal Espinoza E.I.R.L.',
  rut: '77.096.296-K',
  doctor: 'Dra. Claudia Marcela Carvajal Espinoza',
  address: 'Sargento Aldea 1666, Iquique',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sargento+Aldea+1666%2C+Iquique',
  hours: 'Lunes a viernes, 10:00 a 19:00',
  phone: '+56 9 3526 8830',
  // Número del asistente de WhatsApp, solo dígitos con 56.
  whatsapp: '56935268830',
};

export function waLink(text: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const formatCLP = (n: number) =>
  new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n);

export const EXAMEN = ARANCEL.find((a) => a.categoria === 'General')!;

// Los textos solo nombran prestaciones que están en el arancel.
export const TRATAMIENTOS = [
  { id: 'limpieza', nombre: 'Limpieza y prevención', categorias: ['Periodoncia', 'Prevención'], texto: 'Destartraje, blanqueamiento LED, sellantes y flúor.' },
  { id: 'rehabilitacion', nombre: 'Tapaduras, coronas y prótesis', categorias: ['Rehabilitación'], texto: 'Resinas, coronas, carillas y prótesis fijas o removibles.' },
  { id: 'endodoncia', nombre: 'Tratamiento de conducto', categorias: ['Endodoncia Mecanizada'], texto: 'Endodoncia y retratamiento mecanizado.' },
  { id: 'cirugia', nombre: 'Extracciones y cirugía', categorias: ['Cirugía'], texto: 'Extracciones, muelas del juicio erupcionadas y encías.' },
  { id: 'ninos', nombre: 'Atención de niños', categorias: ['Odontopediatría'], texto: 'Limpieza, pulpotomía y pulpectomía.' },
  { id: 'estetica', nombre: 'Estética facial', categorias: ['Estética Facial'], texto: 'Toxina botulínica, ácido hialurónico, mesoterapia y papada.' },
];

export const precioDesde = (categorias: string[]) =>
  Math.min(...ARANCEL.filter((a) => categorias.includes(a.categoria)).map((a) => a.precio));

// Próximos 6 días hábiles. Los feriados los revisa el asistente al confirmar.
export function proximosDias(hoy = new Date()) {
  return Array.from({ length: 10 }, (_, i) => new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + i + 1))
    .filter((d) => d.getDay() !== 0 && d.getDay() !== 6)
    .slice(0, 6);
}

export const HORAS = ['10:00', '11:00', '12:00', '15:00', '16:00', '18:00'];
