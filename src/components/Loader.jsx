/** Indicateur de chargement (bobine qui tourne). */
export default function Loader({ label = 'Chargement…' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-reel" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
