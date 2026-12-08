import { siteConfig } from '../data/siteConfig';

export function Stats() {
  return (
    <section className="stats-section" aria-label="Показатели портфолио">
      <div className="container">
        <ul className="stats">
          {siteConfig.stats.map((item) => (
            <li key={item.label}>
              <p className="stats-value">{item.value}</p>
              <p className="stats-label">{item.label}</p>
            </li>
          ))}
        </ul>
        <p className="stats-note">{siteConfig.statsNote}</p>
      </div>
    </section>
  );
}
