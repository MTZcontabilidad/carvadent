import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
  Calendar,
  CalendarCheck,
  ChevronRight,
  Clock,
  HeartPulse,
  Menu,
  PhoneCall,
  Search,
  SlidersHorizontal,
  Star,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';
import { formatCLP } from '../data/clinicData';
import {
  Appointment,
  RoutineFocus,
  RoutineTask,
  ServiceCategory,
  ServiceItem,
  Specialist,
} from '../types/clinic';
import { ServiceVisual3D, SpecialistAvatar } from './Graphics3D';
import { Visitanos } from './Visitanos';
import { HealthRoutineCard } from './HealthRoutineCard';

interface HomeScreenProps {
  brandFirst: string;
  brandSecond: string;
  services: ServiceItem[];
  specialists: Specialist[];
  appointments: Appointment[];
  unreadNotifications: number;
  routineTasks: RoutineTask[];
  routineFocus: RoutineFocus;
  recommendedRoutineFocus?: RoutineFocus;
  onChangeRoutineFocus: (focus: RoutineFocus) => void;
  onToggleRoutineTask: (taskId: string) => void;
  onAddCustomRoutineTask: (
    title: string,
    area: RoutineTask['area'],
    timeOfDay: RoutineTask['timeOfDay']
  ) => void;
  onDeleteCustomRoutineTask: (taskId: string) => void;
  onResetRoutineToday: () => void;
  onSendDailySuggestion: (title: string, body: string) => void;
  onOpenMenu: () => void;
  onOpenNotifications: () => void;
  onOpenSpecialists: () => void;
  onOpenAppointments: () => void;
  onOpenServicesTab: () => void;
  onOpenPriorityCare: () => void;
  onSelectService: (serviceId: string) => void;
  onQuickBook: (serviceId?: string, specialistId?: string) => void;
  onSelectAppointment: (appointment: Appointment) => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Todos',
  'Odontología',
  'Estética Facial',
  'Preventivo',
  'Restaurativo',
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  brandFirst,
  brandSecond,
  services,
  specialists,
  appointments,
  unreadNotifications,
  routineTasks,
  routineFocus,
  recommendedRoutineFocus,
  onChangeRoutineFocus,
  onToggleRoutineTask,
  onAddCustomRoutineTask,
  onDeleteCustomRoutineTask,
  onResetRoutineToday,
  onSendDailySuggestion,
  onOpenMenu,
  onOpenNotifications,
  onOpenSpecialists,
  onOpenAppointments,
  onOpenServicesTab,
  onOpenPriorityCare,
  onSelectService,
  onQuickBook,
  onSelectAppointment,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('Todos');

  const upcomingAppointments = useMemo(
    () => appointments.filter((a) => a.status === 'Confirmada'),
    [appointments]
  );

  const nextAppointment = upcomingAppointments[0] ?? null;

  const nextSpecialist = useMemo(
    () =>
      nextAppointment
        ? specialists.find((s) => s.id === nextAppointment.specialistId) ?? specialists[0]
        : null,
    [nextAppointment, specialists]
  );

