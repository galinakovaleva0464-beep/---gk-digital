import { Link } from 'react-router-dom';
import { HeroVisual } from '../components/HeroVisual';
import { siteConfig } from '../data/siteConfig';
import { useGoToSection } from '../hooks/useGoToSection';

export function Hero() {
  const goToSection = useGoToSection();
  const lead = siteConfig.hero.titleLead;
  const comma = lead.indexOf(',');
  const lineOne = comma >= 0 ? lead.slice(0, comma + 1) : lead;
  const lineTwo = comma >= 0 ? lead.slice(comma + 1).trim() : '';

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{siteConfig.hero.eyebrow}</p>
          <h1 id="hero-title">
            <span className="h1-line">{lineOne}</span>
            {lineTwo ? <span className="h1-line">{lineTwo}</span> : null}
            <span className="h1-line h1-accent">{siteConfig.hero.titleAccent}</span>
          </h1>
          <p className="lead">{siteConfig.hero.description}</p>
          <div className="button-row">
            <Link className="btn btn-primary" to="/projects">
              {siteConfig.hero.primaryCta}
            </Link>
            <button className="btn btn-secondary" type="button" onClick={() => goToSection('contacts')}>
              {siteConfig.hero.secondaryCta}
            </button>
          </div>
        </div>
        <HeroVisual />
      </div>
    </section>
  );
}
