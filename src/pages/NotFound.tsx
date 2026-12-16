import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="contenedor space-y-4 py-24">
      <h1>Esta página no existe</h1>
      <Link to="/" className="boton">Volver al inicio</Link>
    </div>
  );
}
