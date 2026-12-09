import { ContactForm } from '../components/ContactForm';
import { ContactLinks } from '../components/ContactLinks';
import { siteConfig } from '../data/siteConfig';
import { useReveal } from '../hooks/useReveal';

export function Contacts() {
  const reveal = useReveal<HTMLElement>();

  return (
    <section className={`section ${reveal.className}`} id="contacts" aria-labelledby="contacts-title" ref={reveal.ref}>
      <div className="container contacts-grid">
        <div>
          <p className="eyebrow">Контакты</p>
          <h2 id="contacts-title">{siteConfig.contactsTitle}</h2>
          <p className="section-lead">{siteConfig.contactsLead}</p>
          <ContactLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
