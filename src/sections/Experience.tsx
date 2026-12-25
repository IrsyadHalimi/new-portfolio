import { Section } from '../components/Section';
import { useLanguage } from '../i18n/LanguageContext';

// "PT Sumber Mitra Jaya" -> "SMJ"
const initials = (company: string) =>
  company
    .replace(/^PT\s+/, '')
    .split(' ')
    .map((word) => word[0])
    .join('')
    .slice(0, 3);

export function Experience() {
  const { navigation, experiences } = useLanguage().content;

  return (
    <Section id="experience" title={navigation.experience}>
      <ol className="experience-grid">
        {experiences.map((item) => (
          <li key={item.id} className="experience" data-reveal>
            {item.logo ? (
              <img className="experience-logo" src={item.logo} alt="" loading="lazy" />
            ) : (
              <span className="experience-logo experience-initials" aria-hidden="true">
                {initials(item.company)}
              </span>
            )}
            <h3>{item.company}</h3>
            <p className="experience-role">{item.role}</p>
            <p className="experience-period">{item.period}</p>
            <ul className="experience-points">
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
