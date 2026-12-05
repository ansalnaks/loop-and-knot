import { BRAND, NAV_LINKS } from '../data/content.js';
import useActiveSection from '../hooks/useActiveSection.js';

const IDS = NAV_LINKS.map((l) => l.id);

export default function Nav() {
  const active = useActiveSection(IDS);
  return (
    <header className="nav">
      <div className="nav-in">
        <a className="brand" href="#top" aria-label={`${BRAND.name} home`}>
          <svg viewBox="0 0 40 40" aria-hidden="true">
            <circle cx="19" cy="21" r="14" fill="#E8893F" />
            <path d="M7 17 q12 -8 24 2 M6 24 q13 -6 26 3 M12 11 q8 10 14 22" stroke="#FEF8F3" strokeWidth="1.6" fill="none" strokeLinecap="round" />
            <path d="M28 6 L16 18" stroke="#2A1A12" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          <span>
            <b>{BRAND.name}</b>
            <small>{BRAND.tagline}</small>
          </span>
        </a>
        <nav className="links" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={`#${l.id}`} className={active === l.id ? 'on' : ''}>{l.label}</a>
          ))}
        </nav>
        <a className="cta" href="#shop">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>
          Shop Now
        </a>
      </div>
    </header>
  );
}
