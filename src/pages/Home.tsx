import Precios from '../components/Precios';
import Visitanos from '../components/Visitanos';
import { CLINIC_INFO, EXAMEN, formatCLP, waLink } from '../data/clinicData';
import useTitle from '../useTitle';

const PASOS = [
  ['Elige tratamiento, día y hora', 'En la página de reserva, desde tu celular.'],
  ['Envía el mensaje por WhatsApp', 'Se escribe solo; tú solo lo envías.'],
  ['Espera la confirmación', 'La Dra. Claudia aprueba cada hora antes de dejarla reservada.'],
];

export default function Home() {
  useTitle('Dentista en Iquique');
  return (
    <>
      <section className="overflow-hidden bg-noche text-white">
        <div className="contenedor grid items-center gap-8 py-14 md:grid-cols-[1.4fr_1fr] md:py-24">
          <div className="space-y-6">
            <h1 className="!text-white md:!text-[60px]">Tu dentista en Sargento Aldea, Iquique</h1>
            <p className="max-w-[34rem] text-xl text-plata">
              Examen inicial con plan de tratamiento y presupuesto por <strong className="text-white">{formatCLP(EXAMEN.precio)}</strong>. Atiende la {CLINIC_INFO.doctor}.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={waLink('Hola, quiero reservar una hora en CarvaDent.')} target="_blank" rel="noreferrer" className="boton boton-claro">Reservar por WhatsApp</a>
              <a href="#precios" className="boton !bg-transparent border border-plata hover:!bg-white/10">Ver precios</a>
            </div>
          </div>
          <img src="/logo.png" alt="Logo de CarvaDent" width="320" height="312" className="marca-portada mx-auto w-44 md:w-full md:max-w-[320px]" />
        </div>
      </section>

      <section id="precios" className="contenedor scroll-mt-20 space-y-6 py-14 md:py-20">
        <h2>¿Cuánto cuesta?</h2>
        <Precios />
      </section>

      <section className="bg-niebla">
        <div className="contenedor space-y-8 py-14 md:py-20">
          <h2>Cómo pedir tu hora</h2>
          <ol className="grid gap-6 md:grid-cols-3">
            {PASOS.map(([titulo, texto], i) => (
              <li key={titulo} className="border-t-2 border-azul pt-4">
                <span aria-hidden="true" className="font-display text-3xl font-light text-azul">{i + 1}</span>
                <h3 className="my-1">{titulo}</h3>
                <p className="text-gris">{texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="contenedor space-y-6 py-14 md:py-20">
        <h2>Visítanos</h2>
        <Visitanos />
      </section>
    </>
  );
}
