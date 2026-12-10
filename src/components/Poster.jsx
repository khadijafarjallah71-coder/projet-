import { useState } from 'react';

/**
 * Affiche d'un film avec repli élégant si l'image est absente ou cassée.
 */
export default function Poster({ src, title, className = '', eager = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const broken = !src || failedSrc === src;

  if (broken) {
    return (
      <div className={`poster poster--fallback ${className}`} role="img" aria-label={`Affiche indisponible : ${title}`}>
        <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
          <path
            fill="currentColor"
            d="M4 4h2l2 3h3L9 4h3l2 3h3l-2-3h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm-1 5v10h18V9H3Z"
          />
        </svg>
        <span>{title}</span>
      </div>
    );
  }

  return (
    <img
      className={`poster ${className}`}
      src={src}
      alt={`Affiche du film ${title}`}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
    />
  );
}
