/**
 * Validation réutilisable du formulaire de film.
 *
 * Règles :
 *  - titre, realisateur : obligatoires (pas seulement des espaces)
 *  - genre              : sélection obligatoire
 *  - annee              : nombre entier entre 1888 et l'année actuelle
 *  - duree              : nombre strictement positif
 *  - note               : nombre compris entre 0 et 10
 *  - affiche            : URL valide en http:// ou https://
 *
 * Les noms de champs sont ceux de l'API (en français).
 */

export const MIN_YEAR = 1888;
export const MIN_NOTE = 0;
export const MAX_NOTE = 10;

/** Ordre des champs : sert aussi à placer le focus sur la première erreur. */
export const FILM_FIELDS = ['titre', 'realisateur', 'genre', 'annee', 'duree', 'note', 'affiche'];

/** Valeurs initiales d'un formulaire vide (mode ajout). */
export const EMPTY_FILM_VALUES = {
  titre: '',
  realisateur: '',
  genre: '',
  annee: '',
  duree: '',
  note: '',
  affiche: '',
};

export function getCurrentYear() {
  return new Date().getFullYear();
}

/** Convertit une saisie en nombre ("8,8" est accepté). Retourne NaN si invalide. */
export function parseNumber(value) {
  if (typeof value === 'number') return value;
  const text = String(value ?? '').trim().replace(',', '.');
  if (text === '' || !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(text)) return NaN;
  return Number(text);
}

/** Vrai si la valeur est une URL absolue en http ou https. */
export function isValidHttpUrl(value) {
  const text = String(value ?? '').trim();
  if (!text) return false;
  try {
    const url = new URL(text);
    return (url.protocol === 'http:' || url.protocol === 'https:') && Boolean(url.hostname);
  } catch {
    return false;
  }
}

const isBlank = (value) => String(value ?? '').trim() === '';

/** Valide un seul champ. Retourne le message d'erreur ou '' si le champ est valide. */
export function validateField(name, value) {
  switch (name) {
    case 'titre':
      return isBlank(value) ? 'Le titre est obligatoire.' : '';

    case 'realisateur':
      return isBlank(value) ? 'Le réalisateur est obligatoire.' : '';

    case 'genre':
      return isBlank(value) ? 'Veuillez sélectionner un genre.' : '';

    case 'annee': {
      if (isBlank(value)) return 'L’année est obligatoire.';
      const year = parseNumber(value);
      const currentYear = getCurrentYear();
      if (Number.isNaN(year)) return 'L’année doit être un nombre.';
      if (!Number.isInteger(year)) return 'L’année doit être un nombre entier.';
      if (year < MIN_YEAR || year > currentYear) {
        return `L’année doit être comprise entre ${MIN_YEAR} et ${currentYear}.`;
      }
      return '';
    }

    case 'duree': {
      if (isBlank(value)) return 'La durée est obligatoire.';
      const duration = parseNumber(value);
      if (Number.isNaN(duration)) return 'La durée doit être un nombre.';
      if (duration <= 0) return 'La durée doit être strictement supérieure à 0.';
      return '';
    }

    case 'note': {
      if (isBlank(value)) return 'La note est obligatoire.';
      const note = parseNumber(value);
      if (Number.isNaN(note)) return 'La note doit être un nombre.';
      if (note < MIN_NOTE || note > MAX_NOTE) {
        return `La note doit être comprise entre ${MIN_NOTE} et ${MAX_NOTE}.`;
      }
      return '';
    }

    case 'affiche':
      if (isBlank(value)) return 'L’URL de l’affiche est obligatoire.';
      return isValidHttpUrl(value)
        ? ''
        : 'Saisissez une URL d’image valide commençant par http:// ou https://.';

    default:
      return '';
  }
}

/**
 * Valide tout le formulaire.
 * @returns {Object} un objet { champ: message } ne contenant que les champs en erreur.
 */
export function validateFilm(values) {
  const errors = {};
  for (const field of FILM_FIELDS) {
    const message = validateField(field, values[field]);
    if (message) errors[field] = message;
  }
  return errors;
}

export const hasErrors = (errors) => Object.keys(errors).length > 0;

/**
 * Prépare les données pour l'API : textes nettoyés, annee/duree/note en nombres.
 * À n'appeler qu'après une validation réussie.
 */
export function toFilmPayload(values) {
  return {
    titre: values.titre.trim(),
    realisateur: values.realisateur.trim(),
    genre: values.genre.trim(),
    annee: parseNumber(values.annee),
    duree: parseNumber(values.duree),
    note: parseNumber(values.note),
    affiche: values.affiche.trim(),
  };
}

/** Transforme un film de l'API en valeurs de formulaire (toutes en texte). */
export function filmToFormValues(film) {
  return FILM_FIELDS.reduce((values, field) => {
    values[field] = film?.[field] === undefined || film?.[field] === null ? '' : String(film[field]);
    return values;
  }, {});
}
