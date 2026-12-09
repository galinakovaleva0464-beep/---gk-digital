import { getPublicContacts } from '../data/siteConfig';
import { MessengerIcon } from './MessengerIcon';

export function ContactLinks() {
  const contacts = getPublicContacts();
  if (contacts.length === 0) return null;

  return (
    <ul className="contact-links">
      {contacts.map((contact) => (
        <li key={contact.id}>
          <a className="messenger-btn" href={contact.href} target="_blank" rel="noopener noreferrer">
            <MessengerIcon name={contact.id} />
            {contact.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
