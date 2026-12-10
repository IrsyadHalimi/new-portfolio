import { memo, useState } from 'react';
import { motion } from 'motion/react';
import type { ExperienceItem } from '../../types/portfolio';
import {
  REVEAL_TRANSITION,
  ROTATE_REVEAL_VARIANTS,
  VIEWPORT_DEFAULT,
} from '../../utils/motion';

const CHARACTER_LIMIT = 150;

interface ExperienceCardProps {
  experience: ExperienceItem;
  readMoreLabel: string;
  showLessLabel: string;
}

export const ExperienceCard = memo(function ExperienceCard({
  experience,
  readMoreLabel,
  showLessLabel,
}: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const isLongText = experience.description.length > CHARACTER_LIMIT;
  const displayedDescription =
    isExpanded || !isLongText
      ? experience.description
      : `${experience.description.substring(0, CHARACTER_LIMIT)}...`;

  return (
    <motion.article
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_DEFAULT}
      variants={ROTATE_REVEAL_VARIANTS}
      transition={REVEAL_TRANSITION}
      className="p-6 md:p-10 text-white max-w-4xl relative overflow-hidden group mb-6"
      style={{ backgroundColor: 'var(--theme-color)' }}
    >
      <div className="md:absolute top-0 right-0 mb-3 md:mb-0 md:p-8 text-xs md:text-base font-black pointer-events-none">
        {experience.period}
      </div>

      <div className="inline-flex items-center justify-center bg-white px-2.5 py-1.5 mb-3 md:mb-6 shadow-xs">
        <img
          className="h-8 md:h-10 w-auto max-w-[140px] md:max-w-[160px] object-contain"
          src={experience.logo}
          alt={`${experience.company} Logo`}
          loading="lazy"
          decoding="async"
        />
      </div>

      <h3 className="text-base md:text-2xl font-bold mb-3 md:mb-4 tracking-tight">
        {experience.company}
      </h3>

      <h4 className="text-base md:text-2xl font-medium mb-3 md:mb-6 block">
        {experience.role}
      </h4>

      <div className="border-l-4 border-white/20 pl-3 md:pl-8">
        <p className="text-xs md:text-base leading-relaxed opacity-90 transition-all duration-300">
          {displayedDescription}
        </p>

        {isLongText && (
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            className="mt-3 text-xs font-bold uppercase tracking-wider bg-white/10 hover:bg-white/20 active:scale-95 px-3 py-1 rounded transition-all cursor-pointer inline-block"
          >
            {isExpanded ? showLessLabel : readMoreLabel}
          </button>
        )}
      </div>
    </motion.article>
  );
});
