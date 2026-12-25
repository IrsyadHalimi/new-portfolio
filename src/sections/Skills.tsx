import { BrandIcon } from '../components/BrandIcon';
import { Section } from '../components/Section';
import { SKILL_GROUPS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';

export function Skills() {
  const { navigation, skillGroups, ui } = useLanguage().content;

  return (
    <Section id="skills" title={navigation.skills}>
      <ul className="skill-groups">
        {SKILL_GROUPS.map((group) => (
          <li key={group.id} className="skill-group" data-reveal>
            <h3>{skillGroups[group.id]}</h3>
            <ul className="skills">
              {group.skills.map((skill) => (
                <li key={skill.slug}>
                  <BrandIcon slug={skill.slug} />
                  <span>{skill.name}</span>
                  {skill.learning && <span className="skill-badge">{ui.learning}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
