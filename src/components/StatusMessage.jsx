/**
 * Message d'état générique (erreur, liste vide, film introuvable…).
 * variant : "error" | "empty" | "info"
 */
const ICONS = {
  error: 'M12 2 1 21h22L12 2Zm0 6 .01 0L13 15h-2l1-7Zm-1 9h2v2h-2v-2Z',
  empty: 'M10.5 3a7.5 7.5 0 0 1 5.96 12.06l4.24 4.24-1.4 1.4-4.24-4.24A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z',
  info: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1 8v7h2v-7h-2Zm0-3v2h2V7h-2Z',
};

export default function StatusMessage({ variant = 'info', title, children, actions }) {
  return (
    <div className={`status status--${variant}`} role={variant === 'error' ? 'alert' : 'status'}>
      <span className="status-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path fill="currentColor" d={ICONS[variant] || ICONS.info} />
        </svg>
      </span>
      <h2 className="status-title">{title}</h2>
      {children && <div className="status-text">{children}</div>}
      {actions && <div className="status-actions">{actions}</div>}
    </div>
  );
}
