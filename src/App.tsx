import React, { useEffect, useMemo, useState } from 'react';
import { Bell } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  CLINIC_INFO,
  DEFAULT_ROUTINE_TASKS,
  INITIAL_APPOINTMENTS,
  INITIAL_NOTIFICATIONS,
  SERVICES,
  SPECIALISTS,
} from './data/clinicData';
import {
  Appointment,
  ClinicNotification,
  MainTab,
  RoutineFocus,
  RoutineTask,
  ScreenRoute,
} from './types/clinic';
import { BrandLogoMark } from './components/Graphics3D';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomeScreen } from './components/HomeScreen';
import { ServiceDetailScreen } from './components/ServiceDetailScreen';
import { BookingScreen } from './components/BookingScreen';
import { BottomNav } from './components/BottomNav';
import {
  ProfileTabView,
  ServicesTabView,
} from './components/SecondaryTabs';
import { HealthRoutineCard } from './components/HealthRoutineCard';
import { ActiveOverlay, Overlays } from './components/Overlays';

function splitBrandName(raw: string): [string, string] {
  const trimmed = raw.trim() || 'CarvaDent';
  if (trimmed.includes(' ')) {
    const parts = trimmed.split(/\s+/);
    const last = parts.pop() ?? '';
    return [`${parts.join(' ')} `, last];
  }
  const camelMatch = trimmed.match(/^([A-Z][a-z]+)([A-Z].*)$/);
  if (camelMatch) {
    return [camelMatch[1], camelMatch[2]];
  }
  const pivot = Math.ceil(trimmed.length / 2);
  return [trimmed.slice(0, pivot), trimmed.slice(pivot)];
}

const DESKTOP_NAV: { id: MainTab; label: string }[] = [
  { id: 'home', label: 'Inicio' },
  { id: 'services', label: 'Servicios' },
  { id: 'routine', label: 'Rutina' },
  { id: 'profile', label: 'Perfil' },
];

const ROUTINE_STORAGE_KEY = 'clinica_carvajal_routine_v1';
const THEME_STORAGE_KEY = 'clinica_carvajal_theme_v1';

export type AppTheme = 'light' | 'dark';

function loadSavedTheme(): AppTheme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignorar si localStorage no está disponible
  }
  return 'light';
}

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function loadSavedRoutine(): { focus: RoutineFocus; tasks: RoutineTask[] } {
  try {
    const raw = window.localStorage.getItem(ROUTINE_STORAGE_KEY);
    if (!raw) {
      return { focus: 'Combinada', tasks: DEFAULT_ROUTINE_TASKS };
    }
    const parsed = JSON.parse(raw) as {
      dateKey?: string;
      focus?: RoutineFocus;
      tasks?: RoutineTask[];
    };
    const validFocus: RoutineFocus =
      parsed.focus &&
      ['Combinada', 'Dental', 'Estética Facial', 'Post-Blanqueamiento'].includes(parsed.focus)
        ? parsed.focus
        : 'Combinada';

    if (!Array.isArray(parsed.tasks) || parsed.tasks.length === 0) {
      return { focus: validFocus, tasks: DEFAULT_ROUTINE_TASKS };
    }

    const isSameDay = parsed.dateKey === getTodayDateKey();
    const tasks = isSameDay
      ? parsed.tasks
      : parsed.tasks.map((task) => ({ ...task, completed: false }));

    return { focus: validFocus, tasks };
  } catch {
    return { focus: 'Combinada', tasks: DEFAULT_ROUTINE_TASKS };
  }
}

