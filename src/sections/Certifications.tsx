import { memo } from 'react';
import { Section } from '../components/Section';
import { CERTIFICATIONS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

// Titles are not translated, so the list never needs to re-render.
const CertificationList = memo(function CertificationList() {
  return (
    <ul className="certificates">
      {CERTIFICATIONS.map((item) => (
        <li key={item.id} data-reveal>
          <a href={item.url} target="_blank" rel="noreferrer">
            <img src={item.image} alt="" loading="lazy" />
            <span className="certificate-title">{item.title}</span>
            <span className="certificate-issuer">{item.instance}</span>
          </a>
        </li>
      ))}
    </ul>
  );
});

export function Certifications() {
  const { navigation } = useLanguage().content;

  return (
    <Section id="certification" title={navigation.certification}>
      <CertificationList />
    </Section>
  );
}
