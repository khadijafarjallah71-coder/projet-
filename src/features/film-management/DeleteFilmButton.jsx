<<<<<<< HEAD
/**
 * Placeholder du bouton de suppression.
 * Props : filmId (obligatoire) — identifiant du film à supprimer.
 * La vraie logique (confirmation, deleteFilm, refreshFilms, redirection)
 * sera implémentée par l'étudiant 2.
 */
export default function DeleteFilmButton({ filmId }) {
  return (
    <button
      type="button"
      className="btn btn-danger"
      data-film-id={filmId}
      disabled
      title="Disponible avec le module de l’étudiant 2"
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path
          fill="currentColor"
          d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12H7L6 9Zm4 2v8h2v-8h-2Zm4 0v8h2v-8h-2Z"
        />
      </svg>
      Supprimer
    </button>
=======
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useFilms } from '../../context/FilmsContext';
import { deleteFilm } from '../../services/filmsApi';
import { SUCCESS_REDIRECT_DELAY } from './constants';
import Spinner from './Spinner';

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path fill="currentColor" d="M9 3h6l1 2h4v2H4V5h4l1-2Zm-3 6h12l-1 12H7L6 9Zm4 2v8h2v-8h-2Zm4 0v8h2v-8h-2Z" />
  </svg>
);

/**
 * Bouton de suppression d'un film.
 * Usage : <DeleteFilmButton filmId={film.id} />
 *
 * 1. Ouvre une fenêtre de confirmation.
 * 2. Envoie DELETE à l'API.
 * 3. Affiche une confirmation, recharge la liste (refreshFilms) puis redirige vers /films.
 * En cas d'échec, l'erreur est affichée et l'utilisateur peut réessayer.
 */
export default function DeleteFilmButton({ filmId }) {
  const navigate = useNavigate();
  const { films, refreshFilms } = useFilms();
  const titleId = useId();
  const cancelRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | deleting | success
  const [error, setError] = useState(null);

  const film = films.find((item) => String(item.id) === String(filmId));
  const filmLabel = film?.titre ? `« ${film.titre} »` : 'ce film';
  const busy = status !== 'idle';

  const close = () => {
    if (busy) return;
    setOpen(false);
    setError(null);
  };

  // Fenêtre ouverte : focus sur « Annuler », touche Échap, défilement bloqué.
  useEffect(() => {
    if (!open) return undefined;
    cancelRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open || busy) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setError(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, busy]);

  // Après la suppression : message visible un instant, puis redirection vers la liste.
  useEffect(() => {
    if (status !== 'success') return undefined;
    const timer = setTimeout(() => navigate('/films', { replace: true }), SUCCESS_REDIRECT_DELAY);
    return () => clearTimeout(timer);
  }, [status, navigate]);

  const handleDelete = async () => {
    setStatus('deleting');
    setError(null);
    try {
      await deleteFilm(filmId);
    } catch (err) {
      setError(
        err?.status === 404
          ? 'Ce film n’existe plus : il a peut-être déjà été supprimé.'
          : err?.message || 'La suppression a échoué. Veuillez réessayer.',
      );
      setStatus('idle');
      return;
    }
    // Le film est supprimé : on recharge la liste (un échec ici n'annule pas la suppression).
    await refreshFilms().catch(() => {});
    setStatus('success');
  };

  const dialog = (
    <div
      className="fm-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="fm-dialog" role="alertdialog" aria-modal="true" aria-labelledby={titleId}>
        {status === 'success' ? (
          <div className="fm-dialog-body fm-dialog-body--success" role="status">
            <span className="fm-dialog-icon fm-dialog-icon--success" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28">
                <path fill="currentColor" d="m9.5 16.2-4.2-4.2-1.4 1.4 5.6 5.6 11-11-1.4-1.4-9.6 9.6Z" />
              </svg>
            </span>
            <h2 id={titleId}>Film supprimé</h2>
            <p>{film?.titre ? `« ${film.titre} » a bien été supprimé.` : 'Le film a bien été supprimé.'}</p>
            <p className="fm-muted">Redirection vers la liste des films…</p>
          </div>
        ) : (
          <>
            <div className="fm-dialog-body">
              <span className="fm-dialog-icon" aria-hidden="true">
                <TrashIcon />
              </span>
              <h2 id={titleId}>Supprimer {filmLabel} ?</h2>
              <p>Cette action est définitive : le film sera supprimé de la base de données.</p>
              {error && (
                <p className="fm-error fm-dialog-error" role="alert">
                  {error}
                </p>
              )}
            </div>
            <div className="fm-dialog-actions">
              <button ref={cancelRef} type="button" className="fm-btn fm-btn--ghost" onClick={close} disabled={busy}>
                Annuler
              </button>
              <button type="button" className="fm-btn fm-btn--danger-solid" onClick={handleDelete} disabled={busy}>
                {status === 'deleting' ? <Spinner /> : <TrashIcon />}
                {status === 'deleting' ? 'Suppression…' : error ? 'Réessayer' : 'Supprimer définitivement'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      <button type="button" className="fm-btn fm-btn--danger" onClick={() => setOpen(true)} disabled={busy}>
        <TrashIcon />
        Supprimer
      </button>
      {open && createPortal(dialog, document.body)}
    </>
>>>>>>> master
  );
}
