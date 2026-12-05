// Flat illustrations. They show while the 3D models load, or when WebGL is not available.

const INK = '#2A1A12';

export function ProductArt({ kind, label }) {
  switch (kind) {
    case 0:
      return (
        <svg viewBox="0 0 200 150" role="img" aria-label={label}>
          <ellipse cx="100" cy="75" rx="82" ry="56" fill="#C2185B" />
          <ellipse cx="100" cy="75" rx="34" ry="20" fill="#FFD9E6" />
          <path d="M26 66 q74 -48 148 0 M20 84 q80 60 160 0" stroke="#FF9EC0" strokeWidth="5" strokeDasharray="3 10" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 200 150" role="img" aria-label={label}>
          <g fill="#FFFFFF" stroke="#2F7D5B" strokeWidth="2">
            <circle cx="100" cy="36" r="28" /><circle cx="142" cy="66" r="28" /><circle cx="126" cy="112" r="28" /><circle cx="74" cy="112" r="28" /><circle cx="58" cy="66" r="28" />
          </g>
          <circle cx="100" cy="76" r="22" fill="#F2B544" />
          <circle cx="100" cy="76" r="9" fill="#C98A1F" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 200 150" role="img" aria-label={label}>
          <path d="M65 52 q0 -38 35 -38 q35 0 35 38" stroke={INK} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M40 52 H160 L172 136 Q100 148 28 136 Z" fill="#2F7D5B" />
          <path d="M46 76 H156 M44 98 H158 M42 120 H160" stroke="#BFE3D0" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 200 150" role="img" aria-label={label}>
          <path d="M100 6 V40" stroke={INK} strokeWidth="5" strokeLinecap="round" />
          <circle cx="100" cy="46" r="8" fill="none" stroke={INK} strokeWidth="4" />
          <circle cx="100" cy="98" r="42" fill="#7C6CF0" />
          <circle cx="100" cy="98" r="22" fill="#B3A8FF" />
          <path d="M66 86 q34 -26 68 0 M62 112 q38 30 76 0" stroke="#E7E0FF" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 200 150" role="img" aria-label={label}>
          <ellipse cx="100" cy="75" rx="82" ry="56" fill="#F28B50" />
          <ellipse cx="100" cy="75" rx="34" ry="20" fill="#FFE1C9" />
          <path d="M26 66 q74 -48 148 0 M20 84 q80 60 160 0" stroke="#FFC9A3" strokeWidth="5" strokeDasharray="3 10" strokeLinecap="round" fill="none" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 150" role="img" aria-label={label}>
          <circle cx="100" cy="30" r="22" fill="none" stroke={INK} strokeWidth="5" />
          <rect x="62" y="56" width="76" height="76" rx="22" fill="#3A9BD1" />
          <rect x="76" y="70" width="48" height="48" rx="14" fill="#8FD0F0" />
          <path d="M70 94 H130" stroke="#D3EEF7" strokeWidth="4" strokeDasharray="3 9" strokeLinecap="round" />
        </svg>
      );
  }
}

// Colourable art for the "Pick your colour" section.
export function ScrunchieArt({ color }) {
  return (
    <svg viewBox="0 0 300 220" role="img" aria-label="Crochet scrunchie illustration">
      <ellipse cx="150" cy="110" rx="125" ry="85" fill={color} />
      <ellipse cx="150" cy="110" rx="52" ry="30" fill="#F3D9C6" />
      <path d="M40 100 q110 -70 220 0" stroke="#FBE3D0" strokeWidth="6" strokeDasharray="3 12" strokeLinecap="round" fill="none" />
      <path d="M30 125 q120 90 240 0" stroke="#FBE3D0" strokeWidth="6" strokeDasharray="3 12" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function ToteArt({ color }) {
  return (
    <svg viewBox="0 0 300 260" role="img" aria-label="Crochet tote illustration">
      <path d="M95 100 q0 -70 55 -70 q55 0 55 70" stroke={INK} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M60 100 H240 L260 230 Q150 250 40 230 Z" fill={color} />
      <path d="M70 130 H235 M66 160 H240 M62 190 H245" stroke="#FBE3D0" strokeWidth="5" strokeDasharray="3 11" strokeLinecap="round" />
    </svg>
  );
}

export function FlowerArt({ color }) {
  return (
    <svg viewBox="0 0 260 260" role="img" aria-label="Crochet flower clip illustration">
      <g fill={color}>
        <circle cx="130" cy="60" r="42" /><circle cx="195" cy="108" r="42" /><circle cx="170" cy="184" r="42" /><circle cx="90" cy="184" r="42" /><circle cx="65" cy="108" r="42" />
      </g>
      <circle cx="130" cy="125" r="34" fill="#FFD966" />
      <circle cx="130" cy="125" r="14" fill={INK} />
    </svg>
  );
}
