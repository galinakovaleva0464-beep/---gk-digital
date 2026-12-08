import { siteConfig } from '../data/siteConfig';
import { asset } from '../utils/asset';

export function About() {
  const photo = siteConfig.about.photo.trim();

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">Обо мне</p>
          <h2 id="about-title">{siteConfig.name}</h2>
          <p className="lead">{siteConfig.about.text}</p>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-back" aria-hidden="true" />
          <figure className="portrait">
            {photo ? (
              <img src={asset(photo)} alt={siteConfig.about.photoAlt} width={680} height={850} loading="lazy" decoding="async" />
            ) : (
              <span className="portrait-mark" aria-hidden="true">
                Г
              </span>
            )}
            {!photo ? <figcaption className="visually-hidden">{siteConfig.about.photoAlt}</figcaption> : null}
          </figure>
        </div>
      </div>
    </section>
  );
}
