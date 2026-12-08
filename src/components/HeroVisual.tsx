export function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <svg className="hero-svg" viewBox="0 0 640 640">
        <defs>
          <radialGradient id="gk-wash" cx="48%" cy="42%" r="58%">
            <stop offset="0%" stopColor="var(--surface)" />
            <stop offset="72%" stopColor="var(--surface)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="gk-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--card)" stopOpacity="0.92" />
            <stop offset="100%" stopColor="var(--surface)" stopOpacity="0.35" />
          </linearGradient>
          <filter id="gk-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="16" stdDeviation="14" floodColor="#51416e" floodOpacity="0.18" />
          </filter>
        </defs>

        <ellipse cx="330" cy="330" rx="250" ry="230" fill="url(#gk-wash)" />

        <g className="orbit-spin">
          <ellipse className="orbit" cx="320" cy="320" rx="228" ry="168" />
          <circle className="satellite" cx="548" cy="320" r="7" />
        </g>
        <g className="orbit-spin orbit-spin-reverse">
          <ellipse className="orbit orbit-fine" cx="320" cy="320" rx="156" ry="214" transform="rotate(18 320 320)" />
          <circle className="satellite satellite-soft" cx="320" cy="106" r="5" />
        </g>
        <ellipse className="orbit orbit-inner" cx="320" cy="320" rx="78" ry="78" />

        <g className="hero-drift" filter="url(#gk-shadow)">
          <ellipse cx="262" cy="356" rx="118" ry="74" className="disc" />
        </g>
        <g className="hero-drift hero-drift-late">
          <ellipse cx="378" cy="268" rx="86" ry="112" fill="url(#gk-glass)" className="glass" />
        </g>
        <circle cx="404" cy="246" r="18" className="core" />

        <path className="arc" d="M150 430 C 230 250, 430 250, 520 390" />
        <path className="tick" d="M118 214 H146 M132 200 V228" />
        <path className="tick" d="M486 452 H514 M500 438 V466" />
      </svg>
    </div>
  );
}
