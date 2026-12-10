/* Le fichier FilmsContext.jsx permet de centraliser la gestion des films et de 
 les données entre les différents composants de
 l'application grâce à la Context API de React*/
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getFilms } from '../services/filmsApi';

const FilmsContext = createContext(null);

export function FilmsProvider({ children }) {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  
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


export function useFilms() {
  const context = useContext(FilmsContext);
  if (!context) {
    throw new Error('useFilms() doit être utilisé à l’intérieur de <FilmsProvider>.');
  }
  return context;
}
