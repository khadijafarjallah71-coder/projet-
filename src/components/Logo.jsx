/** Identité visuelle : bobine de film stylisée + nom de l'application. */
export default function Logo({ size = 36, withText = true }) {
  return (
    <span className="logo">
      <svg className="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f6d27a" />
            <stop offset="1" stopColor="#c98f22" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="28" fill="none" stroke="url(#logo-gold)" strokeWidth="4" />
        <circle cx="32" cy="32" r="5" fill="url(#logo-gold)" />
        <g fill="url(#logo-gold)">
          <circle cx="32" cy="16" r="7" />
          <circle cx="32" cy="48" r="7" />
          <circle cx="16" cy="32" r="7" />
          <circle cx="48" cy="32" r="7" />
        </g>
      </svg>
      {withText && (
        <span className="logo-text">
          Ciné<span>Thèque</span>
        </span>
      )}
    </span>
  );
}
