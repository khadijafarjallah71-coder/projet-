/**
 * ⚠️ IMPLÉMENTATION LOCALE DE DÉMONSTRATION — NE PAS COPIER dans le projet principal.
 * Le projet de l'étudiant 1 possède son propre filmsApi.js qui exporte les mêmes fonctions :
 *   getFilms(), getFilmById(id), createFilm(film), updateFilm(id, film), deleteFilm(id)
 *
 * Fetch API uniquement. URL configurable via VITE_API_URL.
 * L'API fournie (json-server) expose les films sur /movies.
 */
const DEFAULT_API_URL = 'http://localhost:3000/movies';

const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

/** Erreur enrichie : message lisible, status HTTP (0 = API injoignable), details (corps de la réponse). */
function createApiError(message, status = 0, details = null) {
  const error = new Error(message);
  error.name = 'ApiError';
  error.status = status;
  error.details = details;
  return error;
}

async function readJson(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

async function request(path = '', { method = 'GET', body, signal } = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      signal,
      headers: body !== undefined ? JSON_HEADERS : { Accept: 'application/json' },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (networkError) {
    if (networkError.name === 'AbortError') throw networkError;
    throw createApiError(
      "Impossible de se connecter à l'API. Vérifiez que le serveur est démarré (npm start dans le dossier api-films).",
    );
  }

  const data = await readJson(response);

  if (!response.ok) {
    const apiMessages = Array.isArray(data?.errors) ? data.errors.join(' ') : '';
    const message =
      apiMessages ||
      (response.status === 404
        ? 'Ressource introuvable.'
        : `Erreur HTTP ${response.status}${response.statusText ? ` (${response.statusText})` : ''}.`);
    throw createApiError(message, response.status, data);
  }

  return data;
}

const encodeId = (id) => `/${encodeURIComponent(id)}`;

export function getFilms(options) {
  return request('', options).then((data) => (Array.isArray(data) ? data : []));
}

export function getFilmById(id, options) {
  return request(encodeId(id), options);
}

export function createFilm(film) {
  return request('', { method: 'POST', body: film });
}

export function updateFilm(id, film, { partial = false } = {}) {
  return request(encodeId(id), { method: partial ? 'PATCH' : 'PUT', body: film });
}

export function deleteFilm(id) {
  return request(encodeId(id), { method: 'DELETE' });
}
