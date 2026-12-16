import { CLINIC_INFO, waLink } from '../data/clinicData';

export default function Visitanos() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      <div>
        <h3>Dirección</h3>
        <p>{CLINIC_INFO.address}</p>
        <a className="font-semibold text-azul underline underline-offset-4" href={CLINIC_INFO.mapUrl} target="_blank" rel="noreferrer">Ver en el mapa</a>
      </div>
      <div>
        <h3>Horario</h3>
        <p>{CLINIC_INFO.hours}</p>
      </div>
      <div>
        <h3>WhatsApp</h3>
        <a className="font-semibold text-azul underline underline-offset-4" href={waLink('Hola, tengo una consulta.')} target="_blank" rel="noreferrer">{CLINIC_INFO.phone}</a>
      </div>
    </div>
  );
}
