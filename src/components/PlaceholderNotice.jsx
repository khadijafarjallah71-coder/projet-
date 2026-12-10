import { Link } from 'react-router-dom';
import StatusMessage from './StatusMessage';

/** Écran provisoire utilisé par les placeholders du module de l'étudiant 2. */
export default function PlaceholderNotice({ title, description, backTo = '/films', backLabel = 'Retour à la liste' }) {
  return (
    <section className="container page-section">
      <StatusMessage
        variant="info"
        title={title}
        actions={
          <Link to={backTo} className="btn btn-primary">
            {backLabel}
          </Link>
        }
      >
        <p>{description}</p>
        <p className="muted">Module provisoire — en attente d’intégration.</p>
      </StatusMessage>
    </section>
  );
}
