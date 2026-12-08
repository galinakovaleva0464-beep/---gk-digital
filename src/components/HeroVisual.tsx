export function HeroVisual() {
  const dots = [
    [92, 150],
    [118, 150],
    [144, 150],
    [92, 176],
    [118, 176],
    [144, 176],
  ];

  return (
    <div className="hero-visual" aria-hidden="true">
      <svg className="hero-svg" viewBox="0 0 560 560">
        <rect className="hv-surface" x="36" y="42" width="488" height="470" rx="52" />
        <circle className="hv-ring" cx="372" cy="214" r="118" />
        <g className="hv-float">
          <circle className="hv-fill" cx="200" cy="320" r="74" />
        </g>
        <rect className="hv-card" x="248" y="108" width="196" height="126" rx="28" transform="rotate(8 346 171)" />
        <path className="hv-path" d="M108 430 C 190 360, 300 470, 452 392" />
        <circle className="hv-fill" cx="452" cy="392" r="8" />
        <circle className="hv-ring" cx="108" cy="430" r="7" />
        {dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="hv-dot" cx={cx} cy={cy} r="4" />
        ))}
      </svg>
    </div>
  );
}
