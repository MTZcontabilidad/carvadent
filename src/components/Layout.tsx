import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

const NAV = [
  { to: '/', label: 'Inicio' },
  { to: '/servicios', label: 'Tratamientos y precios' },
  { to: '/nosotros', label: 'Nosotros' },
  { to: '/contacto', label: 'Contacto' },
];

const Marca = () => (
  <Link to="/" className="flex items-center gap-2 font-display text-[22px] uppercase tracking-wide">
    <img src="/logo.png" alt="" width="34" height="33" />
    <span><span className="font-medium text-azul">Carva</span><span className="font-light text-gris">dent</span></span>
  </Link>
);

export default function Layout() {
  const [abierto, setAbierto] = useState(false);
  const { pathname } = useLocation();
  const reservando = pathname === '/reservar';

  useEffect(() => {
    setAbierto(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const links = NAV.map((l) => (
    <NavLink key={l.to} to={l.to} end={l.to === '/'} className={({ isActive }) => `py-3 font-semibold hover:text-azul ${isActive ? 'text-azul underline underline-offset-8 decoration-2' : ''}`}>
      {l.label}
    </NavLink>
  ));

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:p-3">Saltar al contenido</a>
      <header className="sticky top-0 z-30 border-b border-plata/60 bg-white">
        <nav aria-label="Principal" className="contenedor flex h-[68px] items-center justify-between gap-6">
          <Marca />
          <div className="hidden items-center gap-7 md:flex">
            {links}
            <Link to="/reservar" className="boton">Reservar hora</Link>
          </div>
          <button type="button" className="flex h-11 w-11 items-center justify-center md:hidden" aria-expanded={abierto} aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setAbierto(!abierto)}>
            {abierto ? <X /> : <Menu />}
          </button>
        </nav>
        {abierto && <div className="contenedor flex flex-col border-t border-plata/60 pb-3 md:hidden">{links}</div>}
      </header>

      <main id="contenido" className="flex-1">
        <Outlet />
      </main>

      <footer className={`bg-noche text-plata ${reservando ? '' : 'pb-20 md:pb-0'}`}>
        <div className="contenedor space-y-2 py-10 text-[15px]">
          <p className="font-display text-xl text-white">{CLINIC_INFO.commercialName}, centro odontológico</p>
          <p>{CLINIC_INFO.address}. {CLINIC_INFO.hours}.</p>
          <p>{CLINIC_INFO.legalName}, RUT {CLINIC_INFO.rut}</p>
        </div>
      </footer>

      {!reservando && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-plata/60 bg-white p-3 md:hidden">
          <Link to="/reservar" className="boton w-full">Reservar hora</Link>
        </div>
      )}
    </div>
  );
}
