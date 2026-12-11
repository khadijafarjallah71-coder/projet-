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
  );
}
