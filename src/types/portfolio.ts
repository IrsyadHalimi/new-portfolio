export type Language = 'EN' | 'ID';

export type SectionId =
  | 'about'
  | 'experience'
  | 'certification'
  | 'projects'
  | 'skills'
  | 'contact';

export type SkillGroupId = 'languages' | 'database' | 'backend' | 'frontend' | 'ai' | 'tools';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  points: string[];
  logo?: string; // initials are shown when there is no logo file
}

export interface Content {
  meta: { title: string; description: string };
  navigation: Record<SectionId, string>;
  hero: {
    role: string;
    summary: string;
    facts: { label: string; value: string }[];
    primaryAction: string;
    secondaryAction: string;
  };
  skillGroups: Record<SkillGroupId, string>;
  experiences: ExperienceItem[];
  projectSummaries: Partial<Record<number, string>>;
  projectOrigins: Partial<Record<number, string>>;
  ui: {
    repository: string;
    learning: string;
    openGallery: string;
    close: string;
    previous: string;
    next: string;
    switchLanguage: string;
    lightMode: string;
    darkMode: string;
  };
}

export interface CertificationItem {
  id: number;
  title: string;
  instance: string;
  image: string;
  url: string;
}

export interface ProjectItem {
  year: string;
  id: number;
  title: string;
  images: string[];
  url: string;
  description: string;
  tech: string[];
}

export interface SkillItem {
  name: string;
  slug: string;
  learning?: boolean;
}

export interface SkillGroup {
  id: SkillGroupId;
  skills: SkillItem[];
}

export interface ContactLinkItem {
  id: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  slug: string;
  href: string;
}

export interface BrandIconData {
  title: string;
  viewBox?: string; // defaults to 0 0 24 24
  path: string;
}
