import { useEffect, useState } from 'react';
import { BRAND } from '../data/content.js';

export default function Loader({ pct, hidden }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!hidden) return undefined;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [hidden]);

  if (gone) return null;
  return (
    <div className={`loader${hidden ? ' out' : ''}`} role="status" aria-label="Loading">
      <div className="ld">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="52" r="38" fill="#BF4A0A" />
          <path d="M16 44 q34 -20 68 4 M13 58 q37 -18 74 6 M20 72 q30 -14 60 6 M32 22 q22 30 40 62" stroke="#FBF0E8" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".85" />
          <path d="M62 6 L40 36" stroke="#2A1A12" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="ld-name">{BRAND.name}</div>
        <div className="ld-line"><span style={{ transform: `scaleX(${pct})` }} /></div>
        <div className="ld-count">{Math.round(pct * 100)}% wound</div>
      </div>
    </div>
  );
}
