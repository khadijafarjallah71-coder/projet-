/**
 * ⚠️ App de DÉMONSTRATION — NE PAS COPIER.
 * Dans le projet principal, seules les deux routes marquées « module » sont à brancher
 * (voir INTEGRATION.md).
 */
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import DemoLayout from './demo/DemoLayout';
import DemoFilmsPage from './demo/DemoFilmsPage';
import DemoFilmDetailsPage from './demo/DemoFilmDetailsPage';
import { AddFilmPage, EditFilmPage } from './features/film-management';

function DemoNotFound() {
  return (
    <section className="demo-page">
      <div className="fm-state">
        <h1 className="demo-title-sm">Page introuvable</h1>
        <Link to="/films" className="fm-btn fm-btn--primary">
          Retour à la liste
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<DemoLayout />}>
        <Route path="/" element={<Navigate to="/films" replace />} />
        <Route path="/films" element={<DemoFilmsPage />} />
        {/* module */}
        <Route path="/films/ajouter" element={<AddFilmPage />} />
        {/* module */}
        <Route path="/films/modifier/:id" element={<EditFilmPage />} />
        <Route path="/films/:id" element={<DemoFilmDetailsPage />} />
        <Route path="*" element={<DemoNotFound />} />
      </Route>
    </Routes>
  );
}
