import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Loader from '../components/Loader';
import Poster from '../components/Poster';
import RatingBadge from '../components/RatingBadge';
import StatusMessage from '../components/StatusMessage';
import { DeleteFilmButton } from '../features/film-management';
import { getFilmById } from '../services/filmsApi';
import { formatDuration } from '../utils/format';

export default function FilmDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [reloadKey, setReloadKey] = useState(0);
  // Résultat de la dernière requête, associé à sa clé (id + tentative).
  // Tant que la clé ne correspond pas à la requête courante, on est en chargement.
  const requestKey = `${id}#${reloadKey}`;
  const [result, setResult] = useState({ key: null, film: null, error: null, notFound: false });
  const loading = result.key !== requestKey;
  const { film, error, notFound } = result;

  useEffect(() => {
    const controller = new AbortController();

    getFilmById(id, { signal: controller.signal })
      .then((data) => {
        const isValid = data && typeof data === 'object' && data.id !== undefined;
        setResult({ key: requestKey, film: isValid ? data : null, error: null, notFound: !isValid });
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        const isNotFound = err.status === 404;
        setResult({ key: requestKey, film: null, error: isNotFound ? null : err.message, notFound: isNotFound });
      });

    return () => controller.abort();
  }, [id, requestKey]);

  if (loading) {
    return (
      <section className="container page-section">
        <Loader label="Chargement du film…" />
      </section>
    );
  }

  if (notFound) {
    return (
      <section className="container page-section">
        <StatusMessage
          variant="empty"
          title="Film introuvable"
          actions={
            <Link to="/films" className="btn btn-primary">
              Retour à la liste des films
            </Link>
          }
        >
          <p>Aucun film ne correspond à l’identifiant « {id} ».</p>
        </StatusMessage>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container page-section">
        <StatusMessage
          variant="error"
          title="Erreur de connexion à l’API"
          actions={
            <>
              <button type="button" className="btn btn-primary" onClick={() => setReloadKey((k) => k + 1)}>
                Réessayer
              </button>
              <Link to="/films" className="btn btn-ghost">
                Retour à la liste
              </Link>
            </>
          }
        >
          <p>{error}</p>
        </StatusMessage>
      </section>
    );
  }

  const duration = formatDuration(film.duree);
  const details = [
    { label: 'Réalisateur', value: film.realisateur },
    { label: 'Genre', value: film.genre },
    { label: 'Année de sortie', value: film.annee },
    { label: 'Durée', value: `${film.duree} minutes${duration ? ` (${duration})` : ''}` },
    { label: 'Note', value: <RatingBadge note={film.note} /> },
  ];

  return (
    <article className="details">
      <div className="details-backdrop" aria-hidden="true">
        {film.affiche && <img src={film.affiche} alt="" referrerPolicy="no-referrer" />}
      </div>

      <div className="container details-inner">
        <button type="button" className="btn btn-ghost details-back" onClick={() => navigate(-1)}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d="m10.8 5.3 1.4 1.4L7.9 11H20v2H7.9l4.3 4.3-1.4 1.4L4.1 12l6.7-6.7Z" />
          </svg>
          Retour
        </button>

        <div className="details-layout">
          <div className="details-poster">
            <Poster src={film.affiche} title={film.titre} eager />
          </div>

          <div className="details-info">
            <p className="eyebrow">{film.genre}</p>
            <h1 className="details-title">{film.titre}</h1>
            <p className="details-subtitle">
              Un film de <strong>{film.realisateur}</strong> · {film.annee}
              {duration && ` · ${duration}`}
            </p>

            <dl className="details-grid">
              {details.map((item) => (
                <div key={item.label} className="details-item">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="details-actions">
              <Link to={`/films/modifier/${film.id}`} className="btn btn-primary">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="m14.1 5.1 4.8 4.8L8.8 20H4v-4.8L14.1 5.1Zm1.4-1.4 1.8-1.8a1 1 0 0 1 1.4 0l3.4 3.4a1 1 0 0 1 0 1.4l-1.8 1.8-4.8-4.8Z"
                  />
                </svg>
                Modifier
              </Link>
              <DeleteFilmButton filmId={film.id} />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
