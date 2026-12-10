/** Note du film sur 10, avec étoile. */
export default function RatingBadge({ note, size = 'md' }) {
  const value = Number(note);
  const display = Number.isFinite(value) ? value.toFixed(1).replace('.0', '') : '—';
  const level = value >= 8 ? 'high' : value >= 6 ? 'mid' : 'low';

  return (
    <span className={`rating rating--${size} rating--${level}`} aria-label={`Note : ${display} sur 10`}>
      <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
        <path
          fill="currentColor"
          d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8L12 2.5Z"
        />
      </svg>
      <strong>{display}</strong>
      <span className="rating-scale">/10</span>
    </span>
  );
}
