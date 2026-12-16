import { MessageCircle } from 'lucide-react';
import { ARANCEL, formatCLP, waLink } from '../data/clinicData';

// Cada fila abre WhatsApp con el nombre exacto del arancel, para que el asistente lo reconozca.
export const Filas = ({ categorias, filtro = () => true }: { categorias: string[]; filtro?: (nombre: string) => boolean }) => (
  <ul className="divide-y divide-[#2956A4]/10">
    {ARANCEL.filter((a) => categorias.includes(a.categoria) && filtro(a.nombre)).map((a) => (
      <li key={a.nombre}>
        <a href={waLink(`Hola, quiero reservar una hora para ${a.nombre}.`)} target="_blank" rel="noreferrer" title="Pedir hora por WhatsApp" className="group min-h-[44px] py-2 flex items-center justify-between gap-3 text-[13px] text-[#3E4B62] dark:text-[#CBD5E1] hover:text-[#2956A4]">
          <span>{a.nombre}</span>
          <span className="flex items-center gap-2 font-semibold tabular-nums whitespace-nowrap">
            {formatCLP(a.precio)}
            <MessageCircle aria-hidden="true" className="w-4 h-4 text-[#2956A4] opacity-60 group-hover:opacity-100" />
          </span>
        </a>
      </li>
    ))}
  </ul>
);
