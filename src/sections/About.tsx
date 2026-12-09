import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';
import { asset } from '../utils/asset';

export function About() {
  const photo = siteConfig.about.photo.trim();
  const reveal = useReveal<HTMLElement>();

  return (
    <section className={`section ${reveal.className}`} id="about" aria-labelledby="about-title" ref={reveal.ref}>
      <div className="container about-grid">
        <div className="about-copy">
          <p className="eyebrow">Обо мне</p>
          <h2 id="about-title">{siteConfig.name}</h2>
          {siteConfig.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="lead">
              {paragraph}
            </p>
          ))}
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
