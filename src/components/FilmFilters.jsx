/** Barre de recherche par titre + filtre par genre (composant contrôlé). */
export default function FilmFilters({ search, onSearchChange, genre, onGenreChange, genres, onReset }) {
  const hasFilters = search.trim() !== '' || genre !== '';

  return (
    <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
      <label className="field field--search">
        <span className="sr-only">Rechercher un film par titre</span>
        <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <path
            fill="currentColor"
            d="M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24-1.4 1.4-4.24-4.24A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"
          />
        </svg>
        <input
          type="search"
          placeholder="Rechercher par titre…"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          autoComplete="off"
        />
      </label>

      <label className="field field--select">
        <span className="sr-only">Filtrer par genre</span>
        <select value={genre} onChange={(event) => onGenreChange(event.target.value)}>
          <option value="">Tous les genres</option>
          {genres.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <button type="button" className="btn btn-ghost" onClick={onReset} disabled={!hasFilters}>
        Réinitialiser
      </button>
    </form>
  );
}
