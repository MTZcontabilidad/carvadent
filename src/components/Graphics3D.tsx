import { IconoDental, NombreIcono } from './IconoDental';
import React, { useId } from 'react';
import { ServiceVisualId, Specialist } from '../types/clinic';

export const BrandLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <img src="/logo.png" alt="" aria-hidden="true" className={`object-contain ${className}`} />
);

export const OnboardingCenterpiece3D: React.FC<{ slide?: number }> = ({ slide = 0 }) => {
  const uid = useId().replace(/:/g, '');
  if (slide === 1) {
    // Glossy 3D Frosted Appointment Calendar & Orbital Glow
    return (
      <div className="relative w-56 h-56 flex items-center justify-center select-none">
        <div className="absolute inset-6 rounded-full bg-[#82A2D8]/35 blur-2xl animate-orbit-pulse" />
        <svg viewBox="0 0 240 240" className="w-full h-full animate-float-slow drop-shadow-[0_18px_28px_rgba(41,86,164,0.18)]" aria-hidden="true">
          <defs>
            <linearGradient id={`calBody${uid}`} x1="50" y1="45" x2="185" y2="195" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E7ECF5" />
              <stop offset="100%" stopColor="#C1CEE4" />
            </linearGradient>
            <linearGradient id={`calHeader${uid}`} x1="55" y1="50" x2="185" y2="95" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3363B5" />
              <stop offset="100%" stopColor="#1B4183" />
            </linearGradient>
            <linearGradient id={`orbitStroke2${uid}`} x1="20" y1="120" x2="220" y2="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7899D1" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <ellipse cx="120" cy="136" rx="96" ry="26" stroke={`url(#orbitStroke2${uid})`} strokeWidth="2.2" fill="none" transform="rotate(-10 120 136)" />
          <ellipse cx="120" cy="136" rx="80" ry="20" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.2" fill="none" transform="rotate(8 120 136)" />
          <rect x="54" y="56" width="132" height="126" rx="28" fill={`url(#calBody${uid})`} stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M54 84C54 68.5 66.5 56 82 56H158C173.5 56 186 68.5 186 84V96H54V84Z" fill={`url(#calHeader${uid})`} />
          <rect x="84" y="42" width="12" height="26" rx="6" fill="#FFFFFF" stroke="#B9C8E1" strokeWidth="1.5" />
          <rect x="144" y="42" width="12" height="26" rx="6" fill="#FFFFFF" stroke="#B9C8E1" strokeWidth="1.5" />
          {/* Gloss highlight */}
          <path d="M70 68H154" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
          {/* Checkmark emblem inside */}
          <circle cx="120" cy="138" r="27" fill="#2956A4" fillOpacity="0.12" />
          <circle cx="120" cy="138" r="20" fill={`url(#calHeader${uid})`} />
          <path d="M111 138L117.5 144.5L130 131.5" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="188" cy="70" r="4" fill="#FFFFFF" opacity="0.9" />
          <circle cx="48" cy="162" r="3" fill="#537CC2" opacity="0.7" />
        </svg>
      </div>
    );
  }

  if (slide === 2) {
    // Glossy 3D Wellness Heart & Shield Crystal
    return (
      <div className="relative w-56 h-56 flex items-center justify-center select-none">
        <div className="absolute inset-6 rounded-full bg-[#82A2D8]/35 blur-2xl animate-orbit-pulse" />
        <svg viewBox="0 0 240 240" className="w-full h-full animate-float-slow drop-shadow-[0_18px_28px_rgba(41,86,164,0.18)]" aria-hidden="true">
          <defs>
            <radialGradient id={`shieldCore${uid}`} cx="38%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E5EBF5" />
              <stop offset="100%" stopColor="#B5C4DD" />
            </radialGradient>
            <linearGradient id={`tealGloss${uid}`} x1="90" y1="80" x2="155" y2="155" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4371C1" />
              <stop offset="100%" stopColor="#1A3F7F" />
            </linearGradient>
          </defs>
          <ellipse cx="120" cy="138" rx="94" ry="26" stroke="#FFFFFF" strokeOpacity="0.82" strokeWidth="2.2" fill="none" transform="rotate(-8 120 138)" />
          <path
            d="M120 42L178 66V116C178 156 153 185 120 198C87 185 62 156 62 116V66L120 42Z"
            fill={`url(#shieldCore${uid})`}
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <path
            d="M120 56L164 74V114C164 146 144 170 120 181C96 170 76 146 76 114V74L120 56Z"
            fill="#FFFFFF"
            fillOpacity="0.45"
          />
          <path
            d="M112 96H128V112H144V128H128V144H112V128H96V112H112V96Z"
            fill={`url(#tealGloss${uid})`}
          />
          <circle cx="176" cy="166" r="10" fill={`url(#shieldCore${uid})`} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="62" cy="164" r="6" fill="#FFFFFF" opacity="0.85" />
        </svg>
      </div>
    );
  }

  // Slide 0: Signature Porcelain-White Sculpted 3D Wellness Pearl with Glowing Orbital Rings
  return (
    <div className="relative w-60 h-56 flex items-center justify-center select-none">
      {/* Ambient Mint-Cyan Halo */}
      <div className="absolute w-44 h-44 rounded-full bg-[#83A3D9]/40 blur-2xl animate-orbit-pulse" />
      <svg
        viewBox="0 0 260 230"
        className="w-full h-full animate-float-slow drop-shadow-[0_22px_30px_rgba(41,86,164,0.2)]"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`porcelainBody${uid}`} cx="35%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="48%" stopColor="#F0F3F8" />
            <stop offset="78%" stopColor="#CFD7E5" />
            <stop offset="100%" stopColor="#ACB9D0" />
          </radialGradient>
          <radialGradient id={`specularDot${uid}`} cx="35%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`orbitalGlow${uid}`} x1="20" y1="125" x2="240" y2="125" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="30%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#94B1E4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.1" />
          </linearGradient>
          <radialGradient id={`floorShadow${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2956A4" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#2956A4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ground reflection */}
        <ellipse cx="130" cy="204" rx="54" ry="12" fill={`url(#floorShadow${uid})`} />

        {/* Back orbital ring */}
        <path
          d="M36 126C36 105 78 92 130 92C182 92 224 105 224 126"
          stroke="#FFFFFF"
          strokeOpacity="0.5"
          strokeWidth="2"
          fill="none"
        />

        {/* Sculpted glossy porcelain emblem */}
        <path
          d="M78 78C78 52 100 41 118 50C125.5 53.8 134.5 53.8 142 50C160 41 182 52 182 78C182 108 172 162 155 178C146 186.5 140 168 136 146C134.8 139.5 125.2 139.5 124 146C120 168 114 186.5 105 178C88 162 78 108 78 78Z"
          fill={`url(#porcelainBody${uid})`}
          stroke="#FFFFFF"
          strokeWidth="1.5"
        />

        <clipPath id={`diente${uid}`}>
          <path d="M78 78C78 52 100 41 118 50C125.5 53.8 134.5 53.8 142 50C160 41 182 52 182 78C182 108 172 162 155 178C146 186.5 140 168 136 146C134.8 139.5 125.2 139.5 124 146C120 168 114 186.5 105 178C88 162 78 108 78 78Z" />
        </clipPath>
        <g clipPath={`url(#diente${uid})`}>
          <g className="destello">
            <rect x="40" y="10" width="26" height="220" fill="#FFFFFF" opacity="0.9" />
            <rect x="74" y="10" width="8" height="220" fill="#FFFFFF" opacity="0.7" />
          </g>
        </g>

        {/* Soft inner crown shading & glossy specular highlight */}
        <ellipse cx="106" cy="76" rx="18" ry="24" transform="rotate(-14 106 76)" fill={`url(#specularDot${uid})`} />
        <ellipse cx="154" cy="78" rx="12" ry="18" transform="rotate(12 154 78)" fill={`url(#specularDot${uid})`} opacity="0.7" />
        <path
          d="M110 62C122 68 138 68 150 62"
          fill="none"
          stroke="#B7C2D6"
          strokeOpacity="0.45"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Front sweeping glowing orbital rings */}
        <path
          d="M28 118C28 144 74 162 130 162C186 162 232 144 232 118"
          stroke={`url(#orbitalGlow${uid})`}
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M46 132C54 150 90 156 130 152C176 148 214 134 218 114"
          stroke="#FFFFFF"
          strokeOpacity="0.78"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />

        {/* Floating luminous micro-pearls & light glints */}
        <circle cx="52" cy="90" r="4.5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="206" cy="96" r="5" fill="#FFFFFF" opacity="0.92" />
        <circle cx="192" cy="158" r="7.5" fill={`url(#porcelainBody${uid})`} stroke="#FFFFFF" strokeWidth="1.2" />
        <circle cx="68" cy="154" r="3.5" fill="#7699D6" opacity="0.85" />
        {/* Delicate 4-point light shimmer */}
        <path className="brillo" d="M188 64L190.5 70L196.5 72.5L190.5 75L188 81L185.5 75L179.5 72.5L185.5 70L188 64Z" fill="#FFFFFF" opacity="0.92" />
        <path className="brillo" style={{ animationDelay: '1.2s' }} d="M62 104L63.5 108L67.5 109.5L63.5 111L62 115L60.5 111L56.5 109.5L60.5 108L62 104Z" fill="#FFFFFF" opacity="0.85" />
      </svg>
    </div>
  );
};

