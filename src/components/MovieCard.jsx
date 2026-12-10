import { Link } from 'react-router-dom';
import Poster from './Poster';
import RatingBadge from './RatingBadge';

/** Carte de film : affiche, titre, genre, année, note et lien vers les détails. */
export default function MovieCard({ film }) {
  const { id, titre, genre, annee, note, affiche } = film;

  return (
    <article className="movie-card">
      <Link to={`/films/${id}`} className="movie-card-poster" tabIndex={-1} aria-hidden="true">
        <Poster src={affiche} title={titre} />
        <span className="movie-card-rating">
          <RatingBadge note={note} size="sm" />
        </span>
      </Link>

      <div className="movie-card-body">
        <h3 className="movie-card-title" title={titre}>
          {titre}
        </h3>
        <div className="movie-card-meta">
          <span className="chip">{genre}</span>
          <span className="movie-card-year">{annee}</span>
        </div>
        <Link to={`/films/${id}`} className="btn btn-outline btn-block">
          Voir les détails
        </Link>
      </div>
    </article>
  );
}
