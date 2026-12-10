import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import type { Language, SeoContent } from '../../types/portfolio';

interface PortfolioTemplateProps {
  lang: Language;
  seo: SeoContent;
  topControls: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}

export function PortfolioTemplate({
  lang,
  seo,
  topControls,
  sidebar,
  children,
}: PortfolioTemplateProps) {
  return (
    <div className="relative min-h-screen no-drag select-none transition-colors duration-500">
      <Helmet htmlAttributes={{ lang: lang.toLowerCase() }}>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
      </Helmet>

      {topControls}
      {sidebar}

      <main className="relative pl-8 pr-24 md:pl-24 md:pr-48 max-w-7xl mx-auto pointer-events-none">
        <div className="pointer-events-auto space-y-64">{children}</div>
      </main>
    </div>
  );
}
