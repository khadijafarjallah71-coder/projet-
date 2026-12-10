/**
 * ⚠️ DÉMONSTRATION UNIQUEMENT — NE PAS COPIER (la vraie page détails est développée par l'étudiant 1).
 * Page minimale : sert de cible à la redirection après modification et montre
 * l'utilisation de <DeleteFilmButton filmId={film.id} />.
 */
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DeleteFilmButton } from '../features/film-management';
import { getFilmById } from '../services/filmsApi';

export default function DemoFilmDetailsPage() {
  const { id } = useParams();
  const [result, setResult] = useState({ id: null, film: null, error: null });
  const loading = result.id !== id;

  useEffect(() => {
    const controller = new AbortController();
    getFilmById(id, { signal: controller.signal })
      .then((film) => setResult({ id, film, error: null }))
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setResult({ id, film: null, error: error.status === 404 ? 'Film introuvable' : error.message });
      });
    return () => controller.abort();
  }, [id]);

  if (loading) return <p className="demo-page demo-muted">Chargement…</p>;

  if (result.error) {
    return (
      <section className="demo-page">
        <div className="fm-state fm-state--warning" role="alert">
          <h1 className="demo-title-sm">{result.error}</h1>
          <Link to="/films" className="fm-btn fm-btn--primary">
            Retour à la liste
          </Link>
        </div>
      </section>
    );
  }

  const { film } = result;

  return (
    <section className="demo-page demo-details">
      <img src={film.affiche} alt={`Affiche de ${film.titre}`} className="demo-details-poster" referrerPolicy="no-referrer" />
      <div>
        <p className="demo-eyebrow">{film.genre}</p>
        <h1>{film.titre}</h1>
        <dl className="demo-dl">
          <dt>Réalisateur</dt>
          <dd>{film.realisateur}</dd>
          <dt>Année</dt>
          <dd>{film.annee}</dd>
          <dt>Durée</dt>
          <dd>{film.duree} minutes</dd>
          <dt>Note</dt>
          <dd>{film.note} / 10</dd>
        </dl>
        <div className="demo-actions">
          <Link to={`/films/modifier/${film.id}`} className="fm-btn fm-btn--primary">
            Modifier
          </Link>
          <DeleteFilmButton filmId={film.id} />
          <Link to="/films" className="fm-btn fm-btn--ghost">
            Retour
          </Link>
        </div>
      </div>
    </section>
  );
}
