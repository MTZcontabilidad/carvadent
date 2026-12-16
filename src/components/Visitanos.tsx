import { Clock, MapPin, MessageCircle } from 'lucide-react';
import { waLink } from '../data/clinicData';

export const Visitanos = () => (
  <section className="glass-card rounded-[26px] p-5 space-y-4 text-[13px] text-[#3E4B62] dark:text-[#CBD5E1]">
    <h2 className="font-display text-[17px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">Visítanos</h2>
    <p className="flex gap-3">
      <MapPin aria-hidden="true" className="w-5 h-5 shrink-0 text-[#2956A4]" />
      <span>
        Sargento Aldea 1666, Iquique
        <a href="https://www.google.com/maps/search/?api=1&query=Sargento+Aldea+1666%2C+Iquique" target="_blank" rel="noreferrer" className="block font-semibold text-[#2956A4] hover:underline">Ver en el mapa</a>
      </span>
    </p>
    <p className="flex gap-3">
      <Clock aria-hidden="true" className="w-5 h-5 shrink-0 text-[#2956A4]" />
      <span>Lunes a viernes, 10:00 a 19:00</span>
    </p>
    <a href={waLink('Hola, tengo una consulta.')} target="_blank" rel="noreferrer" className="teal-cta w-full min-h-[46px] rounded-full text-white font-semibold flex items-center justify-center gap-2">
      <MessageCircle aria-hidden="true" className="w-4 h-4" /> Escribir por WhatsApp
    </a>
  </section>
);
