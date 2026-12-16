import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  ChevronRight,
  Copy,
  Moon,
  RotateCcw,
  Send,
  Sparkles,
  Sun,
  Tag,
} from 'lucide-react';
import { CLINIC_INFO, formatCLP, ARANCEL } from '../data/clinicData';
import {
  Appointment,
  MessageThread,
  ServiceCategory,
  ServiceItem,
  Specialist,
  WellnessOffer,
} from '../types/clinic';
import { ServiceVisual3D, SpecialistAvatar } from './Graphics3D';

const CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Odontología',
  'Estética Facial',
  'Preventivo',
  'Restaurativo',
];

/* ---------------- PESTAÑA SERVICIOS ---------------- */
export const ServicesTabView: React.FC<{
  services: ServiceItem[];
  onSelectService: (serviceId: string) => void;
}> = ({ services, onSelectService }) => {
  const [category, setCategory] = useState<ServiceCategory>('Todos');

  const filtered = useMemo(
    () => (category === 'Todos' ? services : services.filter((s) => s.category === category)),
    [services, category]
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-8 pb-28 md:pb-14 space-y-5 md:space-y-7">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="font-display text-[22px] md:text-[28px] font-extrabold text-[#0F292E] dark:text-[#F1F5F9] tracking-tight">
            Nuestros Servicios
          </h1>
          <p className="text-[13px] md:text-[15px] text-[#55757C] dark:text-[#94A3B8] mt-0.5">
            Valores según el arancel de la clínica.
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 py-0.5">
          {CATEGORIES.map((cat) => {
            const active = cat === category;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#15808D] text-white shadow-[0_8px_18px_rgba(21,128,141,0.25)]'
                    : 'glass-pill text-[#3B5E65] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#1D2B42]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 lg:gap-5">
        {filtered.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelectService(service.id)}
            className="w-full glass-card rounded-[24px] p-4 md:p-5 flex items-center md:flex-col md:items-start gap-3.5 md:gap-4 text-left hover:-translate-y-0.5 hover:bg-white/90 dark:hover:bg-[#1A273D]/90 active:scale-[0.99] transition-all cursor-pointer"
          >
            <div className="w-16 h-16 md:w-full md:h-28 lg:h-32 rounded-2xl bg-gradient-to-b from-[#E5F6F7] to-[#D4EFF1]/80 dark:from-[#15283C] dark:to-[#102032] border border-white dark:border-slate-700/60 flex items-center justify-center shrink-0">
              <ServiceVisual3D visualId={service.visualId} size="md" />
            </div>
            <div className="flex-1 min-w-0 w-full space-y-1">
              <p className="text-[11px] font-semibold text-[#15808D] dark:text-[#38C6D4]">
                {service.category}
              </p>
              <h2 className="font-display text-[15px] md:text-[16.5px] font-bold text-[#0F292E] dark:text-[#F1F5F9] truncate">
                {service.title}
              </h2>
              <p className="hidden md:block text-xs text-[#55757C] dark:text-[#94A3B8] line-clamp-2 leading-relaxed">
                {service.tagline}
              </p>
              <div className="pt-1 flex items-center justify-between gap-2">
                <p className="text-[12px] text-[#55757C] dark:text-[#94A3B8] tabular-nums">
                  <span className="font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                    {formatCLP(service.startingPrice)}
                  </span>
                </p>
                <span className="hidden md:inline-flex items-center gap-0.5 text-xs font-semibold text-[#15808D] dark:text-[#38C6D4] whitespace-nowrap">
                  Ver más <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
            <div className="md:hidden w-9 h-9 rounded-full bg-[#E8F6F6] dark:bg-[#152C3E] border border-white dark:border-slate-700/60 flex items-center justify-center text-[#15808D] dark:text-[#38C6D4] shrink-0">
              <ChevronRight className="w-4 h-4" />
            </div>
          </button>
        ))}
      </div>

      <section className="space-y-3">
        <h2 className="font-display text-[17px] md:text-[20px] font-bold text-[#0F292E] dark:text-[#F1F5F9]">
          Arancel
        </h2>
        {[...new Set(ARANCEL.map((a) => a.categoria))].map((cat) => (
          <details key={cat} className="glass-card rounded-[20px] px-4 py-3">
            <summary className="cursor-pointer text-sm font-bold text-[#0F292E] dark:text-[#F1F5F9]">{cat}</summary>
            <ul className="mt-2 divide-y divide-[#15808D]/10">
              {ARANCEL.filter((a) => a.categoria === cat).map((a) => (
                <li key={a.nombre} className="py-2 flex justify-between gap-3 text-[13px] text-[#3B5E65] dark:text-[#CBD5E1]">
                  <span>{a.nombre}</span>
                  <span className="font-semibold tabular-nums whitespace-nowrap">{formatCLP(a.precio)}</span>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <p className="text-xs text-[#55757C] dark:text-[#94A3B8]">
          Valores referenciales en pesos chilenos. El presupuesto definitivo se entrega en el examen inicial.
        </p>
      </section>
    </div>
  );
};

/* ---------------- PESTAÑA PERFIL ---------------- */
export const ProfileTabView: React.FC<{
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
  appointments: Appointment[];
  savedServiceIds: string[];
  services: ServiceItem[];
  onSelectService: (serviceId: string) => void;
  onOpenAppointments: () => void;
  onReplayOnboarding: () => void;
}> = ({
  theme,
  onChangeTheme,
  appointments,
  savedServiceIds,
  services,
  onSelectService,
  onOpenAppointments,
  onReplayOnboarding,
}) => {
  const upcomingCount = appointments.filter((a) => a.status === 'Confirmada').length;
  const completedCount = appointments.filter((a) => a.status === 'Completada').length;
  const savedServices = services.filter((s) => savedServiceIds.includes(s.id));

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-8 pb-28 md:pb-14 space-y-6">
      <h1 className="font-display text-[22px] md:text-[28px] font-extrabold text-[#0F292E] dark:text-[#F1F5F9] tracking-tight">
        Mi espacio
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Columna izquierda */}
        <div className="md:col-span-5 space-y-4">
          {/* Selector de Apariencia (Claro / Oscuro) */}
          <section
            aria-label="Apariencia de la aplicación"
            className="glass-card rounded-[24px] p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-sm md:text-base font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                  Apariencia
                </h2>
                <p className="text-xs text-[#55757C] dark:text-[#94A3B8] mt-0.5">
                  {theme === 'dark'
                    ? 'Modo oscuro activo · Azul pizarra y carbón'
                    : 'Modo claro activo · Estética cristalina'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#E5F6F7] dark:bg-[#152C3E] border border-white dark:border-[#38C6D4]/25 flex items-center justify-center text-[#15808D] dark:text-[#38C6D4] shrink-0">
                {theme === 'dark' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px]" />}
              </div>
            </div>

            <div
              role="radiogroup"
              aria-label="Modo de visualización"
              className="grid grid-cols-2 gap-1.5 p-1.5 rounded-full bg-white/75 dark:bg-[#0D1522]/85 border border-white dark:border-slate-700/60"
            >
              <button
                type="button"
                role="radio"
                aria-checked={theme === 'light'}
                onClick={() => onChangeTheme('light')}
                className={`min-h-[42px] px-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  theme === 'light'
                    ? 'bg-[#15808D] text-white shadow-[0_6px_16px_rgba(21,128,141,0.28)]'
                    : 'text-[#4C6C72] dark:text-[#94A3B8] hover:text-[#0F292E] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Sun className="w-4 h-4 shrink-0" />
                <span>Modo Claro</span>
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={theme === 'dark'}
                onClick={() => onChangeTheme('dark')}
                className={`min-h-[42px] px-3 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  theme === 'dark'
                    ? 'bg-[#15808D] text-white shadow-[0_6px_16px_rgba(21,128,141,0.34)]'
                    : 'text-[#4C6C72] dark:text-[#94A3B8] hover:text-[#0F292E] dark:hover:text-[#F1F5F9]'
                }`}
              >
                <Moon className="w-4 h-4 shrink-0" />
                <span>Modo Oscuro</span>
              </button>
            </div>
          </section>

          <button
            type="button"
            onClick={onReplayOnboarding}
            className="w-full glass-card rounded-full min-h-[48px] px-5 text-sm font-semibold text-[#15808D] dark:text-[#38C6D4] flex items-center justify-center gap-2 hover:bg-white/95 dark:hover:bg-[#1A273D]/90 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ver pantalla de bienvenida</span>
          </button>
        </div>

        {/* Columna derecha */}
        <div className="md:col-span-7 space-y-5">
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
              <h2 className="font-display text-[15px] md:text-[17px] font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                Servicios Guardados
              </h2>
            </div>

            {savedServices.length === 0 ? (
              <div className="glass-card rounded-[22px] p-5 text-xs text-[#55757C] dark:text-[#94A3B8]">
                Toca el ícono de marcador en cualquier servicio para guardar tus tratamientos favoritos aquí.
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedServices.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => onSelectService(svc.id)}
                    className="w-full glass-card rounded-[20px] p-4 flex items-center justify-between gap-3 text-left hover:bg-white/90 dark:hover:bg-[#1A273D]/90 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#0F292E] dark:text-[#F1F5F9] truncate">
                        {svc.title}
                      </p>
                      <p className="text-xs text-[#55757C] dark:text-[#94A3B8] tabular-nums">
                        Desde {formatCLP(svc.startingPrice)}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4] shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </section>

          <section className="glass-card rounded-[24px] p-5 space-y-2.5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
              <h2 className="font-display text-sm md:text-base font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                Datos de la Clínica
              </h2>
            </div>
            <div className="rounded-2xl bg-white/75 dark:bg-[#142032]/85 border border-white dark:border-slate-700/60 p-3.5 space-y-1.5 text-xs text-[#4C6C72] dark:text-[#CBD5E1]">
              <p className="font-display font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                {CLINIC_INFO.legalName}
              </p>
              <p>{CLINIC_INFO.activity}</p>
              <p>Representante Clínica: {CLINIC_INFO.representative}</p>
              <p>Casa Matriz: {CLINIC_INFO.address}</p>
              <p className="tabular-nums">RUT Empresa: {CLINIC_INFO.rut}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
