import Visitanos from '../components/Visitanos';
import { waLink } from '../data/clinicData';
import useTitle from '../useTitle';

export default function Contact() {
  useTitle('Contacto');
  return (
    <div className="contenedor space-y-8 py-10 md:py-16">
      <h1>Contacto</h1>
      <Visitanos />
      <a href={waLink('Hola, tengo una consulta.')} target="_blank" rel="noreferrer" className="boton">Escribir por WhatsApp</a>
    </div>
  );
}
