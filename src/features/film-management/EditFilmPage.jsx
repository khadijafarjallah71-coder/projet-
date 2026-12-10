<<<<<<< HEAD
import { useParams } from 'react-router-dom';
import PlaceholderNotice from '../../components/PlaceholderNotice';

/** Placeholder : le formulaire de modification est développé par l'étudiant 2. */
export default function EditFilmPage() {
  const { id } = useParams();
  return (
    <PlaceholderNotice
      title={`Modifier le film n° ${id}`}
      description="Le formulaire de modification (pré-rempli, avec validation et appel à updateFilm) sera fourni par le module « gestion des films » de l’étudiant 2."
      backTo={`/films/${id}`}
      backLabel="Retour aux détails"
    />
=======
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFilms } from '../../context/FilmsContext';
import { getFilmById, updateFilm } from '../../services/filmsApi';
import FilmForm from './FilmForm';
import PageShell from './PageShell';
import Spinner from './Spinner';
import { filmToFormValues } from './filmValidation';

/** Route /films/modifier/:id : modification d'un film via PUT. */
export default function EditFilmPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshFilms } = useFilms();

  // Résultat du chargement associé à sa clé (id + tentative) :
  // tant que la clé ne correspond pas, la page est en chargement.
  const [attempt, setAttempt] = useState(0);
  const requestKey = `${id}#${attempt}`;
  const [load, setLoad] = useState({ key: null, film: null, notFound: false, error: null });
  const loading = load.key !== requestKey;

  useEffect(() => {
    const controller = new AbortController();

    getFilmById(id, { signal: controller.signal })
      .then((film) => {
        const found = film && typeof film === 'object' && film.id !== undefined;
        setLoad({ key: requestKey, film: found ? film : null, notFound: !found, error: null });
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;
        const notFound = error.status === 404;
        setLoad({ key: requestKey, film: null, notFound, error: notFound ? null : error.message });
      });

    return () => controller.abort();
  }, [id, requestKey]);

  const handleSubmit = async (film) => {
    const updated = await updateFilm(id, film);
    await refreshFilms().catch(() => {});
    return updated;
  };

  const handleSuccess = useCallback(() => navigate(`/films/${id}`), [navigate, id]);

  if (loading) {
    return (
      <PageShell eyebrow="Modification" title="Modifier un film">
        <div className="fm-state" role="status">
          <Spinner large />
          <p>Chargement du film…</p>
        </div>
      </PageShell>
    );
  }

  if (load.notFound) {
    return (
      <PageShell eyebrow="Modification" title="Film introuvable">
        <div className="fm-state fm-state--warning" role="alert">
          <p>Aucun film ne correspond à l’identifiant « {id} ». Il a peut-être été supprimé.</p>
          <Link to="/films" className="fm-btn fm-btn--primary">
            Retour à la liste des films
          </Link>
        </div>
      </PageShell>
    );
  }

  if (load.error) {
    return (
      <PageShell eyebrow="Modification" title="Modifier un film">
        <div className="fm-state fm-state--error" role="alert">
          <p>{load.error}</p>
          <div className="fm-state-actions">
            <button type="button" className="fm-btn fm-btn--primary" onClick={() => setAttempt((n) => n + 1)}>
              Réessayer
            </button>
            <Link to="/films" className="fm-btn fm-btn--ghost">
              Retour à la liste
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Modification"
      title={`Modifier « ${load.film.titre} »`}
      subtitle="Mettez à jour les informations puis enregistrez vos modifications."
    >
      <FilmForm
        key={requestKey}
        mode="edit"
        initialValues={filmToFormValues(load.film)}
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
        successMessage="Les modifications ont été enregistrées."
        cancelTo={`/films/${id}`}
      />
    </PageShell>
>>>>>>> master
  );
}
