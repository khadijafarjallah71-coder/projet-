/**
 * Genres proposés dans la liste déroulante.
 * La liste est complétée automatiquement par les genres déjà présents dans l'API
 * (voir FilmForm), pour ne jamais perdre le genre d'un film existant.
 */
export const DEFAULT_GENRES = [
  'Action',
  'Animation',
  'Aventure',
  'Biopic',
  'Comédie',
  'Comédie musicale',
  'Documentaire',
  'Drame',
  'Fantastique',
  'Guerre',
  'Historique',
  'Horreur',
  'Policier',
  'Romance',
  'Science-fiction',
  'Thriller',
  'Western',
];

/** Fusionne plusieurs sources de genres, sans doublon, triées en français. */
export function mergeGenres(...sources) {
  const set = new Set();
  for (const source of sources) {
    for (const genre of source) {
      const value = String(genre ?? '').trim();
      if (value) set.add(value);
    }
  }
  return [...set].sort((a, b) => a.localeCompare(b, 'fr'));
}
