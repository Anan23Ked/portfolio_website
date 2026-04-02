import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const links = [
  { to: '/installations', label: 'Installations' },
  { to: '/writing', label: 'Writing' },
  { to: '/process', label: 'Process' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Check if current page has dark background
  const isDarkPage = location.pathname.startsWith('/installations');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 px-10 md:px-16 lg:px-20
        flex items-center justify-between h-16
        transition-all duration-300
        ${isDarkPage
          ? scrolled
            ? 'bg-ink/95 backdrop-blur-sm border-b border-ink-soft'
            : 'bg-transparent'
          : scrolled
            ? 'bg-cream-100/95 backdrop-blur-sm border-b border-cream-400/60'
            : 'bg-transparent'
        }
      `}
    >
      <Link
        to="/"
        className={`font-serif text-[15px] tracking-wide hover:opacity-70 transition-opacity ${
          isDarkPage ? 'text-cream-200' : 'text-ink'
        }`}
      >
        Ananya Kedlaya
      </Link>

      <div className="hidden md:flex items-center gap-10">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={`
              label transition-colors duration-200
              ${location.pathname.startsWith(to)
                ? isDarkPage
                  ? 'text-cream-200 border-b border-cream-200 pb-px'
                  : 'text-ink border-b border-ink pb-px'
                : isDarkPage
                  ? 'text-stone-dark hover:text-cream-200'
                  : 'text-stone-muted hover:text-ink'
              }
            `}
          >
            {label}
          </Link>
        ))}
      </div>

      <button
        className="md:hidden flex flex-col gap-1.5 p-1"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={`block w-5 h-px transition-all duration-200 ${menuOpen ? 'rotate-45 translate-y-2' : ''} ${isDarkPage ? 'bg-cream-200' : 'bg-ink'}`} />
        <span className={`block w-5 h-px transition-all duration-200 ${menuOpen ? 'opacity-0' : ''} ${isDarkPage ? 'bg-cream-200' : 'bg-ink'}`} />
        <span className={`block w-5 h-px transition-all duration-200 ${menuOpen ? '-rotate-45 -translate-y-2' : ''} ${isDarkPage ? 'bg-cream-200' : 'bg-ink'}`} />
      </button>

      {menuOpen && (
        <div className={`md:hidden absolute top-16 left-0 right-0 border-b px-10 py-8 flex flex-col gap-6 ${
          isDarkPage
            ? 'bg-ink border-ink-soft'
            : 'bg-cream-100 border-cream-400/60'
        }`}>
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`label text-base ${
                location.pathname.startsWith(to)
                  ? isDarkPage
                    ? 'text-cream-200'
                    : 'text-ink'
                  : isDarkPage
                    ? 'text-stone-dark'
                    : 'text-stone-muted'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
