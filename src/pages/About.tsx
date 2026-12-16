import { Link } from 'react-router-dom';
import { CLINIC_INFO } from '../data/clinicData';
import useTitle from '../useTitle';

export default function About() {
  useTitle('Nosotros');
  return (
    <div className="contenedor max-w-[780px] space-y-6 py-10 md:py-16">
      <h1>{CLINIC_INFO.doctor}</h1>
      <p className="text-xl text-gris">Cirujano dentista, a cargo de {CLINIC_INFO.commercialName}: atención odontológica y estética facial en {CLINIC_INFO.address}.</p>
      <Link to="/reservar" className="boton">Reservar hora</Link>
    </div>
  );
}
