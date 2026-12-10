import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFilms } from '../../context/FilmsContext';
import {
  EMPTY_FILM_VALUES,
  FILM_FIELDS,
  MAX_NOTE,
  MIN_NOTE,
  MIN_YEAR,
  getCurrentYear,
  hasErrors,
  isValidHttpUrl,
  toFilmPayload,
  validateField,
  validateFilm,
} from './filmValidation';
import { DEFAULT_GENRES, mergeGenres } from './genres';
import { SUCCESS_REDIRECT_DELAY } from './constants';
import Spinner from './Spinner';

/** Ligne de formulaire : label visible, champ, aide et message d'erreur. */
function Field({ name, label, hint, error, required = true, children, className = '' }) {
  const hintId = hint ? `fm-${name}-hint` : undefined;
  const errorId = error ? `fm-${name}-error` : undefined;

  return (
    <div className={`fm-field${error ? ' fm-field--invalid' : ''} ${className}`}>
      <label className="fm-label" htmlFor={`fm-${name}`}>
        {label}
        {required && (
          <span className="fm-required" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children({
        id: `fm-${name}`,
        name,
        'aria-invalid': error ? true : undefined,
        'aria-describedby': [hintId, errorId].filter(Boolean).join(' ') || undefined,
        'aria-required': required || undefined,
      })}
      {hint && !error && (
        <p id={hintId} className="fm-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="fm-error" role="alert">
          <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
            <path fill="currentColor" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1 5v7h2V7h-2Zm0 9v2h2v-2h-2Z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

/** Aperçu de l'affiche à partir de l'URL saisie. */
function PosterPreview({ url, title }) {
  const [failedUrl, setFailedUrl] = useState(null);
  const valid = isValidHttpUrl(url);
  const cleanUrl = valid ? url.trim() : '';
  const failed = valid && failedUrl === cleanUrl;

  return (
    <figure className="fm-preview">
      <div className="fm-preview-frame">
        {valid && !failed ? (
          <img
            key={cleanUrl}
            src={cleanUrl}
            alt={`Aperçu de l’affiche${title ? ` : ${title}` : ''}`}
            referrerPolicy="no-referrer"
            onError={() => setFailedUrl(cleanUrl)}
          />
        ) : (
          <div className="fm-preview-empty">
            <svg viewBox="0 0 24 24" width="38" height="38" aria-hidden="true">
              <path
                fill="currentColor"
                d="M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 2v9.6l3.5-3.5 3 3 4-4L19 14.6V6H5Zm4 1.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Z"
              />
            </svg>
            <span>{failed ? 'Impossible de charger cette image' : 'L’aperçu de l’affiche apparaîtra ici'}</span>
          </div>
        )}
      </div>
      <figcaption>{title?.trim() || 'Titre du film'}</figcaption>
    </figure>
  );
}

/**
 * Formulaire réutilisable d'ajout / de modification d'un film.
 *
 * Props :
 *  - mode          : "add" | "edit"
 *  - initialValues : valeurs de départ (chaînes de caractères)
 *  - onSubmit      : async (payload) => résultat ; payload respecte le format de l'API
 *  - onSuccess     : (résultat) => void, appelé après l'affichage du message de succès
 *  - successMessage: texte affiché après un envoi réussi
 *  - cancelTo      : lien du bouton « Annuler »
 */
export default function FilmForm({
  mode = 'add',
  initialValues = EMPTY_FILM_VALUES,
  onSubmit,
  onSuccess,
  successMessage = 'Film enregistré avec succès.',
  cancelTo = '/films',
}) {
  const { films } = useFilms();
  const formRef = useRef(null);

  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | submitting | success
  const [serverError, setServerError] = useState(null);
  const [result, setResult] = useState(null);

  const isEdit = mode === 'edit';
  const isSubmitting = status === 'submitting';
  const isLocked = status !== 'idle';
  const currentYear = getCurrentYear();

  // Genres : liste de base + genres présents dans l'API + genre actuel du film.
  const genres = useMemo(
    () => mergeGenres(DEFAULT_GENRES, films.map((film) => film.genre), [initialValues.genre]),
    [films, initialValues.genre],
  );

  // Après un succès : on laisse le message visible puis on redirige.
  useEffect(() => {
    if (status !== 'success') return undefined;
    const timer = setTimeout(() => onSuccess?.(result), SUCCESS_REDIRECT_DELAY);
    return () => clearTimeout(timer);
  }, [status, result, onSuccess]);

  const showError = (name) => (touched[name] || submitted ? errors[name] : '');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    // Validation en direct dès que le champ a été visité ou le formulaire soumis.
    if (touched[name] || submitted) {
      setErrors((previous) => ({ ...previous, [name]: validateField(name, value) }));
    }
    if (serverError) setServerError(null);
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((previous) => ({ ...previous, [name]: true }));
    setErrors((previous) => ({ ...previous, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLocked) return;

    setSubmitted(true);
    const validationErrors = validateFilm(values);
    setErrors(validationErrors);

    if (hasErrors(validationErrors)) {
      // Focus sur le premier champ invalide : rien n'est envoyé à l'API.
      const firstInvalid = FILM_FIELDS.find((field) => validationErrors[field]);
      formRef.current?.elements.namedItem(firstInvalid)?.focus();
      return;
    }

    setStatus('submitting');
    setServerError(null);
    try {
      const data = await onSubmit(toFilmPayload(values));
      setResult(data);
      setStatus('success');
    } catch (error) {
      const apiErrors = Array.isArray(error?.details?.errors) ? error.details.errors : [];
      setServerError({
        message:
          error?.message || 'Une erreur est survenue lors de l’enregistrement. Veuillez réessayer.',
        list: apiErrors.length > 1 ? apiErrors : [],
      });
      setStatus('idle');
    }
  };

  const errorCount = submitted ? Object.values(errors).filter(Boolean).length : 0;

  const inputProps = (name) => ({
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    disabled: isLocked,
  });

  return (
    <form ref={formRef} className="fm-form" onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
      {status === 'success' && (
        <div className="fm-alert fm-alert--success" role="status">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path fill="currentColor" d="M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1.2 13.6 6.5-6.5-1.4-1.4-5.1 5.1-2.4-2.4-1.4 1.4 3.8 3.8Z" />
          </svg>
          <div>
            <strong>{successMessage}</strong>
            <span>Redirection en cours…</span>
          </div>
        </div>
      )}

      {serverError && (
        <div className="fm-alert fm-alert--error" role="alert">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path fill="currentColor" d="M12 2 1 21h22L12 2Zm-1 7h2v6h-2V9Zm0 8h2v2h-2v-2Z" />
          </svg>
          <div>
            <strong>L’enregistrement a échoué.</strong>
            {serverError.list.length > 0 ? (
              <ul>
                {serverError.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : (
              <span>{serverError.message}</span>
            )}
          </div>
        </div>
      )}

      {errorCount > 0 && status === 'idle' && (
        <p className="fm-summary" role="alert">
          {errorCount === 1
            ? 'Un champ est à corriger avant l’envoi.'
            : `${errorCount} champs sont à corriger avant l’envoi.`}
        </p>
      )}

      <div className="fm-layout">
        <div className="fm-fields">
          <fieldset className="fm-section" disabled={isLocked}>
            <legend>Informations générales</legend>

            <Field name="titre" label="Titre" error={showError('titre')}>
              {(props) => (
                <input {...props} {...inputProps('titre')} type="text" placeholder="Ex. : Inception" autoComplete="off" />
              )}
            </Field>

            <Field name="realisateur" label="Réalisateur" error={showError('realisateur')}>
              {(props) => (
                <input
                  {...props}
                  {...inputProps('realisateur')}
                  type="text"
                  placeholder="Ex. : Christopher Nolan"
                  autoComplete="off"
                />
              )}
            </Field>

            <Field name="genre" label="Genre" error={showError('genre')}>
              {(props) => (
                <select {...props} {...inputProps('genre')} className="fm-select">
                  <option value="">— Sélectionnez un genre —</option>
                  {genres.map((genre) => (
                    <option key={genre} value={genre}>
                      {genre}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </fieldset>

          <fieldset className="fm-section" disabled={isLocked}>
            <legend>Fiche technique</legend>

            <div className="fm-row">
              <Field name="annee" label="Année" hint={`Entre ${MIN_YEAR} et ${currentYear}`} error={showError('annee')}>
                {(props) => (
                  <input {...props} {...inputProps('annee')} type="text" inputMode="numeric" placeholder="2010" />
                )}
              </Field>

              <Field name="duree" label="Durée (minutes)" hint="Supérieure à 0" error={showError('duree')}>
                {(props) => (
                  <div className="fm-input-addon">
                    <input {...props} {...inputProps('duree')} type="text" inputMode="decimal" placeholder="148" />
                    <span aria-hidden="true">min</span>
                  </div>
                )}
              </Field>

              <Field name="note" label="Note" hint={`De ${MIN_NOTE} à ${MAX_NOTE}`} error={showError('note')}>
                {(props) => (
                  <div className="fm-input-addon">
                    <input {...props} {...inputProps('note')} type="text" inputMode="decimal" placeholder="8.8" />
                    <span aria-hidden="true">/ 10</span>
                  </div>
                )}
              </Field>
            </div>
          </fieldset>

          <fieldset className="fm-section" disabled={isLocked}>
            <legend>Affiche</legend>

            <Field
              name="affiche"
              label="URL de l’affiche"
              hint="Adresse d’une image commençant par http:// ou https://"
              error={showError('affiche')}
            >
              {(props) => (
                <input
                  {...props}
                  {...inputProps('affiche')}
                  type="url"
                  placeholder="https://exemple.com/affiche.jpg"
                  autoComplete="off"
                />
              )}
            </Field>
          </fieldset>
        </div>

        <aside className="fm-aside" aria-label="Aperçu de l’affiche">
          <PosterPreview url={values.affiche} title={values.titre} />
        </aside>
      </div>

      <div className="fm-actions">
        <Link
          to={cancelTo}
          className={`fm-btn fm-btn--ghost${isLocked ? ' is-disabled' : ''}`}
          aria-disabled={isLocked || undefined}
          tabIndex={isLocked ? -1 : undefined}
          onClick={(event) => isLocked && event.preventDefault()}
        >
          Annuler
        </Link>
        <button type="submit" className="fm-btn fm-btn--primary" disabled={isLocked}>
          {isSubmitting && <Spinner />}
          {isSubmitting
            ? 'Enregistrement…'
            : status === 'success'
              ? 'Enregistré'
              : isEdit
                ? 'Enregistrer les modifications'
                : 'Ajouter le film'}
        </button>
      </div>
    </form>
  );
}
