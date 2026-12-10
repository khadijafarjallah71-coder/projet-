import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="container page-section not-found">
      <p className="not-found-code" aria-hidden="true">
        4<span>0</span>4
      </p>
      <h1 className="page-title">Page introuvable</h1>
      <p className="page-subtitle">
        Cette scène a été coupée au montage : la page que vous cherchez n’existe pas ou a été déplacée.
      </p>
      <Link to="/" className="btn btn-primary btn-lg">
        Revenir à l’accueil
      </Link>
    </section>
  );
}
