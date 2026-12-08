import { ContactForm } from '../components/ContactForm';
import { getPublicContacts, siteConfig } from '../data/siteConfig';

export function Contacts() {
  const contacts = getPublicContacts();

  return (
    <section className="section" id="contacts" aria-labelledby="contacts-title">
      <div className="container contacts-grid">
        <div>
          <p className="eyebrow">Контакты</p>
          <h2 id="contacts-title">{siteConfig.contactsTitle}</h2>
          <p className="section-lead">{siteConfig.contactsLead}</p>
          {contacts.length > 0 ? (
            <ul className="contact-links">
              {contacts.map((contact) => (
                <li key={contact.id}>
                  <a href={contact.href}>{contact.label}</a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
