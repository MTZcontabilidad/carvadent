import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ARANCEL, EXAMEN, HORAS, formatCLP, proximosDias, waLink } from '../data/clinicData';
import useTitle from '../useTitle';

const fecha = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('es-CL', o).replace('.', '');

export default function Booking() {
  useTitle('Reservar hora');
  const [params] = useSearchParams();
  const [dias] = useState(() => proximosDias());
  // El nombre exacto del arancel viaja en el mensaje para que el asistente lo reconozca.
  const [nombreItem, setNombreItem] = useState(() => (ARANCEL.find((a) => a.nombre === params.get('servicio')) ?? EXAMEN).nombre);
  const [dia, setDia] = useState(0);
  const [hora, setHora] = useState(HORAS[0]);
  const [nombre, setNombre] = useState('');

  const item = ARANCEL.find((a) => a.nombre === nombreItem) ?? EXAMEN;
  const cuando = fecha(dias[dia], { weekday: 'long', day: 'numeric', month: 'long' });
  const mensaje = `Hola, quiero reservar una hora para ${item.nombre} el ${cuando} a las ${hora}.` + (nombre.trim() ? ` Mi nombre es ${nombre.trim()}.` : '');

  return (
    <div className="contenedor max-w-[680px] space-y-8 py-10 md:py-16">
      <h1>Reservar hora</h1>

      <label className="block space-y-2">
        <h3>Tratamiento</h3>
        <select className="campo" value={nombreItem} onChange={(e) => setNombreItem(e.target.value)}>
          {[...new Set(ARANCEL.map((a) => a.categoria))].map((c) => (
            <optgroup key={c} label={c}>
              {ARANCEL.filter((a) => a.categoria === c).map((a) => <option key={a.nombre}>{a.nombre}</option>)}
            </optgroup>
          ))}
        </select>
        <p className="text-gris">Valor referencial: {formatCLP(item.precio)}. Si no sabes qué necesitas, deja el examen inicial.</p>
      </label>

      <fieldset className="space-y-2">
        <legend className="mb-2 font-display text-[20px] font-medium text-noche">Día que prefieres</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {dias.map((d, i) => (
            <button key={d.getTime()} type="button" aria-pressed={i === dia} onClick={() => setDia(i)} className="opcion">
              {fecha(d, { weekday: 'short' })} {d.getDate()} {fecha(d, { month: 'short' })}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="mb-2 font-display text-[20px] font-medium text-noche">Hora que prefieres</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {HORAS.map((h) => (
            <button key={h} type="button" aria-pressed={h === hora} onClick={() => setHora(h)} className="opcion tabular-nums">{h}</button>
          ))}
        </div>
      </fieldset>

      <label className="block space-y-2">
        <h3>Tu nombre</h3>
        <input className="campo" value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={60} autoComplete="name" />
      </label>

      <div className="space-y-3 rounded-lg bg-niebla p-5">
        <p className="text-sm text-gris">Este es el mensaje que vas a enviar:</p>
        <p data-testid="mensaje">{mensaje}</p>
        <a href={waLink(mensaje)} target="_blank" rel="noreferrer" className="boton w-full">Pedir hora por WhatsApp</a>
        <p className="text-sm text-gris">Tu hora queda reservada cuando recibas la confirmación.</p>
      </div>
    </div>
  );
}
