<<<<<<< HEAD
import PlaceholderNotice from '../../components/PlaceholderNotice';

/** Placeholder : le formulaire d'ajout est développé par l'étudiant 2. */
export default function AddFilmPage() {
  return (
    <PlaceholderNotice
      title="Ajouter un film"
      description="Le formulaire d’ajout (avec validation et appel à createFilm) sera fourni par le module « gestion des films » de l’étudiant 2."
    />
=======
import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFilms } from '../../context/FilmsContext';
import { createFilm } from '../../services/filmsApi';
import FilmForm from './FilmForm';
import PageShell from './PageShell';

/** Route /films/ajouter : ajout d'un film via POST. */
export default function AddFilmPage() {
  const navigate = useNavigate();
  const { refreshFilms } = useFilms();

  const handleSubmit = async (film) => {
    const created = await createFilm(film);
    // Le film est créé : un échec du rechargement de la liste ne doit pas annuler le succès.
    await refreshFilms().catch(() => {});
    return created;
  };

  const handleSuccess = useCallback(() => navigate('/films'), [navigate]);

  return (
    <PageShell
      eyebrow="Nouveau film"
      title="Ajouter un film"
      subtitle="Renseignez la fiche du film. Les champs marqués d’un astérisque sont obligatoires."
    >
      <FilmForm
        mode="add"
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
        successMessage="Le film a été ajouté avec succès."
        cancelTo="/films"
      />
    </PageShell>
>>>>>>> master
  );
}
