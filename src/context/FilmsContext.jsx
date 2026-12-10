/**
 * ⚠️ IMPLÉMENTATION LOCALE DE DÉMONSTRATION — NE PAS COPIER dans le projet principal.
 * Le projet de l'étudiant 1 possède son propre FilmsContext.jsx, qui respecte le même contrat :
 *   FilmsProvider, useFilms() → { films, loading, error, refreshFilms }
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getFilms } from '../services/filmsApi';

const FilmsContext = createContext(null);

export function FilmsProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /** Recharge la liste depuis l'API. Retourne une Promise résolue avec les films. */
  const refreshFilms = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getFilms();
      setFilms(data);
      return data;
    } catch (err) {
      setError(err.message || 'Une erreur inattendue est survenue.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Chargement initial (l'état n'est modifié que dans les callbacks de la Promise).
  useEffect(() => {
    let active = true;
    getFilms()
      .then((data) => {
        if (active) setFilms(data);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Une erreur inattendue est survenue.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo(
    () => ({ films, loading, error, refreshFilms }),
    [films, loading, error, refreshFilms],
  );

  return <FilmsContext.Provider value={value}>{children}</FilmsContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFilms() {
  const context = useContext(FilmsContext);
  if (!context) {
    throw new Error('useFilms() doit être utilisé à l’intérieur de <FilmsProvider>.');
  }
  return context;
}
