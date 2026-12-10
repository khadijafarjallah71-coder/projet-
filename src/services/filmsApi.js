/**
<<<<<<< HEAD
 * Couche d'accès à l'API REST des films (Fetch API uniquement).
 *
 * L'URL est configurable via la variable d'environnement VITE_API_URL.
 * Les noms de champs envoyés/reçus restent ceux de l'API :
 * id, titre, realisateur, genre, annee, duree, note, affiche.
=======
 * ⚠️ IMPLÉMENTATION LOCALE DE DÉMONSTRATION — NE PAS COPIER dans le projet principal.
 * Le projet de l'étudiant 1 possède son propre filmsApi.js qui exporte les mêmes fonctions :
 *   getFilms(), getFilmById(id), createFilm(film), updateFilm(id, film), deleteFilm(id)
 *
 * Fetch API uniquement. URL configurable via VITE_API_URL.
 * L'API fournie (json-server) expose les films sur /movies.
>>>>>>> master
 */
const DEFAULT_API_URL = 'http://localhost:3000/movies';

const API_URL = (import.meta.env.VITE_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

const JSON_HEADERS = { 'Content-Type': 'application/json', Accept: 'application/json' };

<<<<<<< HEAD
/** Crée une erreur enrichie (status HTTP + détails renvoyés par l'API). */
=======
/** Erreur enrichie : message lisible, status HTTP (0 = API injoignable), details (corps de la réponse). */
>>>>>>> master
function createApiError(message, status = 0, details = null) {
  const error = new Error(message);
  error.name = 'ApiError';
  error.status = status;
  error.details = details;
  return error;
}

<<<<<<< HEAD
/** Lit le corps d'une réponse en JSON s'il existe (204 / corps vide → null). */
=======
>>>>>>> master
async function readJson(response) {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

<<<<<<< HEAD
/**
 * Requête générique : gère les erreurs réseau, les codes HTTP non 2xx
 * et le parsing JSON. Retourne directement les données.
 */
=======
>>>>>>> master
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
<<<<<<< HEAD
    // Une annulation volontaire (AbortController) est propagée telle quelle.
=======
>>>>>>> master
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

<<<<<<< HEAD
/** GET /films — liste de tous les films. */
=======
>>>>>>> master
export function getFilms(options) {
  return request('', options).then((data) => (Array.isArray(data) ? data : []));
}

<<<<<<< HEAD
/** GET /films/:id — un film par son identifiant. */
=======
>>>>>>> master
export function getFilmById(id, options) {
  return request(encodeId(id), options);
}

<<<<<<< HEAD
/** POST /films — ajoute un film (l'id est généré par l'API). */
=======
>>>>>>> master
export function createFilm(film) {
  return request('', { method: 'POST', body: film });
}

<<<<<<< HEAD
/**
 * Modifie un film.
 * Par défaut PUT (remplacement complet). Passer { partial: true } pour un PATCH
 * (mise à jour partielle des seuls champs fournis).
 */
=======
>>>>>>> master
export function updateFilm(id, film, { partial = false } = {}) {
  return request(encodeId(id), { method: partial ? 'PATCH' : 'PUT', body: film });
}

<<<<<<< HEAD
/** DELETE /films/:id — supprime un film. */
=======
>>>>>>> master
export function deleteFilm(id) {
  return request(encodeId(id), { method: 'DELETE' });
}
