import { useParams } from 'react-router-dom';
import PlaceholderNotice from '../../components/PlaceholderNotice';

/** Placeholder : le formulaire de modification est développé par l'étudiant 2. */
export default function EditFilmPage() {
  const { id } = useParams();
  return (
    <PlaceholderNotice
      title={`Modifier le film n° ${id}`}
      description="Le formulaire de modification (pré-rempli, avec validation et appel à updateFilm) sera fourni par le module « gestion des films » de l’étudiant 2."
      backTo={`/films/${id}`}
      backLabel="Retour aux détails"
    />
  );
}
