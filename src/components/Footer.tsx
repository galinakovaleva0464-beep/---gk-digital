import { siteConfig } from '../data/siteConfig';
import { ContactLinks } from './ContactLinks';
import { SiteNav } from './SiteNav';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">{siteConfig.brand}</p>
          <p className="section-lead">{siteConfig.positioning}</p>
        </div>
        <nav aria-label="Навигация в подвале">
          <SiteNav className="nav-list" />
        </nav>
        <div>
          <ContactLinks />
          <p className="copyright">
            <time dateTime={String(year)}>{year}</time>
          </p>
        </div>
      </div>
    </footer>
  );
}
