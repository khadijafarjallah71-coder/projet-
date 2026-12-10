import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Poster from '../components/Poster';
import { useFilms } from '../context/FilmsContext';
import { extractGenres } from '../utils/format';

export default function HomePage() {
  const { films, loading, error } = useFilms();

  // Statistiques et sélection calculées à partir des vraies données de l'API.
  const { stats, featured } = useMemo(() => {
    const notes = films.map((film) => Number(film.note)).filter(Number.isFinite);
    const average = notes.length ? notes.reduce((sum, n) => sum + n, 0) / notes.length : 0;
    return {
      stats: [
        { value: films.length, label: 'Films' },
        { value: extractGenres(films).length, label: 'Genres' },
        { value: average ? average.toFixed(1) : '—', label: 'Note moyenne' },
      ],
      featured: [...films].sort((a, b) => Number(b.note) - Number(a.note)).slice(0, 5),
    };
  }, [films]);

  const hasData = !loading && !error && films.length > 0;

  return (
    <>
      <section className="hero">
        <div className="hero-backdrop" aria-hidden="true" />
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-logo">
              <Logo size={64} withText={false} />
            </div>
            <p className="eyebrow">Votre salle de projection personnelle</p>
            <h1 className="hero-title">
              Ciné<span>Thèque</span>
            </h1>
            <p className="hero-lead">
              Parcourez votre catalogue de films, recherchez un titre en un instant, filtrez par genre et découvrez
              pour chaque œuvre son réalisateur, sa durée et sa note. Une vitrine élégante pour gérer toute votre
              collection.
            </p>
            <div className="hero-actions">
              <Link to="/films" className="btn btn-primary btn-lg">
                Découvrir les films
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path fill="currentColor" d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4Z" />
                </svg>
              </Link>
            </div>

            {hasData && (
              <dl className="hero-stats">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {hasData && (
            <div className="hero-posters" aria-hidden="true">
              {featured.slice(0, 3).map((film, index) => (
                <div key={film.id} className={`hero-poster hero-poster--${index + 1}`}>
                  <Poster src={film.affiche} title={film.titre} eager />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="container features">
        {[
          {
            title: 'Catalogue complet',
            text: 'Tous les films de l’API réunis sous forme de cartes claires et soignées.',
            icon: 'M4 4h16v16H4V4Zm2 2v3h3V6H6Zm5 0v3h3V6h-3Zm5 0v3h2V6h-2ZM6 11v3h3v-3H6Zm5 0v3h3v-3h-3Zm5 0v3h2v-3h-2ZM6 16v2h3v-2H6Zm5 0v2h3v-2h-3Zm5 0v2h2v-2h-2Z',
          },
          {
            title: 'Recherche & filtres',
            text: 'Trouvez un film par son titre et affinez la liste par genre, instantanément.',
            icon: 'M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24-1.4 1.4-4.24-4.24A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z',
          },
          {
            title: 'Fiches détaillées',
            text: 'Réalisateur, année, durée et note : toutes les informations en un coup d’œil.',
            icon: 'M6 2h9l5 5v15H6V2Zm8 1.5V8h4.5L14 3.5ZM8 12v2h8v-2H8Zm0 4v2h8v-2H8Z',
          },
        ].map((feature) => (
          <article key={feature.title} className="feature-card">
            <span className="feature-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24">
                <path fill="currentColor" d={feature.icon} />
              </svg>
            </span>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
