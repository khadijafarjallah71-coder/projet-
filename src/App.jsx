import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import FilmsPage from './pages/FilmsPage';
import FilmDetailsPage from './pages/FilmDetailsPage';
import NotFoundPage from './pages/NotFoundPage';
import { AddFilmPage, EditFilmPage } from './features/film-management';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<FilmsPage />} />
        {/* Routes du module de l'étudiant 2 (déclarées avant /films/:id par lisibilité ;
            React Router donne de toute façon la priorité aux segments statiques). */}
        <Route path="/films/ajouter" element={<AddFilmPage />} />
        <Route path="/films/modifier/:id" element={<EditFilmPage />} />
        <Route path="/films/:id" element={<FilmDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
