/** Mise en page commune aux pages d'ajout et de modification. */
export default function PageShell({ eyebrow, title, subtitle, children }) {
  return (
    <section className="fm-page">
      <header className="fm-page-header">
        {eyebrow && <p className="fm-eyebrow">{eyebrow}</p>}
        <h1 className="fm-page-title">{title}</h1>
        {subtitle && <p className="fm-page-subtitle">{subtitle}</p>}
      </header>
      {children}
    </section>
  );
}
