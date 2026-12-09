import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { useCountUp } from '../hooks/useCountUp';

function StatFigure({ value, active }: { value: string; active: boolean }) {
  const target = Number.parseInt(value, 10);
  const shown = useCountUp(Number.isFinite(target) ? target : 0, active);
  return <>{Number.isFinite(target) ? shown : value}</>;
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 48) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setActive(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="stats-section" aria-label="Показатели портфолио" ref={ref}>
      <div className="container">
        <ul className="stats">
          {siteConfig.stats.map((item) => (
            <li key={item.label}>
              <p className="stats-value" aria-hidden="true">
                <StatFigure value={item.value} active={active} />
              </p>
              <p className="stats-label" aria-hidden="true">
                {item.label}
              </p>
              <span className="visually-hidden">
                {item.value} {item.label}
              </span>
            </li>
          ))}
        </ul>
        <p className="stats-note">{siteConfig.statsNote}</p>
      </div>
    </section>
  );
}
