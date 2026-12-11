/**
 * ⚠️ DÉMONSTRATION UNIQUEMENT — NE PAS COPIER (le projet principal a sa propre Navbar / son Layout).
 */
import { NavLink, Outlet } from 'react-router-dom';

export default function DemoLayout() {
  const linkClass = ({ isActive }) => `demo-link${isActive ? ' is-active' : ''}`;

  return (
    <div className="demo-shell">
      <header className="demo-header">
        <div className="demo-header-inner">
          <NavLink to="/films" className="demo-brand">
            <span className="demo-brand-mark" aria-hidden="true" />
            Ciné<span>Thèque</span>
            <small>Démo CRUD</small>
          </NavLink>
          <nav aria-label="Navigation de démonstration">
            <NavLink to="/films" end className={linkClass}>
              Films
            </NavLink>
            <NavLink to="/films/ajouter" className={linkClass}>
              Ajouter un film
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="demo-main">
        <Outlet />
      </main>
      <footer className="demo-footer">
        Application de démonstration du module <code>src/features/film-management</code> — Partie 2
      </footer>
    </div>
  );
}
