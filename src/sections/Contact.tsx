import { Section } from '../components/Section';
import { CONTACT_LINKS, SOCIAL_LINKS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function Contact() {
  const { navigation } = useLanguage().content;

  return (
    <Section id="contact" title={navigation.contact}>
      <ul className="contacts" data-reveal>
        {CONTACT_LINKS.map((contact) => (
          <li key={contact.id}>
            <a
              href={contact.href}
              target={contact.external ? '_blank' : undefined}
              rel={contact.external ? 'noreferrer' : undefined}
            >
              {contact.label}
            </a>
          </li>
        ))}
      </ul>
      <ul className="socials" data-reveal>
        {SOCIAL_LINKS.map((social) => (
          <li key={social.id}>
            <a className="text-link" href={social.href} target="_blank" rel="noreferrer">
              {social.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
