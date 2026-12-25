import { useLanguage } from '../i18n/LanguageContext';

export function Hero() {
  const { hero } = useLanguage().content;

  return (
    <section id="about" className="section hero" aria-labelledby="about-title">
      <div className="frame section-body">
        <h1 id="about-title" className="hero-name">
          Irsyad Halimi
        </h1>
        <p className="hero-role">{hero.role}</p>

        <p className="hero-summary">{hero.summary}</p>
        <dl className="facts">
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="actions">
          <a className="button button-solid" href="#contact">
            {hero.primaryAction}
          </a>
          <a className="button" href="#projects">
            {hero.secondaryAction}
          </a>
        </div>
      </div>
    </section>
  );
}
