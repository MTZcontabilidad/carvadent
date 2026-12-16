import React, { useMemo, useState } from 'react';
import {
  BellPlus,
  Check,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { DAILY_CLINICAL_TIPS } from '../data/clinicData';
import { RoutineFocus, RoutineTask } from '../types/clinic';

interface HealthRoutineCardProps {
  tasks: RoutineTask[];
  focus: RoutineFocus;
  recommendedFocus?: RoutineFocus;
  onChangeFocus: (focus: RoutineFocus) => void;
  onToggleTask: (taskId: string) => void;
  onAddCustomTask: (title: string, area: RoutineTask['area'], timeOfDay: RoutineTask['timeOfDay']) => void;
  onDeleteCustomTask: (taskId: string) => void;
  onResetToday: () => void;
  onSendDailySuggestion: (title: string, body: string) => void;
}

const FOCUS_OPTIONS: RoutineFocus[] = [
  'Combinada',
  'Dental',
  'Estética Facial',
  'Post-Blanqueamiento',
];

export const HealthRoutineCard: React.FC<HealthRoutineCardProps> = ({
  tasks,
  focus,
  recommendedFocus,
  onChangeFocus,
  onToggleTask,
  onAddCustomTask,
  onDeleteCustomTask,
  onResetToday,
  onSendDailySuggestion,
}) => {
  const [tipIndex, setTipIndex] = useState(0);
  const [suggestionSent, setSuggestionSent] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArea, setNewArea] = useState<RoutineTask['area']>('Higiene Dental');
  const [newTime, setNewTime] = useState<RoutineTask['timeOfDay']>('Noche');

  const visibleTasks = useMemo(
    () =>
      tasks.filter(
        (task) => task.custom || task.focuses.includes(focus)
      ),
    [tasks, focus]
  );

  const completedCount = useMemo(
    () => visibleTasks.filter((t) => t.completed).length,
    [visibleTasks]
  );

  const progressPercent =
    visibleTasks.length > 0 ? Math.round((completedCount / visibleTasks.length) * 100) : 0;

  const tipsForFocus = DAILY_CLINICAL_TIPS[focus];
  const currentTip = tipsForFocus[tipIndex % tipsForFocus.length];

  const handleSendSuggestion = () => {
    const pendingTask = visibleTasks.find((t) => !t.completed);
    const title = `Sugerencia diaria · ${focus}`;
    const body = pendingTask
      ? `${currentTip.title}: ${currentTip.body} Pendiente hoy: "${pendingTask.title}".`
      : `${currentTip.title}: ${currentTip.body} ¡Excelente trabajo completando tu rutina de hoy!`;

    onSendDailySuggestion(title, body);
    setSuggestionSent(true);
    window.setTimeout(() => setSuggestionSent(false), 2600);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newTitle.trim();
    if (!cleaned) return;
    onAddCustomTask(cleaned, newArea, newTime);
    setNewTitle('');
    setShowAddForm(false);
  };

  return (
    <section
      aria-label="Rutina de Salud diaria"
      className="glass-card rounded-[26px] md:rounded-[28px] p-4 sm:p-5 lg:p-6 space-y-4"
    >
      {/* Encabezado y Progreso Diario */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-[17px] md:text-[19px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Rutina de Salud
            </h2>
            <span className="text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] tabular-nums">
              {completedCount}/{visibleTasks.length} · {progressPercent}%
            </span>
          </div>
          <p className="text-xs md:text-[13px] text-[#57647A] dark:text-[#94A3B8] mt-0.5">
            Checklist diario de higiene dental y cuidado estético · Dra. Claudia Carvajal
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="min-h-[38px] px-3.5 rounded-full bg-white/85 dark:bg-[#19263A]/90 border border-white dark:border-slate-700/60 text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] hover:bg-white dark:hover:bg-[#22334D] inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
            <span>{showAddForm ? 'Cancelar' : 'Agregar hábito'}</span>
          </button>

          <button
            type="button"
            onClick={onResetToday}
            aria-label="Reiniciar checklist de hoy"
            title="Reiniciar checklist de hoy"
            className="w-9 h-9 rounded-full bg-white/80 dark:bg-[#19263A]/90 border border-white dark:border-slate-700/60 flex items-center justify-center text-[#57647A] dark:text-[#94A3B8] hover:text-[#2956A4] dark:hover:text-[#4174CB] hover:bg-white dark:hover:bg-[#22334D] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Barra de progreso */}
      <div className="w-full h-2 rounded-full bg-[#2956A4]/12 dark:bg-slate-700/60 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#2C5AAB] to-[#2956A4] dark:from-[#4174CB] dark:to-[#214E9B] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Selector de Enfoque Personalizado */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        {FOCUS_OPTIONS.map((option) => {
          const isSelected = option === focus;
          const isSuggested = recommendedFocus === option && !isSelected;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChangeFocus(option);
                setTipIndex(0);
              }}
              className={`min-h-[36px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#2956A4] text-white shadow-[0_6px_14px_rgba(41,86,164,0.24)]'
                  : 'bg-white/75 dark:bg-[#162235]/85 border border-white dark:border-slate-700/60 text-[#3E4B62] dark:text-[#CBD5E1] hover:bg-white dark:hover:bg-[#1E2E46]'
              }`}
            >
              {option}
              {isSuggested ? ' · Sugerida' : ''}
            </button>
          );
        })}
      </div>

      {/* Sugerencia Diaria Personalizada + Envío a Notificaciones */}
      <div className="rounded-[20px] bg-gradient-to-r from-[#E3E9F4]/90 to-[#EEF2F8]/85 dark:from-[#132638]/95 dark:to-[#162C3E]/90 border border-white dark:border-[#4174CB]/20 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#2956A4] dark:text-[#4174CB]">
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Sugerencia diaria · {currentTip.title}</span>
          </div>
          <p className="text-xs text-[#414F67] dark:text-[#CBD5E1] leading-relaxed">
            {currentTip.body}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTipIndex((i) => (i + 1) % tipsForFocus.length)}
            aria-label="Ver otra sugerencia"
            title="Ver otra sugerencia"
            className="w-9 h-9 rounded-full bg-white/85 dark:bg-[#1C2D43] border border-white dark:border-slate-600/60 flex items-center justify-center text-[#2956A4] dark:text-[#4174CB] hover:bg-white dark:hover:bg-[#243955] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={handleSendSuggestion}
            className={`min-h-[38px] px-3.5 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
              suggestionSent
                ? 'bg-[#153875] text-white'
                : 'bg-white dark:bg-[#1C2D43] text-[#2956A4] dark:text-[#4174CB] border border-[#2956A4]/20 dark:border-[#4174CB]/30 hover:bg-[#2956A4] hover:text-white dark:hover:bg-[#2956A4] dark:hover:text-white'
            }`}
          >
            {suggestionSent ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Enviada a avisos</span>
              </>
            ) : (
              <>
                <BellPlus className="w-3.5 h-3.5" />
                <span>Enviar recordatorio</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Formulario Inline para Agregar Hábito Propio */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="rounded-[20px] bg-white/85 dark:bg-[#142032]/90 border border-white dark:border-slate-700/60 p-3.5 space-y-3"
        >
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Ej: Usar férula nocturna o aplicar contorno de ojos..."
            maxLength={80}
            required
            className="w-full h-11 px-3.5 rounded-xl bg-[#F4F6FA] dark:bg-[#0D1522] border border-[#2956A4]/18 dark:border-slate-700/70 text-xs sm:text-sm text-[#111B2C] dark:text-[#F1F5F9] placeholder:text-[#707D92] dark:placeholder:text-[#7E94AE] focus:outline-none focus:border-[#2956A4] dark:focus:border-[#4174CB]"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <select
                aria-label="Área del hábito"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value as RoutineTask['area'])}
                className="h-9 px-3 rounded-full bg-[#E9EDF5] dark:bg-[#192D42] text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] focus:outline-none cursor-pointer"
              >
                <option value="Higiene Dental">Higiene Dental</option>
                <option value="Estética Facial">Estética Facial</option>
              </select>
              <select
                aria-label="Momento del día"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value as RoutineTask['timeOfDay'])}
                className="h-9 px-3 rounded-full bg-[#E9EDF5] dark:bg-[#192D42] text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] focus:outline-none cursor-pointer"
              >
                <option value="Mañana">Mañana</option>
                <option value="Tarde">Tarde</option>
                <option value="Noche">Noche</option>
              </select>
            </div>
            <button
              type="submit"
              className="teal-cta min-h-[38px] px-4 rounded-full text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Guardar en rutina
            </button>
          </div>
        </form>
      )}

      {/* Checklist Interactivo */}
      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        {visibleTasks.map((task) => (
          <li
            key={task.id}
            className={`rounded-[20px] border transition-all ${
              task.completed
                ? 'bg-[#E6ECF5]/65 dark:bg-[#142137]/80 border-[#2956A4]/20 dark:border-[#4174CB]/25'
                : 'bg-white/80 dark:bg-[#162235]/85 border-white dark:border-slate-700/60 hover:bg-white dark:hover:bg-[#1D2C44]'
            }`}
          >
            <div className="flex items-start gap-3 p-3.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={task.completed}
                aria-label={`${task.completed ? 'Desmarcar' : 'Completar'} ${task.title}`}
                onClick={() => onToggleTask(task.id)}
                className="min-w-[40px] min-h-[40px] -m-1.5 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-[#2956A4] text-white shadow-[0_4px_10px_rgba(41,86,164,0.28)]'
                      : 'border-2 border-[#B5BFD1] dark:border-slate-500 bg-white dark:bg-[#0E1726]'
                  }`}
                >
                  {task.completed && <Check className="marca w-3.5 h-3.5" strokeWidth={3} />}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleTask(task.id)}
                className="flex-1 min-w-0 text-left cursor-pointer"
              >
                <p
                  className={`font-display text-[13.5px] font-bold leading-snug transition-colors ${
                    task.completed
                      ? 'text-[#57647A] dark:text-[#7E94AE] line-through'
                      : 'text-[#111B2C] dark:text-[#F1F5F9]'
                  }`}
                >
                  {task.title}
                </p>
                <p className="text-[11px] font-medium text-[#2956A4] dark:text-[#4174CB] mt-0.5">
                  {task.timeOfDay} <span aria-hidden="true">·</span> {task.area}
                </p>
                <p className="text-[11.5px] text-[#546074] dark:text-[#94A3B8] leading-relaxed mt-1">
                  {task.tip}
                </p>
              </button>

              {task.custom && (
                <button
                  type="button"
                  onClick={() => onDeleteCustomTask(task.id)}
                  aria-label={`Eliminar hábito ${task.title}`}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[#7A869A] dark:text-[#94A3B8] hover:text-[#A24949] dark:hover:text-[#F87171] hover:bg-white dark:hover:bg-[#1E2E46] shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};
