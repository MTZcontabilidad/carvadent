import React, { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { DATE_OPTIONS, TIME_SLOTS, formatCLP, waLink } from '../data/clinicData';
import { ServiceItem } from '../types/clinic';

interface BookingScreenProps {
  services: ServiceItem[];
  initialServiceId?: string;
  onBack: () => void;
}

const chip = (on: boolean) =>
  `min-h-[46px] px-3 rounded-[16px] text-[13px] font-semibold tabular-nums cursor-pointer ${
    on ? 'bg-[#15808D] text-white' : 'glass-card text-[#0F292E] dark:text-[#F1F5F9]'
  }`;
const title = 'font-display text-[15px] md:text-[17px] font-bold text-[#0F292E] dark:text-[#F1F5F9]';

// La hora no se confirma aquí: la web arma el mensaje y el asistente de WhatsApp revisa la agenda y confirma.
export const BookingScreen: React.FC<BookingScreenProps> = ({ services, initialServiceId, onBack }) => {
  const [serviceId, setServiceId] = useState(initialServiceId ?? services[0].id);
  const [dateId, setDateId] = useState(DATE_OPTIONS[0].id);
  const [time, setTime] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState('');

  const service = services.find((s) => s.id === serviceId) ?? services[0];
  const date = DATE_OPTIONS.find((d) => d.id === dateId) ?? DATE_OPTIONS[0];
  const link = waLink(
    `Hola, quiero reservar una hora para ${service.title} el ${date.fullDate} a las ${time}.` +
      (name.trim() ? ` Mi nombre es ${name.trim()}.` : '')
  );

  return (
    <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 pt-5 md:pt-8 pb-16 space-y-5">
      <header className="flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label="Volver" className="glass-pill w-11 h-11 rounded-full flex items-center justify-center cursor-pointer text-[#0F292E] dark:text-[#F1F5F9]">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="font-display text-[20px] md:text-[24px] font-bold text-[#0F292E] dark:text-[#F1F5F9]">Reservar hora</h1>
      </header>

      <label className="block space-y-2">
        <span className={title}>Servicio</span>
        <select value={serviceId} onChange={(e) => setServiceId(e.target.value)} className="w-full h-12 px-4 rounded-2xl glass-card text-sm font-semibold text-[#15808D] dark:text-[#38C6D4] dark:bg-[#131D2D]">
          {services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}
        </select>
      </label>

      <section className="space-y-2">
        <h2 className={title}>Día que prefieres</h2>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {DATE_OPTIONS.map((d) => (
            <button key={d.id} type="button" aria-pressed={d.id === dateId} onClick={() => setDateId(d.id)} className={chip(d.id === dateId)}>
              {d.dayName} {d.dayNumber} {d.month}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h2 className={title}>Hora que prefieres</h2>
        <div className="grid grid-cols-3 gap-2">
          {TIME_SLOTS.map((t) => (
            <button key={t} type="button" aria-pressed={t === time} onClick={() => setTime(t)} className={chip(t === time)}>{t} hrs</button>
          ))}
        </div>
      </section>

      <label className="block space-y-2">
        <span className={title}>Tu nombre</span>
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" className="w-full h-12 px-4 rounded-2xl glass-card text-sm text-[#0F292E] dark:text-[#F1F5F9]" />
      </label>

      <section className="glass-card-strong rounded-[24px] p-5 space-y-3">
        <p className="flex items-center justify-between text-sm text-[#4C6C72] dark:text-[#CBD5E1]">
          <span>Valor referencial desde</span>
          <span className="font-display text-xl font-extrabold text-[#15808D] dark:text-[#38C6D4]">{formatCLP(service.startingPrice)}</span>
        </p>
        {link ? (
          <a href={link} target="_blank" rel="noreferrer" className="teal-cta w-full min-h-[52px] rounded-full text-white font-semibold text-[15px] flex items-center justify-center gap-2">
            <MessageCircle className="w-5 h-5" /> Pedir hora por WhatsApp
          </a>
        ) : (
          <p role="alert" className="text-sm font-semibold text-[#A24949] dark:text-[#F87171]">Reservas en línea no disponibles todavía.</p>
        )}
        <p className="text-xs text-[#55757C] dark:text-[#94A3B8]">Tu hora queda reservada cuando recibas la confirmación por WhatsApp.</p>
      </section>
    </div>
  );
};
