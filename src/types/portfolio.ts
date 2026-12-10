export type Language = 'EN' | 'ID';

export type SectionId =
  | 'about'
  | 'experience'
  | 'certification'
  | 'projects'
  | 'skills'
  | 'contact';

export interface HeroContent {
  greeting: string;
  role: string;
  description: string;
}

export type NavigationLabels = Record<SectionId, string>;

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  logo: string;
}

export interface UILabels {
  readMore: string;
  showLess: string;
  certificateFooter: string;
  viewDetails: string;
  projectDetails: string;
  techStack: string;
  repository: string;
  closeModal: string;
  toggleNavLabels: string;
  previousImage: string;
  nextImage: string;
  switchLanguage: string;
}

export interface SeoContent {
  title: string;
  description: string;
}

export interface PortfolioContent {
  seo: SeoContent;
  hero: HeroContent;
  navigation: NavigationLabels;
  experiences: ExperienceItem[];
  ui: UILabels;
}

export interface ThemeColor {
  id: string;
  value: string;
  label: string;
}

export interface CertificationItem {
  id: number;
  title: string;
  instance: string;
  image: string;
  url: string;
}

export interface ProjectItem {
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
  path: string;
}