export default function App() {
  const initialRoutine = useMemo(() => loadSavedRoutine(), []);
  const [theme, setTheme] = useState<AppTheme>(() => loadSavedTheme());
  const brandName: string = CLINIC_INFO.commercialName;
  const [userName, setUserName] = useState('');
  const [route, setRoute] = useState<ScreenRoute>({ view: 'onboarding' });
  const [previousTab, setPreviousTab] = useState<MainTab>('home');
  const [overlay, setOverlay] = useState<ActiveOverlay>(null);

  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [notifications, setNotifications] = useState<ClinicNotification[]>(INITIAL_NOTIFICATIONS);
  const [savedServiceIds, setSavedServiceIds] = useState<string[]>([]);
  const [routineFocus, setRoutineFocus] = useState<RoutineFocus>(initialRoutine.focus);
  const [routineTasks, setRoutineTasks] = useState<RoutineTask[]>(initialRoutine.tasks);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignorar si localStorage no está disponible
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ROUTINE_STORAGE_KEY,
        JSON.stringify({
          dateKey: getTodayDateKey(),
          focus: routineFocus,
          tasks: routineTasks,
        })
      );
    } catch {
      // Ignorar si localStorage no está disponible en el entorno
    }
  }, [routineFocus, routineTasks]);

  const recommendedRoutineFocus = useMemo<RoutineFocus>(() => {
    const nextConfirmed = appointments.find((a) => a.status === 'Confirmada');
    if (!nextConfirmed) return 'Combinada';
    if (nextConfirmed.serviceId === 'radiance-whitening') return 'Post-Blanqueamiento';
    if (nextConfirmed.serviceId === 'facial-harmonization') return 'Estética Facial';
    if (
      nextConfirmed.serviceId === 'deep-cleaning' ||
      nextConfirmed.serviceId === 'invisalign-consult' ||
      nextConfirmed.serviceId === 'dental-implant'
    ) {
      return 'Dental';
    }
    return 'Combinada';
  }, [appointments]);

  const [brandFirst, brandSecond] = useMemo(() => splitBrandName(brandName), [brandName]);

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const navigateToTab = (tab: MainTab) => {
    setPreviousTab(tab);
    setRoute({ view: 'main', tab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openServiceDetail = (serviceId: string) => {
    if (route.view === 'main') {
      setPreviousTab(route.tab);
    }
    setRoute({ view: 'service-detail', serviceId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBooking = (serviceId?: string, _specialistId?: string) => {
    if (route.view === 'main') {
      setPreviousTab(route.tab);
    }
    setRoute({
      view: 'booking',
      serviceId,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSaveService = (serviceId: string) => {
    setSavedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const handleCancelAppointment = (appointmentId: string) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === appointmentId ? { ...a, status: 'Cancelada' } : a))
    );
  };

  const handleToggleRoutineTask = (taskId: string) => {
    setRoutineTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAddCustomRoutineTask = (
    title: string,
    area: RoutineTask['area'],
    timeOfDay: RoutineTask['timeOfDay']
  ) => {
    const newTask: RoutineTask = {
      id: `custom-${Date.now()}`,
      title,
      tip: 'Hábito personalizado agregado a tu rutina diaria en CarvaDent.',
      timeOfDay,
      area,
      focuses: ['Combinada', 'Dental', 'Estética Facial', 'Post-Blanqueamiento'],
      completed: false,
      custom: true,
    };
    setRoutineTasks((prev) => [newTask, ...prev]);
  };

  const handleDeleteCustomRoutineTask = (taskId: string) => {
    setRoutineTasks((prev) => prev.filter((task) => task.id !== taskId));
  };

  const handleResetRoutineToday = () => {
    setRoutineTasks((prev) => prev.map((task) => ({ ...task, completed: false })));
  };

  const handleSendDailySuggestion = (title: string, body: string) => {
    setNotifications((prev) => [
      {
        id: `routine-tip-${Date.now()}`,
        title,
        body,
        time: 'Ahora',
        read: false,
      },
      ...prev,
    ]);
  };

  const screenKey =
    route.view === 'main'
      ? `main-${route.tab}`
      : route.view === 'service-detail'
        ? `detail-${route.serviceId}`
        : route.view;

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-[100dvh] w-full flex flex-col overflow-x-clip bg-gradient-to-br from-[#E3E9F3] via-[#F4F6FA] to-[#DDE4EF] dark:from-[#0A1019] dark:via-[#0F1724] dark:to-[#0C141F] transition-colors duration-200">
      {/* Orbes suaves ambientales */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-[#8FABDC]/30 dark:bg-[#2956A4]/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-28 -right-24 w-[480px] h-[480px] rounded-full bg-[#6287C7]/22 dark:bg-[#1E3A5F]/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/3 right-1/4 w-[320px] h-[320px] rounded-full bg-white/55 dark:bg-[#2B5AAC]/10 blur-3xl"
      />

      {/* Barra de Navegación Superior Adaptable (Visible desde tablet/escritorio md: 768px) */}
      {route.view !== 'onboarding' && (
        <header className="hidden md:block sticky top-0 z-30 bg-white/75 dark:bg-[#0D1522]/82 backdrop-blur-xl border-b border-white/85 dark:border-slate-700/50 shadow-[0_6px_24px_rgba(41,86,164,0.06)] dark:shadow-[0_10px_28px_rgba(2,6,14,0.45)] transition-colors">
          <div className="w-full max-w-[1280px] mx-auto px-5 lg:px-8 h-[70px] flex items-center justify-between gap-6 lg:gap-8">
            {/* Zona 1: Marca */}
            <button
              type="button"
              onClick={() => navigateToTab('home')}
              className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BrandLogoMark className="w-8 h-8" />
              <span className="font-display text-[20px] lg:text-[21px] font-bold tracking-tight text-[#111B2C] dark:text-[#F1F5F9]">
                {brandFirst}
                <span className="text-[#2956A4] dark:text-[#4174CB]">{brandSecond}</span>
              </span>
            </button>

            {/* Zona 2: Enlaces limpios en una sola línea */}
            <nav aria-label="Navegación principal" className="flex items-center gap-4 lg:gap-7">
              {DESKTOP_NAV.map((item) => {
                const isActive = route.view === 'main' && route.tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateToTab(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative py-1 text-[13.5px] lg:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#2956A4] dark:text-[#4174CB]'
                        : 'text-[#4E5B70] hover:text-[#111B2C] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="desktopNavUnderline"
                        className="absolute left-0 right-0 -bottom-1 h-[2.5px] rounded-full bg-[#2956A4] dark:bg-[#4174CB]"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zona 3: Notificaciones y CTA principal */}
            <div className="flex items-center gap-2.5 lg:gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setOverlay('notifications')}
                aria-label={`Notificaciones${unreadNotifications > 0 ? `, ${unreadNotifications} sin leer` : ''}`}
                className="relative glass-pill w-10 h-10 lg:w-11 lg:h-11 rounded-full flex items-center justify-center text-[#111B2C] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#1D2B42] transition-colors cursor-pointer"
              >
                <Bell className="w-[18px] h-[18px]" />
                {unreadNotifications > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#2956A4] text-white text-[10px] font-bold flex items-center justify-center tabular-nums border border-white dark:border-[#0D1522]">
                    {unreadNotifications}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => openBooking()}
                className="teal-cta min-h-[42px] px-4 lg:px-5 rounded-full text-white text-[13px] lg:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reservar hora
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Contenido Principal Centrado (max-width: 1280px) */}
      <main className="relative z-10 flex-1 w-full max-w-[1280px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={screenKey}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {route.view === 'onboarding' && (
              <OnboardingScreen
                brandFirst={brandFirst}
                brandSecond={brandSecond}
                onComplete={(signedInName) => {
                  if (signedInName) setUserName(signedInName);
                  navigateToTab('home');
                }}
              />
            )}

            {route.view === 'main' && route.tab === 'home' && (
              <HomeScreen
                brandFirst={brandFirst}
                brandSecond={brandSecond}
                services={SERVICES}
                specialists={SPECIALISTS}
                appointments={appointments}
                unreadNotifications={unreadNotifications}
                onOpenMenu={() => setOverlay('menu')}
                onOpenNotifications={() => setOverlay('notifications')}
                onOpenSpecialists={() => setOverlay('specialists')}
                onOpenAppointments={() => setOverlay('appointments')}
                onOpenServicesTab={() => navigateToTab('services')}
                onOpenPriorityCare={() => setOverlay('priority')}
                onSelectService={openServiceDetail}
                onQuickBook={(serviceId, specialistId) => openBooking(serviceId, specialistId)}
                onSelectAppointment={(apt) =>
                  setOverlay({ type: 'appointment-detail', appointmentId: apt.id })
                }
              />
            )}

            {route.view === 'main' && route.tab === 'services' && (
              <ServicesTabView services={SERVICES} onSelectService={openServiceDetail} />
            )}

            {route.view === 'main' && route.tab === 'routine' && (
              <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 pt-6 md:pt-8 pb-28 md:pb-14">
                <HealthRoutineCard
                  tasks={routineTasks}
                  focus={routineFocus}
                  recommendedFocus={recommendedRoutineFocus}
                  onChangeFocus={setRoutineFocus}
                  onToggleTask={handleToggleRoutineTask}
                  onAddCustomTask={handleAddCustomRoutineTask}
                  onDeleteCustomTask={handleDeleteCustomRoutineTask}
                  onResetToday={handleResetRoutineToday}
                  onSendDailySuggestion={handleSendDailySuggestion}
                />
              </div>
            )}

            {route.view === 'main' && route.tab === 'profile' && (
              <ProfileTabView
                theme={theme}
                onChangeTheme={setTheme}
                appointments={appointments}
                savedServiceIds={savedServiceIds}
                services={SERVICES}
                onSelectService={openServiceDetail}
                onOpenAppointments={() => setOverlay('appointments')}
                onReplayOnboarding={() => setRoute({ view: 'onboarding' })}
              />
            )}

            {route.view === 'service-detail' && (() => {
              const svc = SERVICES.find((s) => s.id === route.serviceId) ?? SERVICES[0];
              const sp =
                SPECIALISTS.find((d) => d.id === svc.recommendedSpecialistId) ?? SPECIALISTS[0];
              return (
                <ServiceDetailScreen
                  service={svc}
                  specialist={sp}
                  isSaved={savedServiceIds.includes(svc.id)}
                  onToggleSave={handleToggleSaveService}
                  onBack={() => navigateToTab(previousTab)}
                  onReserve={(serviceId, specialistId) => openBooking(serviceId, specialistId)}
                />
              );
            })()}

            {route.view === 'booking' && (
              <BookingScreen
                services={SERVICES}
                initialServiceId={route.serviceId}
                onBack={() => navigateToTab(previousTab)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Pie institucional discreto (visible en tablet/escritorio fuera de onboarding) */}
      {route.view !== 'onboarding' && (
        <footer className="hidden md:block relative z-10 border-t border-white/80 dark:border-slate-700/50 bg-white/45 dark:bg-[#0D1522]/70 backdrop-blur-md mt-auto transition-colors">
          <div className="w-full max-w-[1280px] mx-auto px-5 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-2 text-[11.5px] text-[#546074] dark:text-[#94A3B8]">
            <span>
              <strong className="font-semibold text-[#111B2C] dark:text-[#E2E8F0]">
                {CLINIC_INFO.legalName}
              </strong>{' '}
              · RUT <span className="tabular-nums">{CLINIC_INFO.rut}</span>
            </span>
            <span>
              {CLINIC_INFO.activity} · {CLINIC_INFO.address}
            </span>
          </div>
        </footer>
      )}

      {/* Barra de Navegación Inferior (Solo móvil < 768px) */}
      {route.view === 'main' && (
        <BottomNav
          activeTab={route.tab}
          onSelectTab={navigateToTab}
        />
      )}

      {/* Menús y Modales Adaptativos */}
      <Overlays
        overlay={overlay}
        brandFirst={brandFirst}
        brandSecond={brandSecond}
        userName={userName}
        notifications={notifications}
        appointments={appointments}
        specialists={SPECIALISTS}
        onClose={() => setOverlay(null)}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onCancelAppointment={handleCancelAppointment}
        onBookWithSpecialist={(specialistId) => openBooking(undefined, specialistId)}
        onNavigateTab={navigateToTab}
        onOpenOverlay={setOverlay}
        onReplayOnboarding={() => setRoute({ view: 'onboarding' })}
      />
    </div>
    </MotionConfig>
  );
}
