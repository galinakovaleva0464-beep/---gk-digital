import { siteConfig } from '../data/siteConfig';

export function Process() {
  return (
    <section className="section section-route" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Процесс</p>
          <h2 id="process-title">{siteConfig.processTitle}</h2>
        </div>
        <ol className="process-list">
          {siteConfig.process.map((step, index) => (
            <li key={step} className="process-item">
              <span className="process-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
