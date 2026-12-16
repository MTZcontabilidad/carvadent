import { Link, useParams } from 'react-router-dom';
import { Filas } from '../components/Precios';
import { ARANCEL, TRATAMIENTOS } from '../data/clinicData';
import useTitle from '../useTitle';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { serviceId } = useParams();
  const t = TRATAMIENTOS.find((x) => x.id === serviceId);
  useTitle(t?.nombre ?? 'Página no encontrada');
  if (!t) return <NotFound />;

  return (
    <div className="contenedor max-w-[780px] space-y-6 py-10 md:py-16">
      <Link to="/servicios" className="font-semibold text-azul underline underline-offset-4">Todos los tratamientos</Link>
      <h1>{t.nombre}</h1>
      <p className="text-xl text-gris">{t.texto}</p>
      <Filas items={ARANCEL.filter((a) => t.categorias.includes(a.categoria))} />
      <p className="text-sm text-gris">Toca un precio para pedir hora. El presupuesto definitivo se entrega en el examen inicial.</p>
    </div>
  );
}
