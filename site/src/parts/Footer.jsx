import { ABOUT, NAME, REPOSITORY } from '../project.js';
import { LINKS } from './links.js';
import { Logo } from './Logo.jsx';

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="logo" href="/"><Logo />{NAME}</a>
        <p>{ABOUT}</p>
        <p>Made by <a href="https://ryancuff.com">Ryan</a></p>
      </div>
      <nav aria-label="Pages">
        <ul>{LINKS.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}<li><a href="/pricing">Pro</a></li><li><a href={REPOSITORY}>GitHub</a></li></ul>
      </nav>
    </footer>
  );
}
