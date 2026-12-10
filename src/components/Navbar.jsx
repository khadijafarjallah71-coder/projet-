import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Logo from './Logo';

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/films', label: 'Films', end: true },
  { to: '/films/ajouter', label: 'Ajouter un film', end: true },
];

/** Barre de navigation réutilisable, responsive (menu burger sur mobile). */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Ferme le menu mobile à chaque changement de page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <nav className="navbar-inner container" aria-label="Navigation principale">
        <Link to="/" className="navbar-brand" aria-label="CinéThèque — accueil">
          <Logo size={34} />
        </Link>

        <button
          type="button"
          className={`navbar-toggle${open ? ' is-open' : ''}`}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="navbar-links"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul id="navbar-links" className={`navbar-links${open ? ' is-open' : ''}`}>
          {LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `navbar-link${to === '/films/ajouter' ? ' navbar-link--cta' : ''}${isActive ? ' is-active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
