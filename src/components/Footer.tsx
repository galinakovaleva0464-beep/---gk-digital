import { getPublicContacts, siteConfig } from '../data/siteConfig';
import { SiteNav } from './SiteNav';

export function Footer() {
  const year = new Date().getFullYear();
  const contacts = getPublicContacts();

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
          {contacts.length > 0 ? (
            <ul className="contact-links">
              {contacts.map((contact) => (
                <li key={contact.id}>
                  <a href={contact.href} rel="noopener noreferrer">
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="copyright">
            <time dateTime={String(year)}>{year}</time>
          </p>
        </div>
      </div>
    </footer>
  );
}
