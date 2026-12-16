import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ARANCEL, formatCLP } from '../data/clinicData';

const limpio = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const CATEGORIAS = [...new Set(ARANCEL.map((a) => a.categoria))];

export function Filas({ items }: { items: typeof ARANCEL }) {
  return (
    <ul className="divide-y divide-plata/60">
      {items.map((a) => (
        <li key={a.nombre}>
          <Link to={`/reservar?servicio=${encodeURIComponent(a.nombre)}`} className="group flex min-h-[52px] items-center justify-between gap-4 py-2 hover:text-azul">
            <span>{a.nombre}</span>
            <span className="flex shrink-0 items-center gap-4">
              <span className="font-display text-lg font-medium tabular-nums">{formatCLP(a.precio)}</span>
              <span className="hidden text-sm font-semibold text-azul underline underline-offset-4 sm:inline">Pedir hora</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Precios() {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState('Periodoncia');
  const q = limpio(busqueda.trim());
  const items = ARANCEL.filter((a) => (q ? limpio(`${a.nombre} ${a.categoria}`).includes(q) : a.categoria === categoria));

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1 block font-semibold">Busca un tratamiento</span>
        <input type="search" className="campo" placeholder="Por ejemplo: corona, limpieza, niños" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      </label>
      {!q && (
        <div className="flex flex-wrap gap-2">
          {CATEGORIAS.map((c) => (
            <button key={c} type="button" aria-pressed={c === categoria} onClick={() => setCategoria(c)} className="opcion !min-h-[40px] px-3 text-[15px]">{c}</button>
          ))}
        </div>
      )}
      <div aria-live="polite">
        <Filas items={items} />
        {!items.length && <p className="py-4">No encontramos “{busqueda}” en el arancel. Prueba con otra palabra o pregúntanos por WhatsApp.</p>}
      </div>
      <p className="text-sm text-gris">Toca un tratamiento para pedir hora. Valores referenciales. El presupuesto definitivo se entrega en el examen inicial.</p>
    </div>
  );
}
