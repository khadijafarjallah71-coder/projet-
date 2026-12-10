import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import FilmFilters from '../components/FilmFilters';
import Loader from '../components/Loader';
import MovieCard from '../components/MovieCard';
import PageHeader from '../components/PageHeader';
import StatusMessage from '../components/StatusMessage';
import { useFilms } from '../context/FilmsContext';
import { extractGenres, normalizeText } from '../utils/format';

export default function FilmsPage() {
  const { films, loading, error, refreshFilms } = useFilms();

  // Les critères sont stockés dans l'URL (?q=…&genre=…) : ils survivent
  // au retour arrière depuis la page de détails et sont partageables.
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('q') ?? '';
  const genre = searchParams.get('genre') ?? '';

  const updateParam = (key, value) => {
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );
  };

  const genres = useMemo(() => extractGenres(films), [films]);

  const filteredFilms = useMemo(() => {
    const query = normalizeText(search);
    return films.filter((film) => {
      const matchesTitle = !query || normalizeText(film.titre).includes(query);
      const matchesGenre = !genre || film.genre === genre;
      return matchesTitle && matchesGenre;
    });
  }, [films, search, genre]);

  const resetFilters = () => setSearchParams({}, { replace: true });

  const retry = () => refreshFilms().catch(() => {});

  let content;
  if (loading) {
    content = <Loader label="Chargement des films…" />;
  } else if (error) {
    content = (
      <StatusMessage
        variant="error"
        title="Erreur de connexion à l’API"
        actions={
          <button type="button" className="btn btn-primary" onClick={retry}>
            Réessayer
          </button>
        }
      >
        <p>{error}</p>
      </StatusMessage>
    );
  } else if (films.length === 0) {
    content = (
      <StatusMessage
        variant="empty"
        title="Aucun film dans le catalogue"
        actions={
          <Link to="/films/ajouter" className="btn btn-primary">
            Ajouter un film
          </Link>
        }
      >
        <p>L’API ne contient encore aucun film.</p>
      </StatusMessage>
    );
  } else if (filteredFilms.length === 0) {
    content = (
      <StatusMessage
        variant="empty"
        title="Aucun film ne correspond à vos critères"
        actions={
          <button type="button" className="btn btn-outline" onClick={resetFilters}>
            Réinitialiser les filtres
          </button>
        }
      >
        <p>
          Aucun résultat
          {search.trim() && (
            <>
              {' '}
              pour « <strong>{search.trim()}</strong> »
            </>
          )}
          {genre && (
            <>
              {' '}
              dans le genre <strong>{genre}</strong>
            </>
          )}
          . Essayez un autre titre ou un autre genre.
        </p>
      </StatusMessage>
    );
  } else {
    content = (
      <div className="movie-grid">
        {filteredFilms.map((film) => (
          <MovieCard key={film.id} film={film} />
        ))}
      </div>
    );
  }

  return (
    <section className="container page-section">
      <PageHeader
        eyebrow="Catalogue"
        title="Tous les films"
        subtitle="Recherchez un titre ou filtrez par genre pour trouver votre prochaine séance."
      />

      <FilmFilters
        search={search}
        onSearchChange={(value) => updateParam('q', value)}
        genre={genre}
        onGenreChange={(value) => updateParam('genre', value)}
        genres={genres}
        onReset={resetFilters}
      />

      {!loading && !error && films.length > 0 && (
        <p className="results-count" aria-live="polite">
          {filteredFilms.length} film{filteredFilms.length > 1 ? 's' : ''} affiché
          {filteredFilms.length > 1 ? 's' : ''} sur {films.length}
        </p>
      )}

      {content}
    </section>
  );
}