const ICONO_DE: Record<ServiceVisualId, NombreIcono> = {
  whitening: 'blanqueamiento',
  cleaning: 'limpieza',
  implant: 'corona',
  aligners: 'examen',
  hydration: 'estetica',
  diagnostics: 'examen',
};

export const ServiceVisual3D: React.FC<{
  visualId: ServiceVisualId;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}> = ({ visualId, size = 'md', animated = false }) => {
  const dim = size === 'sm' ? 'w-11 h-11' : size === 'lg' ? 'w-24 h-24 sm:w-36 sm:h-36' : 'w-12 h-12';
  return (
    <IconoDental
      nombre={ICONO_DE[visualId]}
      className={`${dim} ${animated ? 'animate-float-gentle' : ''} drop-shadow-[0_8px_12px_rgba(41,86,164,0.18)]`}
    />
  );
};

export const SpecialistAvatar: React.FC<{
  variant: Specialist['avatarVariant'];
  name: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ variant, name, size = 'md' }) => {
  const sizeCls = size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-16 h-16' : 'w-14 h-14';

  const palettes: Record<
    Specialist['avatarVariant'],
    { bgFrom: string; bgTo: string; hair: string; skin: string; coat: string; accent: string }
  > = {
    emma: {
      bgFrom: '#DEE6F3',
      bgTo: '#BBCAE5',
      hair: '#4A3128',
      skin: '#F3C8B2',
      coat: '#FFFFFF',
      accent: '#2956A4',
    },
    marcus: {
      bgFrom: '#DAE2F1',
      bgTo: '#B7C7E2',
      hair: '#232934',
      skin: '#C88D6B',
      coat: '#FFFFFF',
      accent: '#1F4485',
    },
    sofia: {
      bgFrom: '#E2E9F4',
      bgTo: '#C1CFE7',
      hair: '#1D222B',
      skin: '#F2CCB4',
      coat: '#FFFFFF',
      accent: '#194187',
    },
    daniel: {
      bgFrom: '#DEE6F4',
      bgTo: '#BACAE6',
      hair: '#3A2A22',
      skin: '#DCA382',
      coat: '#FFFFFF',
      accent: '#2956A4',
    },
  };

  const p = palettes[variant];
  const isLongHair = variant === 'emma' || variant === 'sofia';

  return (
    <div
      className={`${sizeCls} rounded-full overflow-hidden shrink-0 border-2 border-white dark:border-slate-700/80 shadow-[0_6px_16px_rgba(41,86,164,0.14)] dark:shadow-[0_6px_18px_rgba(2,6,14,0.45)]`}
      role="img"
      aria-label={name}
    >
      <svg viewBox="0 0 80 80" className="w-full h-full">
        <defs>
          <linearGradient id={`av-${variant}`} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={p.bgFrom} />
            <stop offset="100%" stopColor={p.bgTo} />
          </linearGradient>
        </defs>
        <rect width="80" height="80" fill={`url(#av-${variant})`} />
        {/* Back hair for long-hair portraits */}
        {isLongHair && (
          <path d="M21 34C21 18 59 18 59 34L62 62H18L21 34Z" fill={p.hair} />
        )}
        {/* Clinical coat & collar */}
        <path d="M12 80C14 61 25 54 40 54C55 54 66 61 68 80H12Z" fill={p.coat} />
        <path d="M31 55L40 69L49 55" fill="#E4E9F2" />
        {/* Stethoscope subtle line */}
        <path d="M28 57C28 65 33 70 40 70C47 70 52 65 52 57" stroke={p.accent} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="52" cy="65" r="3" fill={p.accent} />
        {/* Neck & Face */}
        <rect x="35" y="45" width="10" height="12" rx="5" fill={p.skin} />
        <ellipse cx="40" cy="34" rx="14" ry="16" fill={p.skin} />
        {/* Hair cap */}
        {isLongHair ? (
          <path d="M25 32C26 19 54 19 55 32C50 25 33 24 25 32Z" fill={p.hair} />
        ) : (
          <path d="M25 31C25 18 55 18 55 31C52 24 46 23 40 23C34 23 28 25 25 31Z" fill={p.hair} />
        )}
        {/* Warm facial features */}
        <circle cx="34.5" cy="34" r="1.6" fill="#20262F" />
        <circle cx="45.5" cy="34" r="1.6" fill="#20262F" />
        <path d="M35.5 41C37.5 43.2 42.5 43.2 44.5 41" stroke="#A76857" strokeWidth="1.7" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
};
