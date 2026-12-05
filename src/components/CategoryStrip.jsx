import { CATEGORIES } from '../data/content.js';

const ICONS = {
  scrunchie: <><ellipse cx="12" cy="12" rx="9" ry="6" /><ellipse cx="12" cy="12" rx="3.5" ry="2" /></>,
  charm: <><circle cx="12" cy="15" r="6" /><path d="M12 9V5" /><circle cx="12" cy="3.5" r="1.6" /></>,
  flower: <><circle cx="12" cy="12" r="2.4" /><circle cx="12" cy="6" r="3" /><circle cx="18" cy="12" r="3" /><circle cx="12" cy="18" r="3" /><circle cx="6" cy="12" r="3" /></>,
  tote: <><path d="M5 9h14l1 11H4z" /><path d="M9 9a3 3 0 0 1 6 0" /></>,
  keychain: <><circle cx="12" cy="5" r="3" /><rect x="7" y="10" width="10" height="10" rx="3" /></>,
  amigurumi: <><circle cx="12" cy="12" r="9" /><path d="M8 14c1.2 1.6 6.8 1.6 8 0" /><circle cx="9" cy="10" r=".8" /><circle cx="15" cy="10" r=".8" /></>,
  gift: <><rect x="4" y="9" width="16" height="11" rx="1" /><path d="M12 9v11M4 13h16M12 9c-3-5-6-2-4 0M12 9c3-5 6-2 4 0" /></>,
};

export default function CategoryStrip() {
  return (
    <nav className="cats" aria-label="Categories">
      {CATEGORIES.map((c) => (
        <a key={c.id} href={c.href}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS[c.id]}</svg>
          {c.label}
        </a>
      ))}
    </nav>
  );
}
