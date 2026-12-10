import { memo } from 'react';
import type { ExperienceItem } from '../../types/portfolio';
import { SectionHeading } from '../atoms';
import { ExperienceCard } from '../molecules';

interface ExperienceSectionProps {
  title: string;
  experiences: readonly ExperienceItem[];
  readMoreLabel: string;
  showLessLabel: string;
}

export const ExperienceSection = memo(function ExperienceSection({
  title,
  experiences,
  readMoreLabel,
  showLessLabel,
}: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="min-h-screen flex flex-col justify-center py-20"
    >
      <div className="max-w-4xl relative overflow-hidden">
        <SectionHeading title={title} />
      </div>

      {experiences.map((exp) => (
        <ExperienceCard
          key={exp.id}
          experience={exp}
          readMoreLabel={readMoreLabel}
          showLessLabel={showLessLabel}
        />
      ))}
    </section>
  );
});
