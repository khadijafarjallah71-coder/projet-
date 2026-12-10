import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo size={24} />
        <p>Mini-projet React.js — Application web de gestion des films · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
