import { useCallback, useState } from 'react';
import {
  CertificationSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  Sidebar,
  SkillsSection,
  TopControls,
} from '../components/organisms';
import { PortfolioTemplate } from '../components/templates';
import {
  CERTIFICATIONS,
  CONTACT_LINKS,
  CONTENTS,
  PROJECTS,
  SECTION_IDS,
  SKILLS,
  SOCIAL_LINKS,
  THEME_COLORS,
} from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { useThemeColor } from '../hooks/useThemeColor';
import type { Language } from '../types/portfolio';

export function PortfolioPage() {
  const [lang, setLang] = useState<Language>('EN');
  const [showLabels, setShowLabels] = useState(false);

  const { themeColor, setThemeColor } = useThemeColor();
  const activeSection = useActiveSection(SECTION_IDS);

  const content = CONTENTS[lang];

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'EN' ? 'ID' : 'EN'));
  }, []);

  const handleToggleLabels = useCallback(() => {
    setShowLabels((prev) => !prev);
  }, []);

  return (
    <PortfolioTemplate
      lang={lang}
      seo={content.seo}
      topControls={
        <TopControls
          colors={THEME_COLORS}
          activeColor={themeColor}
          lang={lang}
          switchLanguageLabel={content.ui.switchLanguage}
          onSelectColor={setThemeColor}
          onToggleLang={handleToggleLang}
        />
      }
      sidebar={
        <Sidebar
          activeSection={activeSection}
          showLabels={showLabels}
          navigation={content.navigation}
          toggleLabel={content.ui.toggleNavLabels}
          onToggleLabels={handleToggleLabels}
        />
      }
    >
      <HeroSection lang={lang} hero={content.hero} />

      <ExperienceSection
        title={content.navigation.experience}
        experiences={content.experiences}
        readMoreLabel={content.ui.readMore}
        showLessLabel={content.ui.showLess}
      />

      <CertificationSection
        title={content.navigation.certification}
        certifications={CERTIFICATIONS}
        footerLabel={content.ui.certificateFooter}
      />

      <ProjectsSection
        title={content.navigation.projects}
        projects={PROJECTS}
        labels={content.ui}
      />

      <SkillsSection title={content.navigation.skills} skills={SKILLS} />

      <ContactSection
        title={content.navigation.contact}
        contacts={CONTACT_LINKS}
        socials={SOCIAL_LINKS}
      />
    </PortfolioTemplate>
  );
}
