/** Petite icône de chargement utilisée dans les boutons et les écrans d'attente du module. */
export default function Spinner({ large = false }) {
  return <span className={`fm-spinner${large ? ' fm-spinner--lg' : ''}`} aria-hidden="true" />;
}
