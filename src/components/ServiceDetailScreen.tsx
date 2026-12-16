import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  Clock,
  Info,
  Star,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatCLP } from '../data/clinicData';
import { ServiceItem, Specialist } from '../types/clinic';
import { ServiceVisual3D, SpecialistAvatar } from './Graphics3D';
import { Filas } from './Arancel';

const CATEGORIAS: Record<string, string[]> = {
  'radiance-whitening': ['Periodoncia'],
  'facial-harmonization': ['Estética Facial'],
  'deep-hygiene-spa': ['Periodoncia', 'Prevención'],
  'precision-implant': ['Rehabilitación'],
  'preventive-diagnostics': ['General'],
};

interface ServiceDetailScreenProps {
  service: ServiceItem;
  specialist: Specialist;
  isSaved: boolean;
  onToggleSave: (serviceId: string) => void;
  onBack: () => void;
  onReserve: (serviceId: string, specialistId: string) => void;
}

export const ServiceDetailScreen: React.FC<ServiceDetailScreenProps> = ({
  service,
  specialist,
  isSaved,
  onToggleSave,
  onBack,
  onReserve,
}) => {
  const [showPriceInfo, setShowPriceInfo] = useState(false);

  return (
    <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 md:pt-8 pb-28 md:pb-16">
      {/* Barra superior de acciones */}
      <div className="flex items-center justify-between mb-5 md:mb-7">
        <button
          type="button"
          onClick={onBack}
          aria-label="Volver"
          className="glass-pill min-h-[44px] px-3.5 md:px-4 rounded-full inline-flex items-center gap-2 text-[#111B2C] dark:text-[#F1F5F9] hover:bg-white dark:hover:bg-[#1D2B42] active:scale-95 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="hidden sm:inline text-sm font-semibold">Volver</span>
        </button>

        <button
          type="button"
          onClick={() => onToggleSave(service.id)}
          aria-label={isSaved ? 'Quitar de guardados' : 'Guardar servicio'}
          aria-pressed={isSaved}
          className={`min-h-[44px] px-3.5 md:px-4 rounded-full inline-flex items-center gap-2 transition-all cursor-pointer ${
            isSaved
              ? 'bg-[#2956A4] text-white shadow-[0_8px_20px_rgba(41,86,164,0.28)]'
              : 'glass-pill text-[#111B2C] dark:text-[#F1F5F9] hover:bg-white dark:hover:bg-[#1D2B42]'
          }`}
        >
          <Bookmark className="w-[18px] h-[18px]" fill={isSaved ? 'currentColor' : 'none'} />
          <span className="hidden sm:inline text-xs font-semibold">
            {isSaved ? 'Guardado' : 'Guardar'}
          </span>
        </button>
      </div>

      {/* Layout de 2 columnas desde md: (768px) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* COLUMNA IZQUIERDA (7 cols desde md:) */}
        <div className="md:col-span-7 space-y-5 lg:space-y-6">
          {/* Tarjeta Hero */}
          <div className="relative overflow-hidden rounded-[28px] md:rounded-[32px] border border-white/90 dark:border-slate-700/60 bg-gradient-to-br from-[#D7E0EF] via-[#E9EEF7] to-[#CDD7E8] dark:from-[#122033] dark:via-[#16293E] dark:to-[#102332] p-6 lg:p-8 shadow-[0_14px_34px_rgba(41,86,164,0.1)] dark:shadow-[0_18px_42px_rgba(2,6,14,0.5)]">
            <div className="relative flex items-center justify-between gap-4">
              <div className="max-w-[62%] md:max-w-[65%] space-y-2.5 z-10">
                <p className="text-xs font-semibold text-[#2956A4] dark:text-[#4174CB]">
                  {service.category}
                </p>
                <h1 className="font-display text-[24px] sm:text-[28px] lg:text-[34px] leading-[1.15] font-extrabold text-[#111B2C] dark:text-[#F8FAFC] tracking-tight">
                  {service.title}
                </h1>
                <p className="text-[13.5px] lg:text-[15px] leading-relaxed text-[#45526A] dark:text-[#CBD5E1]">
                  {service.tagline}
                </p>
                <div className="w-10 h-[2.5px] rounded-full bg-[#2956A4]/45 dark:bg-[#4174CB]/55 pt-0.5" />
              </div>

              <div className="relative w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 -mr-2 flex items-center justify-center shrink-0">
                <div className="absolute inset-3 rounded-full bg-white/75 dark:bg-[#4174CB]/15 blur-xl" />
                <div className="relative z-10 lg:scale-115">
                  <ServiceVisual3D visualId={service.visualId} size="lg" animated />
                </div>
              </div>
            </div>
          </div>

          {/* Acerca del Servicio */}
          <section className="glass-card rounded-[28px] p-5 lg:p-7 space-y-4">
            <h2 className="font-display text-[17px] lg:text-[20px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Acerca del servicio
            </h2>
            <p className="text-[14px] lg:text-[15px] leading-relaxed text-[#4A576C] dark:text-[#CBD5E1]">
              {service.description}
            </p>
          </section>

          <section className="glass-card rounded-[28px] p-5 lg:p-7 space-y-2">
            <h2 className="font-display text-[17px] lg:text-[20px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Precios relacionados
            </h2>
            <Filas categorias={CATEGORIAS[service.id] ?? []} />
          </section>

          {/* Especialista Líder (solo móvil; desde md: va en tarjeta derecha) */}
          <section className="space-y-2 md:hidden">
            <h2 className="font-display text-[14.5px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Especialista a cargo
            </h2>
            <button
              type="button"
              onClick={() => onReserve(service.id, specialist.id)}
              className="w-full glass-card rounded-[22px] p-3.5 flex items-center gap-3 text-left hover:bg-white/90 dark:hover:bg-[#1A273D]/90 transition-colors cursor-pointer"
            >
              <SpecialistAvatar variant={specialist.avatarVariant} name={specialist.name} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="font-display text-sm font-bold text-[#111B2C] dark:text-[#F1F5F9] truncate">
                  {specialist.name}
                </p>
                <p className="text-xs text-[#57647A] dark:text-[#94A3B8] truncate tabular-nums">
                  {specialist.role}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] whitespace-nowrap shrink-0">
                Elegir
              </span>
            </button>
          </section>
        </div>

        {/* PANEL LATERAL FIJO DE RESERVA (Visible desde tablet/escritorio md:) */}
        <aside className="hidden md:block md:col-span-5 md:sticky md:top-24">
          <div className="glass-card-strong rounded-[28px] lg:rounded-[30px] p-5 lg:p-7 space-y-5 lg:space-y-6">
            <div className="flex items-end justify-between pb-4 lg:pb-5 border-b border-[#2956A4]/12 dark:border-slate-700/60 gap-2">
              <div>
                <span className="block text-xs font-medium text-[#5D6A81] dark:text-[#94A3B8]">
                  Desde
                </span>
                <span className="font-display text-[28px] lg:text-[34px] font-extrabold text-[#111B2C] dark:text-[#F8FAFC] tabular-nums leading-tight">
                  {formatCLP(service.startingPrice)}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-xs font-medium text-[#5D6A81] dark:text-[#94A3B8]">
                  Evaluación
                </span>
                <span className="font-display text-base lg:text-lg font-bold text-[#2956A4] dark:text-[#4174CB] tabular-nums">
                  {formatCLP(service.consultationFee)}
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-[#57647A] dark:text-[#94A3B8]">
                Especialista recomendado
              </p>
              <div className="rounded-[22px] bg-white/80 dark:bg-[#162235]/85 border border-white dark:border-slate-700/60 p-3.5 lg:p-4 flex items-center gap-3">
                <SpecialistAvatar variant={specialist.avatarVariant} name={specialist.name} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[14.5px] lg:text-[15px] font-bold text-[#111B2C] dark:text-[#F1F5F9] truncate">
                    {specialist.name}
                  </p>
                  <p className="text-xs text-[#57647A] dark:text-[#94A3B8] truncate">
                    {specialist.role}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#4E5B70] dark:text-[#CBD5E1] rounded-2xl bg-[#EAEEF6]/80 dark:bg-[#13293A]/85 border border-white dark:border-[#4174CB]/20 p-3.5">
              Valor referencial según arancel. El presupuesto definitivo se entrega en el examen inicial.
            </p>

            <button
              type="button"
              onClick={() => onReserve(service.id, specialist.id)}
              className="teal-cta w-full min-h-[52px] px-6 rounded-full text-white font-display font-semibold text-[15px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Reservar este servicio</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </button>
          </div>
        </aside>
      </div>

      {/* Aviso informativo de tarifa en móvil */}
      <AnimatePresence>
        {showPriceInfo && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="md:hidden fixed bottom-[88px] left-5 right-5 z-30 glass-card-strong rounded-2xl p-3.5 text-xs text-[#3A475E] dark:text-[#CBD5E1] leading-relaxed"
          >
            Valor referencial según arancel. El presupuesto definitivo se entrega en el examen inicial.
          </motion.div>
        )}
      </AnimatePresence>

      {/* Barra inferior fija exclusiva para móvil */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-20 px-4 py-3.5 bg-white/88 dark:bg-[#0D1522]/92 backdrop-blur-xl border-t border-white/95 dark:border-slate-700/60 shadow-[0_-8px_24px_rgba(41,86,164,0.08)] dark:shadow-[0_-10px_28px_rgba(2,6,14,0.55)] flex items-center justify-between gap-3">
        <div className="shrink-0">
          <span className="block text-[11px] font-medium text-[#5D6A81] dark:text-[#94A3B8]">
            Desde
          </span>
          <div className="flex items-center gap-1">
            <span className="font-display text-[20px] font-extrabold text-[#111B2C] dark:text-[#F8FAFC] tabular-nums leading-none">
              {formatCLP(service.startingPrice)}
            </span>
            <button
              type="button"
              onClick={() => setShowPriceInfo((v) => !v)}
              aria-label="Detalles de tarifa"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#5D6A81] dark:text-[#94A3B8] hover:text-[#2956A4] dark:hover:text-[#4174CB] cursor-pointer"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onReserve(service.id, specialist.id)}
          className="teal-cta flex-1 max-w-xs min-h-[48px] px-4 rounded-full text-white font-display font-semibold text-[13.5px] flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span>Reservar servicio</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </button>
      </div>
    </div>
  );
};
