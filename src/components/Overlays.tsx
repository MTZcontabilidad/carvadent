import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  BriefcaseMedical,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  PhoneCall,
  RotateCcw,
  Star,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_INFO, formatCLP, waLink } from '../data/clinicData';
import {
  Appointment,
  ClinicNotification,
  MainTab,
  Specialist,
} from '../types/clinic';
import { BrandLogoMark, SpecialistAvatar } from './Graphics3D';

export type ActiveOverlay =
  | null
  | 'menu'
  | 'notifications'
  | 'appointments'
  | 'specialists'
  | 'priority'
  | { type: 'appointment-detail'; appointmentId: string };

interface OverlaysProps {
  overlay: ActiveOverlay;
  brandFirst: string;
  brandSecond: string;
  userName: string;
  notifications: ClinicNotification[];
  appointments: Appointment[];
  specialists: Specialist[];
  onClose: () => void;
  onMarkAllRead: () => void;
  onCancelAppointment: (appointmentId: string) => void;
  onBookWithSpecialist: (specialistId: string) => void;
  onNavigateTab: (tab: MainTab) => void;
  onOpenOverlay: (overlay: ActiveOverlay) => void;
  onReplayOnboarding: () => void;
}

export const Overlays: React.FC<OverlaysProps> = ({
  overlay,
  brandFirst,
  brandSecond,
  userName,
  notifications,
  appointments,
  specialists,
  onClose,
  onMarkAllRead,
  onCancelAppointment,
  onBookWithSpecialist,
  onNavigateTab,
  onOpenOverlay,
  onReplayOnboarding,
}) => {
  const [priorityRequested, setPriorityRequested] = useState(false);
  const [priorityNote, setPriorityNote] = useState('');

  const handleClose = () => {
    setPriorityRequested(false);
    setPriorityNote('');
    onClose();
  };

  const selectedAppointment =
    overlay && typeof overlay === 'object' && overlay.type === 'appointment-detail'
      ? appointments.find((a) => a.id === overlay.appointmentId) ?? null
      : null;

  const isDrawer = overlay === 'menu';

  return (
    <AnimatePresence>
      {overlay !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={handleClose}
          className={`fixed inset-0 z-50 bg-[#0F292E]/32 dark:bg-black/68 backdrop-blur-xs flex ${
            isDrawer
              ? 'items-stretch justify-start'
              : 'items-end sm:items-center justify-center sm:p-6'
          }`}
        >
          {/* MENÚ LATERAL IZQUIERDO */}
          {overlay === 'menu' && (
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-[82%] max-w-[320px] glass-card-strong rounded-r-[32px] p-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BrandLogoMark className="w-8 h-8" />
                    <span className="font-display text-lg font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                      {brandFirst}
                      <span className="text-[#15808D] dark:text-[#38C6D4]">{brandSecond}</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cerrar menú"
                    className="w-10 h-10 rounded-full bg-white/85 dark:bg-[#1C2A40] flex items-center justify-center text-[#4C6C72] dark:text-[#CBD5E1] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-[20px] bg-[#E7F6F6] dark:bg-[#13293A] border border-white dark:border-[#38C6D4]/20 p-3.5 space-y-0.5">
                  <p className="text-xs text-[#55757C] dark:text-[#94A3B8]">
                    {CLINIC_INFO.address}
                  </p>
                  <p className="text-[11px] text-[#15808D] dark:text-[#38C6D4] font-medium">
                    {CLINIC_INFO.representative}
                  </p>
                </div>

                <nav className="space-y-1">
                  {[
                    {
                      label: 'Inicio',
                      icon: Home,
                      action: () => {
                        onNavigateTab('home');
                        handleClose();
                      },
                    },
                    {
                      label: 'Nuestros Servicios',
                      icon: BriefcaseMedical,
                      action: () => {
                        onNavigateTab('services');
                        handleClose();
                      },
                    },
                    {
                      label: 'Buscar Especialista',
                      icon: Stethoscope,
                      action: () => onOpenOverlay('specialists'),
                    },
                    {
                      label: 'Atención Prioritaria',
                      icon: PhoneCall,
                      action: () => onOpenOverlay('priority'),
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.action}
                        className="w-full min-h-[46px] px-3.5 rounded-2xl flex items-center gap-3 text-sm font-semibold text-[#163A40] dark:text-[#E2E8F0] hover:bg-white/80 dark:hover:bg-[#1A2940] transition-colors cursor-pointer"
                      >
                        <Icon className="w-[18px] h-[18px] text-[#15808D] dark:text-[#38C6D4]" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <button
                type="button"
                onClick={() => {
                  handleClose();
                  onReplayOnboarding();
                }}
                className="w-full min-h-[44px] px-4 rounded-full bg-white/85 dark:bg-[#19263A]/90 border border-white dark:border-slate-700/60 text-xs font-semibold text-[#15808D] dark:text-[#38C6D4] flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ver pantalla de bienvenida</span>
              </button>
            </motion.aside>
          )}

          {/* NOTIFICACIONES */}
          {overlay === 'notifications' && (
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-lg rounded-t-[30px] sm:rounded-[30px] glass-card-strong p-5 sm:p-6 pb-7 sm:pb-6 max-h-[82dvh] overflow-y-auto no-scrollbar"
            >
              <div className="w-10 h-1.5 rounded-full bg-[#15808D]/20 dark:bg-slate-600 mx-auto mb-3.5 sm:hidden" />
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
                  <h2 className="font-display text-base font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                    Notificaciones
                  </h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-xs font-semibold text-[#15808D] dark:text-[#38C6D4] hover:underline cursor-pointer"
                  >
                    Marcar leídas
                  </button>
                  <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cerrar notificaciones"
                    className="w-9 h-9 rounded-full bg-white dark:bg-[#1C2A40] flex items-center justify-center text-[#55757C] dark:text-[#CBD5E1] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`rounded-[20px] p-3.5 border ${
                      n.read
                        ? 'bg-white/60 dark:bg-[#162235]/70 border-white/75 dark:border-slate-700/50'
                        : 'bg-[#E5F6F7]/85 dark:bg-[#13293A]/90 border-[#15808D]/20 dark:border-[#38C6D4]/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-display text-[13.5px] font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                        {n.title}
                      </p>
                      <span className="text-[11px] text-[#6B8B91] dark:text-[#7E94AE] shrink-0">
                        {n.time}
                      </span>
                    </div>
                    <p className="text-xs text-[#4C6C72] dark:text-[#CBD5E1] mt-1 leading-relaxed">
                      {n.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* TODAS LAS CITAS */}
          {overlay === 'appointments' && (
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-xl rounded-t-[30px] sm:rounded-[30px] glass-card-strong p-5 sm:p-6 pb-7 sm:pb-6 max-h-[84dvh] overflow-y-auto no-scrollbar"
            >
              <div className="w-10 h-1.5 rounded-full bg-[#15808D]/20 dark:bg-slate-600 mx-auto mb-3.5 sm:hidden" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-base md:text-lg font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                  Mis Citas Agendadas
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Cerrar citas"
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C2A40] flex items-center justify-center text-[#55757C] dark:text-[#CBD5E1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                {appointments.map((apt) => {
                  const sp = specialists.find((s) => s.id === apt.specialistId) ?? specialists[0];
                  return (
                    <div
                      key={apt.id}
                      className="rounded-[22px] bg-white/80 dark:bg-[#162235]/85 border border-white dark:border-slate-700/60 p-4 space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <SpecialistAvatar variant={sp.avatarVariant} name={sp.name} size="sm" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display text-sm font-bold text-[#0F292E] dark:text-[#F1F5F9] truncate">
                              {sp.name}
                            </p>
                            <span
                              className={`text-[11px] font-semibold ${
                                apt.status === 'Confirmada'
                                  ? 'text-[#15808D] dark:text-[#38C6D4]'
                                  : apt.status === 'Cancelada'
                                    ? 'text-[#A24949] dark:text-[#F87171]'
                                    : 'text-[#5B7D83] dark:text-[#94A3B8]'
                              }`}
                            >
                              {apt.status}
                            </span>
                          </div>
                          <p className="text-xs text-[#55757C] dark:text-[#94A3B8] truncate">
                            {apt.serviceTitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[#3D6168] dark:text-[#CBD5E1] pt-2 border-t border-[#15808D]/10 dark:border-slate-700/60 tabular-nums">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          {apt.type === 'video' ? (
                            <Video className="w-3.5 h-3.5 text-[#15808D] dark:text-[#38C6D4]" />
                          ) : (
                            <Calendar className="w-3.5 h-3.5 text-[#15808D] dark:text-[#38C6D4]" />
                          )}
                          {apt.dateLabel} · {apt.timeSlot} hrs
                        </span>
                        <span className="font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                          {formatCLP(apt.totalAmount)}
                        </span>
                      </div>

                      {apt.status === 'Confirmada' && (
                        <div className="flex items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => onCancelAppointment(apt.id)}
                            className="flex-1 min-h-[38px] rounded-full bg-[#F5F9F9] dark:bg-[#0E1726] border border-[#15808D]/15 dark:border-slate-700/70 text-xs font-semibold text-[#55757C] dark:text-[#CBD5E1] hover:text-[#A24949] dark:hover:text-[#F87171] cursor-pointer"
                          >
                            Anular hora
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              handleClose();
                              onBookWithSpecialist(sp.id);
                            }}
                            className="flex-1 min-h-[38px] rounded-full bg-[#E5F6F7] dark:bg-[#142D3E] text-xs font-semibold text-[#15808D] dark:text-[#38C6D4] hover:bg-[#D5EFF0] dark:hover:bg-[#1A394E] cursor-pointer"
                          >
                            Reprogramar
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* DETALLE DE UNA CITA */}
          {selectedAppointment && (
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-md rounded-t-[30px] sm:rounded-[30px] glass-card-strong p-5 sm:p-6 pb-7 sm:pb-6 space-y-4"
            >
              {(() => {
                const sp =
                  specialists.find((s) => s.id === selectedAppointment.specialistId) ??
                  specialists[0];
                return (
                  <>
                    <div className="w-10 h-1.5 rounded-full bg-[#15808D]/20 dark:bg-slate-600 mx-auto sm:hidden" />
                    <div className="flex items-center justify-between">
                      <h2 className="font-display text-base font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                        Detalle de la Cita
                      </h2>
                      <button
                        type="button"
                        onClick={handleClose}
                        aria-label="Cerrar detalle"
                        className="w-9 h-9 rounded-full bg-white dark:bg-[#1C2A40] flex items-center justify-center text-[#55757C] dark:text-[#CBD5E1] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="rounded-[22px] bg-white/85 dark:bg-[#162235]/85 border border-white dark:border-slate-700/60 p-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <SpecialistAvatar variant={sp.avatarVariant} name={sp.name} size="md" />
                        <div className="min-w-0">
                          <p className="font-display text-[15px] font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                            {sp.name}
                          </p>
                          <p className="text-xs text-[#55757C] dark:text-[#94A3B8]">{sp.role}</p>
                          <p className="text-xs font-semibold text-[#15808D] dark:text-[#38C6D4] mt-0.5">
                            {selectedAppointment.serviceTitle}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2.5 border-t border-[#15808D]/10 dark:border-slate-700/60 text-xs text-[#3B5E65] dark:text-[#CBD5E1]">
                        <div className="flex items-center gap-2 tabular-nums">
                          <Calendar className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
                          <span>
                            {selectedAppointment.dateLabel} a las {selectedAppointment.timeSlot} hrs
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {selectedAppointment.type === 'video' ? (
                            <Video className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
                          ) : (
                            <MapPin className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
                          )}
                          <span>
                            {selectedAppointment.type === 'video'
                              ? 'Enlace privado de Videoconsulta HD'
                              : sp.location}
                          </span>
                        </div>
                        <div className="flex items-center justify-between pt-1.5 border-t border-[#15808D]/10 dark:border-slate-700/60 font-semibold text-[#0F292E] dark:text-[#F1F5F9] tabular-nums">
                          <span className="text-[#55757C] dark:text-[#94A3B8] font-medium">
                            Total reserva
                          </span>
                          <span>{formatCLP(selectedAppointment.totalAmount)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          onCancelAppointment(selectedAppointment.id);
                          handleClose();
                        }}
                        className="flex-1 min-h-[46px] rounded-full bg-white/85 dark:bg-[#19263A]/90 border border-[#15808D]/15 dark:border-slate-700/60 text-xs font-semibold text-[#55757C] dark:text-[#CBD5E1] hover:text-[#A24949] dark:hover:text-[#F87171] cursor-pointer"
                      >
                        Anular hora
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          onBookWithSpecialist(sp.id);
                        }}
                        className="teal-cta flex-1 min-h-[46px] rounded-full text-white text-xs font-semibold cursor-pointer"
                      >
                        Agendar otra hora
                      </button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          )}

          {/* DIRECTORIO DE ESPECIALISTAS */}
          {overlay === 'specialists' && (
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-2xl rounded-t-[30px] sm:rounded-[30px] glass-card-strong p-5 sm:p-6 pb-7 sm:pb-6 max-h-[84dvh] overflow-y-auto no-scrollbar"
            >
              <div className="w-10 h-1.5 rounded-full bg-[#15808D]/20 dark:bg-slate-600 mx-auto mb-3.5 sm:hidden" />
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-base md:text-lg font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                  Nuestros Especialistas
                </h2>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Cerrar especialistas"
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C2A40] flex items-center justify-center text-[#55757C] dark:text-[#CBD5E1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specialists.map((sp) => (
                  <div
                    key={sp.id}
                    className="rounded-[22px] bg-white/82 dark:bg-[#162235]/85 border border-white dark:border-slate-700/60 p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <SpecialistAvatar variant={sp.avatarVariant} name={sp.name} size="md" />
                        <div className="flex-1 min-w-0">
                          <p className="font-display text-sm font-bold text-[#0F292E] dark:text-[#F1F5F9] truncate">
                            {sp.name}
                          </p>
                          <p className="text-xs text-[#55757C] dark:text-[#94A3B8] truncate">
                            {sp.role}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-[#4C6C72] dark:text-[#CBD5E1] leading-relaxed">
                        {sp.bio}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-[#15808D]/10 dark:border-slate-700/60">
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          onBookWithSpecialist(sp.id);
                        }}
                        className="teal-cta min-h-[38px] px-4 rounded-full text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>Reservar</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ATENCIÓN PRIORITARIA / URGENCIA */}
          {overlay === 'priority' && (
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-md rounded-t-[30px] sm:rounded-[30px] glass-card-strong p-5 sm:p-6 pb-7 sm:pb-6 space-y-4"
            >
              <div className="w-10 h-1.5 rounded-full bg-[#15808D]/20 dark:bg-slate-600 mx-auto sm:hidden" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <PhoneCall className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" />
                  <h2 className="font-display text-base font-bold text-[#0F292E] dark:text-[#F1F5F9]">
                    Atención Prioritaria y Urgencia
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Cerrar atención prioritaria"
                  className="w-9 h-9 rounded-full bg-white dark:bg-[#1C2A40] flex items-center justify-center text-[#55757C] dark:text-[#CBD5E1] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#4C6C72] dark:text-[#CBD5E1] leading-relaxed">
                ¿Tienes dolor, hinchazón o un golpe? Escríbenos y te buscamos la hora más cercana. Ante una
                emergencia grave, llama al 131 o acude a urgencias.
              </p>
              {waLink('Hola, tengo una urgencia dental.') ? (
                <a href={waLink('Hola, tengo una urgencia dental.')} target="_blank" rel="noreferrer" className="teal-cta w-full min-h-[46px] rounded-full text-white text-xs font-semibold flex items-center justify-center">
                  Escribir por WhatsApp
                </a>
              ) : (
                <p className="text-xs font-semibold text-[#A24949] dark:text-[#F87171]">WhatsApp no disponible todavía.</p>
              )}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
