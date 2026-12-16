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
        <path d="M188 64L190.5 70L196.5 72.5L190.5 75L188 81L185.5 75L179.5 72.5L185.5 70L188 64Z" fill="#FFFFFF" opacity="0.92" />
        <path d="M62 104L63.5 108L67.5 109.5L63.5 111L62 115L60.5 111L56.5 109.5L60.5 108L62 104Z" fill="#FFFFFF" opacity="0.85" />
      </svg>
    </div>
  );
};

export const ServiceVisual3D: React.FC<{
  visualId: ServiceVisualId;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}> = ({ visualId, size = 'md', animated = false }) => {
  const uid = useId().replace(/:/g, '');
  const dim = size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-36 h-36' : 'w-14 h-14';
  const floatCls = animated ? 'animate-float-gentle' : '';

  switch (visualId) {
    case 'whitening':
      return (
        <svg viewBox="0 0 120 120" className={`${dim} ${floatCls} drop-shadow-[0_10px_16px_rgba(41,86,164,0.16)]`} aria-hidden="true">
          <defs>
            <radialGradient id={`svWhite${uid}`} cx="32%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="60%" stopColor="#E7ECF5" />
              <stop offset="100%" stopColor="#ACBCD7" />
            </radialGradient>
            <linearGradient id={`svBeam${uid}`} x1="78" y1="16" x2="112" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3E6CBC" />
              <stop offset="100%" stopColor="#1B4182" />
            </linearGradient>
          </defs>
          <ellipse cx="56" cy="70" rx="42" ry="12" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.8" fill="none" />
          <path
            d="M32 45C32 32 43 26 52 31C55.5 33 60.5 33 64 31C73 26 84 32 84 45C84 61 79 88 70 96C65 100 62 91 60 80C59.4 76.5 56.6 76.5 56 80C54 91 51 100 46 96C37 88 32 61 32 45Z"
            fill={`url(#svWhite${uid})`}
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <ellipse cx="47" cy="44" rx="7" ry="11" fill="#FFFFFF" opacity="0.85" />
          {/* Precision light applicator glint */}
          <path d="M88 20L92 30L102 34L92 38L88 48L84 38L74 34L84 30L88 20Z" fill={`url(#svBeam${uid})`} />
          <circle cx="98" cy="54" r="3.5" fill="#527DC6" opacity="0.8" />
        </svg>
      );

    case 'cleaning':
      return (
        <svg viewBox="0 0 120 120" className={`${dim} ${floatCls} drop-shadow-[0_10px_16px_rgba(41,86,164,0.15)]`} aria-hidden="true">
          <defs>
            <linearGradient id={`svAqua${uid}`} x1="25" y1="20" x2="95" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ECF1F9" />
              <stop offset="60%" stopColor="#ADC1E4" />
              <stop offset="100%" stopColor="#3D68B1" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="40" fill="#D7E0F1" fillOpacity="0.5" />
          <path
            d="M60 22C60 22 90 54 90 73C90 89.6 76.6 102 60 102C43.4 102 30 89.6 30 73C30 54 60 22 60 22Z"
            fill={`url(#svAqua${uid})`}
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path d="M46 72C46 61 54 48 59 40" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
          <circle cx="84" cy="34" r="6" fill="#FFFFFF" opacity="0.9" />
          <circle cx="34" cy="44" r="4" fill="#6A8FCF" opacity="0.85" />
        </svg>
      );

    case 'implant':
      return (
        <svg viewBox="0 0 120 120" className={`${dim} ${floatCls} drop-shadow-[0_10px_16px_rgba(41,86,164,0.16)]`} aria-hidden="true">
          <defs>
            <linearGradient id={`svStem${uid}`} x1="46" y1="62" x2="74" y2="104" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#5F85C6" />
              <stop offset="100%" stopColor="#1B407F" />
            </linearGradient>
            <radialGradient id={`svCrown${uid}`} cx="35%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#E2E9F4" />
              <stop offset="100%" stopColor="#B1BED6" />
            </radialGradient>
          </defs>
          {/* Bio-titanium precision base */}
          <path d="M48 64H72L68 98C67.5 101 64.5 103 60 103C55.5 103 52.5 101 52 98L48 64Z" fill={`url(#svStem${uid})`} />
          <path d="M49 74H71M50 83H70M52 92H68" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.2" strokeLinecap="round" />
          {/* Ceramic top crown */}
          <path
            d="M36 42C36 28 48 22 57 26C59 27 61 27 63 26C72 22 84 28 84 42C84 54 78 65 70 66H50C42 65 36 54 36 42Z"
            fill={`url(#svCrown${uid})`}
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <ellipse cx="49" cy="39" rx="7" ry="10" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );

    case 'aligners':
      return (
        <svg viewBox="0 0 120 120" className={`${dim} ${floatCls} drop-shadow-[0_10px_16px_rgba(41,86,164,0.15)]`} aria-hidden="true">
          <defs>
            <linearGradient id={`svTray${uid}`} x1="20" y1="36" x2="100" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#D8E1F1" />
              <stop offset="100%" stopColor="#94AEDA" />
            </linearGradient>
          </defs>
          <rect x="20" y="38" width="80" height="44" rx="22" fill={`url(#svTray${uid})`} stroke="#FFFFFF" strokeWidth="2.5" />
          <rect x="31" y="48" width="16" height="24" rx="6" fill="#FFFFFF" fillOpacity="0.9" stroke="#2956A4" strokeWidth="2" />
          <rect x="52" y="48" width="16" height="24" rx="6" fill="#FFFFFF" fillOpacity="0.9" stroke="#2956A4" strokeWidth="2" />
          <rect x="73" y="48" width="16" height="24" rx="6" fill="#FFFFFF" fillOpacity="0.9" stroke="#2956A4" strokeWidth="2" />
          <path d="M26 60H94" stroke="#2956A4" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="39" cy="60" r="2.5" fill="#2956A4" />
          <circle cx="60" cy="60" r="2.5" fill="#2956A4" />
          <circle cx="81" cy="60" r="2.5" fill="#2956A4" />
        </svg>
      );

    case 'hydration':
      return (
        <svg viewBox="0 0 120 120" className={`${dim} ${floatCls} drop-shadow-[0_10px_16px_rgba(41,86,164,0.15)]`} aria-hidden="true">
          <defs>
            <linearGradient id={`svVial${uid}`} x1="36" y1="24" x2="84" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#D9E2F3" />
              <stop offset="100%" stopColor="#5F85C7" />
            </linearGradient>
          </defs>
          <rect x="46" y="18" width="28" height="12" rx="6" fill="#2956A4" />
          <rect x="34" y="28" width="52" height="72" rx="20" fill={`url(#svVial${uid})`} stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M40 64C48 58 72 70 80 62V80C80 88 73 94 65 94H55C47 94 40 88 40 80V64Z" fill="#26529F" fillOpacity="0.5" />
          <path d="M56 46H64V54H72V62H64V70H56V62H48V54H56V46Z" fill="#FFFFFF" />
          <circle cx="76" cy="40" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'diagnostics':
    default:
      return (
        <svg viewBox="0 0 120 120" className={`${dim} ${floatCls} drop-shadow-[0_10px_16px_rgba(41,86,164,0.15)]`} aria-hidden="true">
          <defs>
            <radialGradient id={`svLens${uid}`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#DEE7F5" />
              <stop offset="100%" stopColor="#7D9DD4" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="38" fill={`url(#svLens${uid})`} stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="60" cy="60" r="24" fill="none" stroke="#2956A4" strokeWidth="2.2" strokeDasharray="5 4" />
          <path d="M42 60H51L56 48L64 72L69 60H78" stroke="#2956A4" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="60" cy="60" r="3.5" fill="#2956A4" />
        </svg>
      );
  }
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
