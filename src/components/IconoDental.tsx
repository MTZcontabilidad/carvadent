// Juego propio de ilustraciones: mismo diente, mismo trazo y mismos azules en todos los servicios.
const MUELA =
  'M18 14C23 10 28 14 32 14C36 14 41 10 46 14C52 19 50 29 47 35C44 42 45 54 40 54C36 54 37 42 32 42C27 42 28 54 24 54C19 54 20 42 17 35C14 29 12 19 18 14Z';

const linea = { fill: 'none', stroke: '#1B4182', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const azul = { ...linea, stroke: '#4A7FD0' };
const diente = { ...linea, fill: '#FFFFFF' };
const acento = { ...linea, fill: '#A9C4EE' };
const Brillo = () => <path d="M21 20C20 23 20 26 21 29" {...azul} />;
const Destello = ({ x, y, r = 6 }: { x: number; y: number; r?: number }) => (
  <path d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} fill="#2956A4" />
);

const DIBUJOS = {
  blanqueamiento: (
    <>
      <path d={MUELA} {...diente} />
      <Brillo />
      <Destello x={53} y={11} r={8} />
      <Destello x={10} y={42} r={5} />
      <Destello x={55} y={40} r={4} />
    </>
  ),
  limpieza: (
    <>
      <path d={MUELA} {...diente} />
      <Brillo />
      {/* curette: mango, cuello y punta sobre el sarro */}
      <path d="M60 6L51 18" {...linea} strokeWidth={5} />
      <path d="M51 18L45 26C43 29 43 32 46 33" {...linea} />
      <circle cx="40" cy="33" r="2" fill="#4A7FD0" />
      <circle cx="37" cy="37" r="1.5" fill="#4A7FD0" />
    </>
  ),
  corona: (
    <>
      <path d="M21 36C21 30 43 30 43 36C45 44 44 56 39 56C35 56 36 47 32 47C28 47 29 56 25 56C20 56 19 44 21 36Z" {...diente} />
      <path d="M16 6C22 2 27 7 32 7C37 7 42 2 48 6C52 12 49 20 46 25C38 22 26 22 18 25C15 20 12 12 16 6Z" {...acento} />
      <path d="M32 26V30" {...azul} strokeDasharray="1 4" />
    </>
  ),
  estetica: (
    <>
      {/* perfil del rostro y jeringa */}
      <path d="M36 6C22 4 12 13 13 26L8 35C7 37 9 38 13 38L13 45C13 49 17 50 24 48L24 58" {...linea} />
      <path d="M36 6C44 8 48 13 49 19" {...linea} />
      <path d="M58 26L48 36M55 23L61 29M52 27L57 32L46 43L41 38ZM43 41L33 51" {...linea} />
      <circle cx="28" cy="34" r="2" fill="#4A7FD0" />
      <Destello x={27} y={19} r={5} />
    </>
  ),
  examen: (
    <>
      <path d={MUELA} {...diente} transform="translate(-6 6) scale(0.86)" />
      <path d="M46 24L58 56" {...linea} strokeWidth={4} />
      <circle cx="42" cy="15" r="11" {...acento} />
      <path d="M37 13C38 11 40 9 43 9" fill="none" stroke="#FFFFFF" strokeWidth={2.4} strokeLinecap="round" />
    </>
  ),
  periodoncia: (
    <>
      <path d={MUELA} {...diente} />
      <Brillo />
      <path d="M6 38C14 30 20 34 24 37C28 40 36 40 40 37C44 34 50 30 58 38V44C48 38 44 46 32 46C20 46 16 38 6 44Z" {...acento} />
    </>
  ),
  prevencion: (
    <>
      <path d={MUELA} {...diente} />
      <Brillo />
      <path d="M46 34L58 38V46C58 53 53 57 46 60C39 57 34 53 34 46V38Z" {...acento} />
      <path d="M40 46L45 51L53 43" {...linea} />
    </>
  ),
  cirugia: (
    <>
      <path d={MUELA} {...diente} transform="translate(13 0) scale(0.6)" />
      {/* fórceps */}
      <path d="M22 12C18 20 26 28 32 33L46 60M44 12C48 20 38 28 32 33L18 60" {...linea} strokeWidth={3.4} />
      <circle cx="32" cy="33" r="3" {...acento} />
    </>
  ),
  endodoncia: (
    <>
      <path d={MUELA} {...diente} />
      <path d="M26 24C30 21 34 21 38 24C37 29 35 30 32 30C29 30 27 29 26 24Z" {...acento} />
      <path d="M28 29C25 36 24 43 23 49M36 29C39 36 40 43 41 49" {...azul} />
    </>
  ),
  infantil: (
    <>
      <path d={MUELA} {...diente} />
      <circle cx="26" cy="25" r="2.4" fill="#1B4182" />
      <circle cx="38" cy="25" r="2.4" fill="#1B4182" />
      <path d="M26 32C29 36 35 36 38 32" {...linea} />
      <Destello x={54} y={10} r={6} />
    </>
  ),
};

export type NombreIcono = keyof typeof DIBUJOS;

export const IconoDental = ({ nombre, className = 'w-10 h-10' }: { nombre: NombreIcono; className?: string }) => (
  <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} aria-hidden="true">
    {DIBUJOS[nombre]}
  </svg>
);
