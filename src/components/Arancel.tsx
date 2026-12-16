import { useState } from 'react';
import { MessageCircle, Search } from 'lucide-react';
import { ARANCEL, formatCLP, waLink } from '../data/clinicData';
import { IconoDental, NombreIcono } from './IconoDental';

const ICONOS: Record<string, NombreIcono> = {
  General: 'examen',
  Periodoncia: 'periodoncia',
  'Prevención': 'prevencion',
  'Cirugía': 'cirugia',
  'Rehabilitación': 'corona',
  'Endodoncia Mecanizada': 'endodoncia',
  'Odontopediatría': 'infantil',
  'Estética Facial': 'estetica',
};
// si el arancel trae una categoría nueva, cae en el ícono general
const icono = (categoria: string): NombreIcono => ICONOS[categoria] ?? 'examen';

const sinTildes = (t: string) => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const CATEGORIAS = [...new Set(ARANCEL.map((a) => a.categoria))];

// Cada fila abre WhatsApp con el nombre exacto del arancel, para que el asistente lo reconozca.
export const Filas = ({ categorias, filtro = () => true }: { categorias: string[]; filtro?: (nombre: string) => boolean }) => (
  <ul>
    {ARANCEL.filter((a) => categorias.includes(a.categoria) && filtro(a.nombre)).map((a) => (
      <li key={a.nombre}>
        <a
          href={waLink(`Hola, quiero reservar una hora para ${a.nombre}.`)}
          target="_blank"
          rel="noreferrer"
          title="Pedir hora por WhatsApp"
          className="group min-h-[48px] -mx-3 px-3 py-2 rounded-xl flex items-center gap-3 text-sm text-[#111B2C] dark:text-[#E2E8F0] hover:bg-[#2956A4]/8 transition-colors"
        >
          <span>{a.nombre}</span>
          {/* puntos guía: unen el tratamiento con su valor */}
          <span aria-hidden="true" className="flex-1 min-w-4 border-b-2 border-dotted border-[#2956A4]/20" />
          <span className="font-display font-bold tabular-nums whitespace-nowrap">{formatCLP(a.precio)}</span>
          <MessageCircle aria-hidden="true" className="sm:hidden w-4 h-4 shrink-0 text-[#2956A4]" />
          <span className="hidden sm:inline text-xs font-semibold text-[#2956A4] dark:text-[#4174CB] rounded-full border border-[#2956A4]/25 px-3 py-1 group-hover:bg-[#2956A4] group-hover:text-white transition-colors">
            Reservar
          </span>
        </a>
      </li>
    ))}
  </ul>
);

export const ListaArancel = () => {
  const [elegida, setElegida] = useState(CATEGORIAS[0]);
  const [busqueda, setBusqueda] = useState('');
  const buscado = sinTildes(busqueda.trim());
  const coincide = (nombre: string) => sinTildes(nombre).includes(buscado);
  const visibles = buscado
    ? CATEGORIAS.filter((c) => ARANCEL.some((a) => a.categoria === c && coincide(a.nombre)))
    : [elegida];

  return (
    <section id="arancel" className="scroll-mt-24 glass-card rounded-[26px] p-4 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <h2 className="font-display text-[19px] md:text-[22px] font-bold text-[#111B2C] dark:text-[#F1F5F9]">
          Arancel
        </h2>
        <label className="relative w-full sm:max-w-xs">
          <Search aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#57647A]" />
          <input
            type="search"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar, por ejemplo: resina"
            aria-label="Buscar en el arancel"
            className="w-full min-h-[46px] rounded-full pl-11 pr-4 bg-white dark:bg-[#0E1726] border border-[#2956A4]/20 text-base md:text-sm text-[#111B2C] dark:text-[#F1F5F9]"
          />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-[230px_minmax(0,1fr)] md:gap-8 items-start">
        <div role="group" aria-label="Categorías" className="flex md:flex-col gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {CATEGORIAS.map((c) => {
            const activa = !buscado && c === elegida;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={activa}
                onClick={() => {
                  setElegida(c);
                  setBusqueda('');
                }}
                className={`shrink-0 min-h-[52px] pl-2 pr-4 rounded-full md:rounded-2xl flex items-center gap-3 text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                  activa
                    ? 'bg-[#2956A4] text-white'
                    : 'text-[#3E4B62] dark:text-[#CBD5E1] bg-white/70 dark:bg-[#162235] md:bg-transparent md:dark:bg-transparent hover:bg-[#2956A4]/10'
                }`}
              >
                <span className="w-9 h-9 shrink-0 rounded-xl bg-[#E6ECF6] flex items-center justify-center">
                  <IconoDental nombre={icono(c)} className="w-7 h-7" />
                </span>
                <span className="flex-1 text-left">{c}</span>
                <span className="text-xs opacity-70 tabular-nums">{ARANCEL.filter((a) => a.categoria === c).length}</span>
              </button>
            );
          })}
        </div>

        <div key={buscado || elegida} className="aparece space-y-5 min-w-0">
          {visibles.length === 0 && (
            <p role="status" className="text-sm text-[#57647A] dark:text-[#94A3B8]">
              No hay tratamientos con “{busqueda.trim()}”. Prueba otra palabra o consúltanos por WhatsApp.
            </p>
          )}
          {visibles.map((c) => (
            <div key={c}>
              <h3 className="flex items-center gap-3 font-display text-base font-bold text-[#2956A4] dark:text-[#4174CB] pb-2 border-b-2 border-[#2956A4]/20">
                <span className="w-12 h-12 rounded-2xl bg-[#E6ECF6] flex items-center justify-center">
                  <IconoDental nombre={icono(c)} />
                </span>
                {c}
              </h3>
              <Filas categorias={[c]} filtro={coincide} />
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-[#57647A] dark:text-[#94A3B8]">
        Valores referenciales en pesos chilenos. El presupuesto definitivo se entrega en el examen inicial.
      </p>
    </section>
  );
};
