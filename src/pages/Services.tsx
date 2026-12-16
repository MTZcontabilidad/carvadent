import { Link } from 'react-router-dom';
import Precios from '../components/Precios';
import { TRATAMIENTOS, formatCLP, precioDesde } from '../data/clinicData';
import useTitle from '../useTitle';

export default function Services() {
  useTitle('Tratamientos y precios');
  return (
    <div className="contenedor space-y-14 py-10 md:py-16">
      <section className="space-y-6">
        <h1>Tratamientos</h1>
        <ul className="border-t border-plata/60">
          {TRATAMIENTOS.map((t) => (
            <li key={t.id} className="border-b border-plata/60">
              <Link to={`/servicios/${t.id}`} className="group grid gap-1 py-5 md:grid-cols-[1.2fr_2fr_auto] md:items-center md:gap-6">
                <h3 className="group-hover:text-azul">{t.nombre}</h3>
                <p className="text-gris">{t.texto}</p>
                <p className="font-semibold text-azul">Desde {formatCLP(precioDesde(t.categorias))}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-6">
        <h2>Arancel</h2>
        <Precios />
      </section>
    </div>
  );
}
