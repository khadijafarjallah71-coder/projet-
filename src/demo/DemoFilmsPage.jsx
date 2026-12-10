/**
 * ⚠️ DÉMONSTRATION UNIQUEMENT — NE PAS COPIER (la vraie liste est développée par l'étudiant 1).
 * Liste simple permettant d'accéder aux opérations Ajouter / Modifier / Supprimer.
 */
import { Link } from 'react-router-dom';
import { useFilms } from '../context/FilmsContext';
import { DeleteFilmButton } from '../features/film-management';

export default function DemoFilmsPage() {
  const { films, loading, error, refreshFilms } = useFilms();

  return (
    <section className="demo-page">
      <div className="demo-page-head">
        <div>
          <p className="demo-eyebrow">Démonstration</p>
          <h1>Films de l’API</h1>
          <p className="demo-muted">{loading ? 'Chargement…' : `${films.length} film${films.length > 1 ? 's' : ''}`}</p>
        </div>
        <Link to="/films/ajouter" className="fm-btn fm-btn--primary">
          + Ajouter un film
        </Link>
      </div>

      {error && (
        <div className="fm-state fm-state--error" role="alert">
          <p>{error}</p>
          <button type="button" className="fm-btn fm-btn--primary" onClick={() => refreshFilms().catch(() => {})}>
            Réessayer
          </button>
        </div>
      )}

      {!error && !loading && films.length === 0 && (
        <div className="fm-state">
          <p>Aucun film dans l’API pour le moment.</p>
        </div>
      )}

      {!error && films.length > 0 && (
        <ul className="demo-list">
          {films.map((film) => (
            <li key={film.id} className="demo-row">
              <img src={film.affiche} alt="" className="demo-thumb" referrerPolicy="no-referrer" loading="lazy" />
              <div className="demo-row-info">
                <Link to={`/films/${film.id}`} className="demo-row-title">
                  {film.titre}
                </Link>
                <span className="demo-muted">
                  {film.genre} · {film.annee} · ★ {film.note}/10
                </span>
              </div>
              <div className="demo-row-actions">
                <Link to={`/films/${film.id}`} className="fm-btn fm-btn--ghost">
                  Détails
                </Link>
                <Link to={`/films/modifier/${film.id}`} className="fm-btn fm-btn--ghost">
                  Modifier
                </Link>
                <DeleteFilmButton filmId={film.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
