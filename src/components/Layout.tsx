import { Outlet, Link, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Menu, X, Phone, MapPin, Mail, Tooth, Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CLINIC_INFO, formatCLP, waLink } from '../data/clinicData';
import { BrandLogoMark } from './Graphics3D';

const NAV_LINKS = [
  { path: '/', label: 'Inicio' },
  { path: '/servicios', label: 'Servicios' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/contacto', label: 'Contacto' },
];

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Helmet>
        <html lang="es-CL" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </Helmet>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 dark:bg-[#0D1522]/95 backdrop-blur-xl shadow-[0_4px_20px_rgba(21,128,141,0.08)] dark:shadow-[0_4px_20px_rgba(2,6,14,0.3)]'
            : 'bg-transparent'
        }`}
        role="banner"
      >
        <nav
          className="max-w-[1280px] mx-auto px-5 lg:px-8 h-[72px] flex items-center justify-between"
          aria-label="Navegación principal"
        >
          <Link
            to="/"
            className="flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
            aria-label="CarvaDent - Inicio"
          >
            <BrandLogoMark className="w-8 h-8" />
            <span className="font-display text-[20px] lg:text-[22px] font-bold tracking-tight text-[#0F292E] dark:text-[#F1F5F9]">
              Carva<span className="text-[#15808D] dark:text-[#38C6D4]">Dent</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative py-1 text-sm font-semibold whitespace-nowrap transition-colors ${
                  location.pathname === link.path
                    ? 'text-[#15808D] dark:text-[#38C6D4]'
                    : 'text-[#4C6C72] hover:text-[#0F292E] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute left-0 right-0 -bottom-1 h-[2.5px] rounded-full bg-[#15808D] dark:bg-[#38C6D4]" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={waLink('Hola, me gustaría reservar una hora en CarvaDent')}
              target="_blank"
              rel="noopener noreferrer"
              className="teal-cta min-h-[44px] px-5 lg:px-6 rounded-full text-white text-sm lg:text-base font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0D1522]"
              aria-label="Reservar por WhatsApp"
            >
              Reservar hora
            </a>

            <button
              className="md:hidden glass-pill w-11 h-11 rounded-full flex items-center justify-center text-[#0F292E] dark:text-[#E2E8F0] hover:bg-white dark:hover:bg-[#1D2B42] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="md:hidden fixed inset-0 top-[72px] bg-white dark:bg-[#0D1522] z-40 flex flex-col items-center gap-6 py-8 border-t border-white/80 dark:border-slate-700/50 animate-slide-down"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
          >
            <nav className="flex flex-col items-center gap-4 w-full px-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`w-full text-center py-3 text-lg font-semibold rounded-xl transition-colors ${
                    location.pathname === link.path
                      ? 'bg-teal-50 text-[#15808D] dark:bg-teal-900/30 dark:text-[#38C6D4]'
                      : 'text-[#4C6C72] hover:text-[#0F292E] dark:text-[#94A3B8] dark:hover:text-[#F1F5F9] hover:bg-teal-50 dark:hover:bg-teal-900/20'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={waLink('Hola, me gustaría reservar una hora en CarvaDent')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="teal-cta w-full text-center py-3 rounded-xl text-white font-semibold transition-colors"
              >
                Reservar hora por WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" className="pt-[72px] min-h-screen" role="main">
        <Outlet />
      </main>

      <footer className="relative z-10 border-t border-white/80 dark:border-slate-700/50 bg-white/45 dark:bg-[#0D1522]/70 backdrop-blur-md transition-colors" role="contentinfo">
        <div className="max-w-[1280px] mx-auto px-5 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2 mb-6" aria-label="CarvaDent - Inicio">
                <BrandLogoMark className="w-10 h-10" />
                <span className="font-display text-[24px] font-bold tracking-tight text-[#0F292E] dark:text-[#F1F5F9]">
                  Carva<span className="text-[#15808D] dark:text-[#38C6D4]">Dent</span>
                </span>
              </Link>
              <p className="text-[#527076] dark:text-[#94A3B8] text-base leading-relaxed max-w-xs mb-6">
                Clínica dental y estética facial en Iquique. Atención personalizada con tecnología de vanguardia.
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-[#527076] dark:text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" aria-hidden="true" />
                  <span>{CLINIC_INFO.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" aria-hidden="true" />
                  <a href={waLink('')} className="hover:text-[#15808D] dark:hover:text-[#38C6D4] transition-colors">
                    +56 9 3526 8830
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#15808D] dark:text-[#38C6D4]" aria-hidden="true" />
                  <span>carvadent@gmail.com</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#0F292E] dark:text-[#F1F5F9] mb-4">Servicios</h3>
              <nav aria-label="Servicios">
                <ul className="space-y-3">
                  {['Blanqueamiento Dental', 'Estética Facial', 'Limpieza Dental', 'Coronas y Prótesis', 'Examen Inicial'].map((service) => (
                    <li key={service}>
                      <Link
                        to="/servicios"
                        className="text-[#527076] dark:text-[#94A3B8] hover:text-[#15808D] dark:hover:text-[#38C6D4] transition-colors text-sm"
                      >
                        {service}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div>
              <h3 className="font-display text-lg font-bold text-[#0F292E] dark:text-[#F1F5F9] mb-4">Enlaces rápidos</h3>
              <nav aria-label="Enlaces rápidos">
                <ul className="space-y-3">
                  <li>
                    <Link to="/nosotros" className="text-[#527076] dark:text-[#94A3B8] hover:text-[#15808D] dark:hover:text-[#38C6D4] transition-colors text-sm">Nosotros</Link>
                  </li>
                  <li>
                    <Link to="/contacto" className="text-[#527076] dark:text-[#94A3B8] hover:text-[#15808D] dark:hover:text-[#38C6D4] transition-colors text-sm">Contacto</Link>
                  </li>
                  <li>
                    <Link to="/reservar" className="text-[#527076] dark:text-[#94A3B8] hover:text-[#15808D] dark:hover:text-[#38C6D4] transition-colors text-sm">Reservar hora</Link>
                  </li>
                  <li>
                    <a
                      href="/dentist_schedule.xlsx"
                      className="text-[#527076] dark:text-[#94A3B8] hover:text-[#15808D] dark:hover:text-[#38C6D4] transition-colors text-sm flex items-center gap-1"
                    >
                      <Tooth className="w-4 h-4" aria-hidden="true" />
                      Arancel
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/80 dark:border-slate-700/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#527076] dark:text-[#94A3B8]">
              <strong className="text-[#0F292E] dark:text-[#E2E8F0]">{CLINIC_INFO.legalName}</strong>
              · RUT {CLINIC_INFO.rut}
            </p>
            <p className="text-sm text-[#527076] dark:text-[#94A3B8]">
              {CLINIC_INFO.activity} · {CLINIC_INFO.address}
            </p>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
        .teal-cta {
          background: linear-gradient(135deg, #15808D 0%, #0F6B77 100%);
        }
        .teal-cta:hover {
          background: linear-gradient(135deg, #0F6B77 0%, #0A545D 100%);
        }
        .glass-pill {
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(12px);
        }
        .dark .glass-pill {
          background: rgba(13, 21, 34, 0.7);
        }
        .font-display {
          font-family: 'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif;
        }
      `}</style>
    </>
  );
}