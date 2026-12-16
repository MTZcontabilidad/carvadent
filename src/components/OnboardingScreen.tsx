import React, { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { waLink } from '../data/clinicData';
import { BrandLogoMark, OnboardingCenterpiece3D } from './Graphics3D';

interface OnboardingScreenProps {
  brandFirst: string;
  brandSecond: string;
  onComplete: (userName?: string) => void;
}

const WHATSAPP = waLink('Hola, quiero reservar una hora en CarvaDent.');

const SLIDES = [
  {
    kicker: 'Odontología y Estética Facial · Iquique',
    headline: 'Tu Sonrisa y Bienestar en Manos Expertas',
    subtitle:
      'Atención odontológica integral y estética facial dirigida por la Dra. Claudia Carvajal Espinoza en Sargento Aldea 1666, Iquique.',
  },
  {
    kicker: 'Agenda sin Esfuerzo',
    headline: 'Reserva tu Hora en Segundos',
    subtitle:
      'Elige tu tratamiento, día y hora, y recibe la confirmación por WhatsApp.',
  },
  {
    kicker: 'Atención Cercana y Moderna',
    headline: 'Te esperamos en Iquique',
    subtitle:
      'Visítanos en Sargento Aldea 1666.',
  },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  brandFirst,
  brandSecond,
  onComplete,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const current = SLIDES[slideIndex];

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col justify-between items-center px-4 py-6 sm:px-6 md:px-8 lg:px-12 md:py-9 overflow-hidden">
      {/* Hojas botánicas decorativas sutiles en los bordes */}
      <svg
        viewBox="0 0 110 170"
        className="pointer-events-none fixed -left-5 bottom-24 w-24 h-36 md:w-36 md:h-52 opacity-45 dark:opacity-25"
        aria-hidden="true"
      >
        <path
          d="M12 155C26 118 42 75 88 46C72 92 48 128 12 155Z"
          fill="#6781AE"
          fillOpacity="0.45"
        />
        <path
          d="M5 132C14 102 28 70 62 56C44 90 26 116 5 132Z"
          fill="#33548E"
          fillOpacity="0.32"
        />
      </svg>
      <svg
        viewBox="0 0 110 170"
        className="pointer-events-none fixed -right-5 bottom-28 w-24 h-36 md:w-36 md:h-52 opacity-45 dark:opacity-25 -scale-x-100"
        aria-hidden="true"
      >
        <path
          d="M12 155C26 118 42 75 88 46C72 92 48 128 12 155Z"
          fill="#6781AE"
          fillOpacity="0.45"
        />
        <path
          d="M5 132C14 102 28 70 62 56C44 90 26 116 5 132Z"
          fill="#33548E"
          fillOpacity="0.32"
        />
      </svg>

      <div className="hidden md:block h-2" aria-hidden="true" />

      {/* Tarjeta principal Glassmorphism adaptable (vertical en móvil, 2 columnas desde 768px) */}
      <div className="relative z-10 w-full max-w-[440px] md:max-w-5xl flex-1 md:flex-none flex flex-col justify-between rounded-[34px] border border-white/85 dark:border-slate-700/60 bg-white/48 dark:bg-[#111927]/76 backdrop-blur-md shadow-[0_20px_54px_rgba(41,86,164,0.1)] dark:shadow-[0_24px_60px_rgba(2,6,14,0.6)] px-6 py-7 md:px-10 lg:px-14 md:py-10 lg:py-12">
        {/* Encabezado de marca */}
        <div className="flex items-center justify-center md:justify-between">
          <div className="flex items-center gap-2.5">
            <BrandLogoMark className="w-9 h-9 md:w-10 md:h-10" />
            <span className="font-display text-[22px] md:text-[24px] font-bold tracking-tight text-[#111B2C] dark:text-[#F1F5F9]">
              {brandFirst}
              <span className="text-[#2956A4] dark:text-[#4174CB]">{brandSecond}</span>
            </span>
          </div>
        </div>

        {/* Contenido responsivo: apilado en móvil, split 12 columnas desde tablet/escritorio (md:) */}
        <div className="w-full flex-1 flex flex-col md:grid md:grid-cols-12 md:items-center md:gap-8 lg:gap-12 my-4 md:my-7">
          <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${slideIndex}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center md:items-start"
              >
                <p className="text-[14.5px] md:text-[15px] font-semibold text-[#2956A4] dark:text-[#4174CB] mb-2">
                  {current.kicker}
                </p>
                <h1 className="font-display text-[27px] md:text-[36px] lg:text-[46px] leading-[1.12] font-extrabold tracking-tight text-[#111B2C] dark:text-[#F8FAFC] max-w-[300px] md:max-w-lg mb-3.5">
                  {current.headline}
                </h1>
                <p className="text-[14px] md:text-[15px] lg:text-[16px] leading-relaxed text-[#4A576C] dark:text-[#CBD5E1] max-w-[290px] md:max-w-md">
                  {current.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Ilustración 3D en móvil */}
            <div className="my-3 md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`art-m-${slideIndex}`}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.24 }}
                >
                  <div className="scale-125 py-6">
                    <OnboardingCenterpiece3D slide={slideIndex} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Botones de acción en tablet/escritorio */}
            <div className="hidden md:flex flex-wrap items-center gap-3.5 mt-7">
              <button
                type="button"
                onClick={() => onComplete()}
                className="teal-cta min-h-[52px] px-7 lg:px-8 rounded-full text-white font-display font-semibold text-[15px] inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <span>Comenzar ahora</span>
                <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </button>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="min-h-[52px] px-5 rounded-full bg-white/80 dark:bg-[#19263A]/90 border border-white dark:border-slate-700/60 text-sm font-semibold text-[#2956A4] dark:text-[#E2E8F0] hover:bg-white inline-flex items-center justify-center gap-2 whitespace-nowrap">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Reservar por WhatsApp
              </a>
            </div>
          </div>

          {/* Ilustración 3D en tablet/escritorio */}
          <div className="hidden md:flex md:col-span-5 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`art-d-${slideIndex}`}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="md:scale-105 lg:scale-120"
              >
                <OnboardingCenterpiece3D slide={slideIndex} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Botón principal en móvil */}
        <div className="w-full space-y-3.5 md:hidden">
          <button
                type="button"
                onClick={() => onComplete()}
                className="teal-cta w-full min-h-[52px] px-6 rounded-full text-white font-display font-semibold text-[15px] flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2956A4]"
              >
            <span>Comenzar ahora</span>
            <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.2} />
          </button>
          <a href={WHATSAPP} target="_blank" rel="noreferrer" className="w-full min-h-[52px] px-5 rounded-full bg-white/80 dark:bg-[#19263A]/90 border border-white dark:border-slate-700/60 text-sm font-semibold text-[#2956A4] dark:text-[#E2E8F0] hover:bg-white inline-flex items-center justify-center gap-2 whitespace-nowrap">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Reservar por WhatsApp
              </a>

        </div>

        {/* Franja inferior de valor en tablet/escritorio */}
        <div className="hidden md:grid grid-cols-3 gap-6 pt-6 border-t border-[#2956A4]/12 dark:border-slate-700/60 text-left">
          <div>
            <p className="font-display text-sm font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Reserva por WhatsApp
            </p>
            <p className="text-xs text-[#546074] dark:text-[#94A3B8] mt-0.5">
              Pide tu hora con un mensaje y recibe la confirmación.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Valores claros en CLP
            </p>
            <p className="text-xs text-[#546074] dark:text-[#94A3B8] mt-0.5">
              Revisa el arancel antes de pedir tu hora.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-bold text-[#111B2C] dark:text-[#F1F5F9]">
              Seguimiento directo
            </p>
            <p className="text-xs text-[#546074] dark:text-[#94A3B8] mt-0.5">
              Cambia o anula tu hora respondiendo el mismo chat.
            </p>
          </div>
        </div>
      </div>

      {/* Puntos de paginación */}
      <div className="relative z-10 flex items-center justify-center gap-1 pt-5">
        {SLIDES.map((s, idx) => {
          const active = idx === slideIndex;
          return (
            <button
              key={s.headline}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Ver presentación ${idx + 1}`}
              className="min-h-[36px] min-w-[30px] flex items-center justify-center cursor-pointer"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-200 ${
                  active
                    ? 'w-7 bg-[#2956A4] dark:bg-[#4174CB]'
                    : 'w-2 bg-[#2956A4]/28 dark:bg-slate-600 hover:bg-[#2956A4]/45 dark:hover:bg-slate-500'
                }`}
              />
            </button>
          );
        })}
      </div>

    </div>
  );
};
