/** Normalise un texte pour la recherche : minuscules, sans accents, espaces réduits. */
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/** Liste triée et dédoublonnée des genres présents dans les films. */
export function extractGenres(films) {
  const genres = new Set(films.map((film) => film.genre?.trim()).filter(Boolean));
  return [...genres].sort((a, b) => a.localeCompare(b, 'fr'));
}

/** 148 → "2 h 28" */
export function formatDuration(minutes) {
  const total = Number(minutes);
  if (!Number.isFinite(total) || total <= 0) return '';
  const hours = Math.floor(total / 60);
  const rest = total % 60;
  if (!hours) return `${rest} min`;
  return `${hours} h ${String(rest).padStart(2, '0')}`;
}
