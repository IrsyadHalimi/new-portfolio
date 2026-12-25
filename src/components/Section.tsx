import type { ReactNode } from 'react';
import type { SectionId } from '../types/portfolio';

interface SectionProps {
  id: SectionId;
  title: string;
  children: ReactNode;
}

export function Section({ id, title, children }: SectionProps) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="frame section-body">
        <h2 id={`${id}-title`} className="section-title" data-reveal>
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