  const popularServices = useMemo(() => {
    const base = services.filter((s) => s.popular);
    return activeCategory === 'Todos'
      ? base
      : services.filter((s) => s.category === activeCategory);
  }, [services, activeCategory]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matchedServices = services.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortTitle.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
    const matchedSpecialists = specialists.filter(
      (sp) =>
        sp.name.toLowerCase().includes(q) || sp.role.toLowerCase().includes(q)
    );
    return { matchedServices, matchedSpecialists };
  }, [searchQuery, services, specialists]);

  const quickActions = [
    {
      label: 'Especialistas',
      subtitle: 'Ver equipo clínico',
      icon: Stethoscope,
      onClick: onOpenSpecialists,
    },
    {
      label: 'Servicios',
      subtitle: `${services.length} tratamientos`,
      icon: HeartPulse,
      onClick: onOpenServicesTab,
    },
    {
      label: 'Urgencia',
      subtitle: 'Atención prioritaria',
      icon: PhoneCall,
      onClick: onOpenPriorityCare,
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 md:pt-7 pb-28 md:pb-14 space-y-5 md:space-y-6">
      {/* Barra superior exclusiva para móvil (en tablet/escritorio >=768px se usa la barra superior global) */}
      <header className="flex md:hidden items-center justify-between gap-3">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Abrir menú"
          className="glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#111B2C] dark:text-[#F1F5F9] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <Menu className="w-5 h-5" strokeWidth={2} />
        </button>

        <div className="font-display text-[21px] font-bold tracking-tight text-[#111B2C] dark:text-[#F1F5F9] whitespace-nowrap">
          {brandFirst}
          <span className="text-[#2956A4] dark:text-[#4174CB]">{brandSecond}</span>
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          aria-label={`Notificaciones${unreadNotifications > 0 ? `, ${unreadNotifications} sin leer` : ''}`}
          className="relative glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#111B2C] dark:text-[#F1F5F9] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <Bell className="w-5 h-5" strokeWidth={2} />
          {unreadNotifications > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 rounded-full bg-[#2956A4] text-white text-[10px] font-bold flex items-center justify-center tabular-nums shadow-sm border border-white dark:border-[#0D1522]">
              {unreadNotifications}
            </span>
          )}
        </button>
      </header>

      {/* Buscador y filtros (en línea desde tablet/escritorio md:) */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-2.5 md:w-[340px] lg:w-[440px]">
          <div className="glass-pill flex-1 h-12 rounded-full px-4 flex items-center gap-2.5 focus-within:border-[#2956A4]/45 dark:focus-within:border-[#4174CB]/50 transition-colors">
            <Search className="w-[18px] h-[18px] text-[#5D6A81] dark:text-[#94A3B8] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar servicios o especialistas"
              aria-label="Buscar servicios o especialistas"
              className="w-full bg-transparent text-[13.5px] text-[#111B2C] dark:text-[#F1F5F9] placeholder:text-[#707D92] dark:placeholder:text-[#7E94AE] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="p-1 text-[#5D6A81] dark:text-[#94A3B8] hover:text-[#111B2C] dark:hover:text-[#F1F5F9] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-label="Filtrar categorías"
            aria-pressed={showFilters}
            className={`md:hidden w-12 h-12 rounded-full flex items-center justify-center transition-all cursor-pointer shrink-0 ${
              showFilters || activeCategory !== 'Todos'
                ? 'bg-[#2956A4] text-white shadow-[0_8px_20px_rgba(41,86,164,0.28)]'
                : 'glass-pill text-[#111B2C] dark:text-[#F1F5F9] hover:scale-105'
            }`}
          >
            <SlidersHorizontal className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Categorías visibles siempre desde md: */}
        <div
          className={`${
            showFilters ? 'flex' : 'hidden md:flex'
          } items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5`}
        >
          {CATEGORIES.map((cat) => {
            const selected = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[38px] px-3.5 lg:px-4 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#2956A4] text-white shadow-[0_6px_16px_rgba(41,86,164,0.25)]'
                    : 'glass-pill text-[#3E4B62] dark:text-[#CBD5E1] hover:bg-white/95 dark:hover:bg-[#1D2B42]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Resultados de búsqueda en vivo */}
      {searchResults ? (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[16px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Resultados de búsqueda
            </h2>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] cursor-pointer"
            >
              Limpiar
            </button>
          </div>

          {searchResults.matchedServices.length === 0 &&
          searchResults.matchedSpecialists.length === 0 ? (
            <div className="glass-card rounded-[24px] p-8 text-center">
              <p className="text-sm font-semibold text-[#111B2C] dark:text-[#F1F5F9]">
                Sin resultados
              </p>
              <p className="text-xs text-[#5D6A81] dark:text-[#94A3B8] mt-1">
                Prueba buscando blanqueamiento, estética facial, limpieza o Dra. Claudia.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.matchedServices.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="w-full glass-card rounded-[22px] p-4 flex items-center gap-3.5 text-left hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#E4EAF4] dark:bg-[#15283C] flex items-center justify-center shrink-0">
                    <ServiceVisual3D visualId={service.visualId} size="sm" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-bold text-[#111B2C] dark:text-[#F1F5F9] truncate">
                      {service.title}
                    </p>
                    <p className="text-xs text-[#5D6A81] dark:text-[#94A3B8] truncate tabular-nums">
                      {service.category} · Desde {formatCLP(service.startingPrice)}
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#2956A4] dark:text-[#4174CB] shrink-0" />
                </button>
              ))}

              {searchResults.matchedSpecialists.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => onQuickBook(undefined, sp.id)}
                  className="w-full glass-card rounded-[22px] p-4 flex items-center gap-3.5 text-left hover:scale-[1.01] transition-transform cursor-pointer"
                >
                  <SpecialistAvatar variant={sp.avatarVariant} name={sp.name} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm font-bold text-[#111B2C] dark:text-[#F1F5F9] truncate">
                      {sp.name}
                    </p>
                    <p className="text-xs text-[#5D6A81] dark:text-[#94A3B8] truncate tabular-nums">
                      {sp.role}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] shrink-0">
                    Reservar
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      ) : (
        /* Layout adaptable de 12 columnas desde md: (768px) */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-7 items-start">
          {/* COLUMNA PRINCIPAL IZQUIERDA (8 cols desde md:) */}
          <div className="md:col-span-8 space-y-5 lg:space-y-6">
            {/* Banner Hero Promocional */}
            <section className="relative overflow-hidden rounded-[26px] md:rounded-[30px] border border-white/90 dark:border-slate-700/60 bg-gradient-to-br from-[#D8E1EE] via-[#ECF0F7] to-[#C4D0E5] dark:from-[#122033] dark:via-[#16293E] dark:to-[#102332] p-5 md:p-7 lg:p-9 shadow-[0_14px_34px_rgba(41,86,164,0.1)] dark:shadow-[0_18px_42px_rgba(2,6,14,0.5)]">
              <div className="pointer-events-none absolute -right-6 -bottom-10 w-44 h-44 md:w-60 md:h-60 rounded-full bg-white/55 dark:bg-[#4174CB]/12 blur-2xl" />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div className="max-w-[66%] md:max-w-[68%] space-y-2 md:space-y-3">
                  <h1 className="font-display text-[20px] sm:text-[23px] md:text-[26px] lg:text-[32px] leading-[1.16] font-extrabold text-[#111B2C] dark:text-[#F8FAFC] tracking-tight">
                    Odontología y Estética Facial en Iquique.
                  </h1>
                  <p className="text-[12.5px] md:text-[14px] lg:text-[15px] leading-relaxed text-[#414F67] dark:text-[#CBD5E1] max-w-lg">
                    Atención personalizada junto a la Dra. Claudia Carvajal Espinoza en Sargento Aldea 1666.
                  </p>
                  <div className="pt-1.5 md:pt-2 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onQuickBook()}
                      className="teal-cta min-h-[42px] md:min-h-[46px] px-5 md:px-6 py-2 rounded-full text-white text-[13px] md:text-[14px] font-semibold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                    >
                      <span>Reservar hora</span>
                      <ArrowRight className="w-4 h-4 hidden sm:inline" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenServicesTab}
                      className="hidden sm:inline-flex min-h-[42px] md:min-h-[46px] px-4 md:px-5 rounded-full bg-white/75 dark:bg-[#192A40]/85 border border-white dark:border-slate-600/60 text-[13px] font-semibold text-[#2956A4] dark:text-[#4174CB] hover:bg-white dark:hover:bg-[#223753] transition-colors items-center whitespace-nowrap cursor-pointer"
                    >
                      Ver servicios
                    </button>
                  </div>
                </div>

                {/* Gráfico 3D flotante */}
                <div className="w-[104px] h-[108px] sm:w-[128px] sm:h-[128px] lg:w-[164px] lg:h-[164px] -mr-2 md:mr-1 flex items-center justify-center shrink-0">
                  <div className="md:scale-110 lg:scale-125">
                    <ServiceVisual3D visualId="whitening" size="lg" animated />
                  </div>
                </div>
              </div>
            </section>

            {/* Accesos Rápidos (4 Tarjetas Glass) */}
            <section aria-label="Accesos rápidos" className="grid grid-cols-3 gap-2.5 md:gap-3.5">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    type="button"
                    onClick={action.onClick}
                    className="glass-card rounded-[20px] md:rounded-[22px] py-3.5 px-1.5 md:p-3.5 lg:p-4 flex flex-col items-center md:items-start justify-center gap-2 md:gap-2.5 hover:-translate-y-0.5 hover:bg-white/90 dark:hover:bg-[#1A273D]/90 active:scale-[0.97] transition-all cursor-pointer text-center md:text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#E4EAF4] dark:bg-[#152C3E] border border-white dark:border-[#4174CB]/25 flex items-center justify-center text-[#2956A4] dark:text-[#4174CB] shadow-[inset_0_2px_6px_rgba(255,255,255,0.9)] dark:shadow-none">
                      <Icon className="w-[19px] h-[19px]" strokeWidth={2} />
                    </div>
                    <div className="min-w-0 w-full">
                      <span className="block text-[11px] md:text-[13px] lg:text-[14px] font-semibold md:font-bold text-[#111B2C] dark:text-[#F1F5F9] leading-tight truncate">
                        {action.label}
                      </span>
                      <span className="hidden md:block text-[11px] lg:text-xs text-[#57647A] dark:text-[#94A3B8] mt-0.5 truncate">
                        {action.subtitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </section>

            {/* Servicios Populares: Carrusel horizontal en móvil -> Grilla adaptable desde md: */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[16px] md:text-[18px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
                  {activeCategory === 'Todos' ? 'Servicios Populares' : `Servicios de ${activeCategory}`}
                </h2>
                <button
                  type="button"
                  onClick={onOpenServicesTab}
                  className="inline-flex items-center gap-0.5 text-[12.5px] md:text-[13.5px] font-semibold text-[#2956A4] dark:text-[#4174CB] hover:text-[#153368] cursor-pointer"
                >
                  <span>Ver todos</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 items-stretch gap-3 lg:gap-4 overflow-x-auto md:overflow-visible no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0 pb-1">
                {popularServices.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="glass-card w-[118px] sm:w-[136px] md:w-auto shrink-0 rounded-[22px] md:rounded-[24px] p-3 md:p-4 flex flex-col items-center justify-between text-center gap-2.5 hover:-translate-y-1 hover:bg-white/92 dark:hover:bg-[#1A273D]/90 active:scale-[0.97] transition-all cursor-pointer"
                  >
                    <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-b from-[#E6ECF6] to-[#D6DFEF]/70 dark:from-[#15283C] dark:to-[#102032] border border-white dark:border-slate-700/60 flex items-center justify-center">
                      <ServiceVisual3D visualId={service.visualId} size="sm" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[12px] md:text-[13.5px] font-semibold md:font-bold text-[#111B2C] dark:text-[#F1F5F9] leading-snug">
                        {service.shortTitle}
                      </p>
                      <p className="text-[11px] md:text-[12px] font-semibold text-[#2956A4] dark:text-[#4174CB] tabular-nums">
                        Desde {formatCLP(service.startingPrice)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Rutina de Salud Diaria (Checklist de higiene dental y cuidado estético) */}
            <HealthRoutineCard
              tasks={routineTasks}
              focus={routineFocus}
              recommendedFocus={recommendedRoutineFocus}
              onChangeFocus={onChangeRoutineFocus}
              onToggleTask={onToggleRoutineTask}
              onAddCustomTask={onAddCustomRoutineTask}
              onDeleteCustomTask={onDeleteCustomRoutineTask}
              onResetToday={onResetRoutineToday}
              onSendDailySuggestion={onSendDailySuggestion}
            />
          </div>

          {/* BARRA LATERAL DERECHA (Visible desde tablet/escritorio md:) */}
          <aside className="md:col-span-4 space-y-5 md:sticky md:top-24">
            {/* Especialistas Disponibles */}
            <section className="hidden md:block glass-card rounded-[26px] p-4 lg:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-[16px] lg:text-[17px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
                  Nuestra especialista
                </h2>
                <button
                  type="button"
                  onClick={onOpenSpecialists}
                  className="text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Ver todos
                </button>
              </div>

              <div className="space-y-2">
                {specialists.slice(0, 3).map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onQuickBook(undefined, sp.id)}
                    className="w-full rounded-[18px] bg-white/75 dark:bg-[#162235]/85 border border-white dark:border-slate-700/60 p-2.5 lg:p-3 flex items-center gap-2.5 text-left hover:bg-white dark:hover:bg-[#1D2C44] transition-colors cursor-pointer"
                  >
                    <SpecialistAvatar variant={sp.avatarVariant} name={sp.name} size="sm" />
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-[13px] font-bold text-[#111B2C] dark:text-[#F1F5F9] truncate">
                        {sp.name}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>
            <Visitanos />
          </aside>
        </div>
      )}
    </div>
  );
};
