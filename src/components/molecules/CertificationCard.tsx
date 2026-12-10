import { memo } from 'react';
import { motion } from 'motion/react';
import type { CertificationItem } from '../../types/portfolio';
import { ThemeDivider } from '../atoms';

interface CertificationCardProps {
  certification: CertificationItem;
  footerLabel: string;
}

export const CertificationCard = memo(function CertificationCard({
  certification,
  footerLabel,
}: CertificationCardProps) {
  return (
    <a
      href={certification.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block no-underline text-current shrink-0 w-[85%] sm:w-[45%] md:w-[30%] lg:w-[23%] snap-start"
    >
      <motion.article
        whileHover={{ y: -5 }}
        className="min-h-[18rem] h-full bg-gray-50 border-2 p-5 md:p-8 flex flex-col justify-between gap-4 transition-shadow hover:shadow-lg"
        style={{ borderColor: 'var(--theme-color)' }}
      >
        <div>
          <ThemeDivider />
          <div className="w-full flex items-center justify-start bg-gray-100/50 rounded overflow-hidden">
            <img
              src={certification.image}
              alt={`${certification.title} - ${certification.instance}`}
              loading="lazy"
              decoding="async"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>

        <div>
          <div className="text-xs font-bold opacity-40 mb-1">
            {certification.instance}
          </div>
          <h3 className="text-xs font-extrabold leading-snug">
            {certification.title}
          </h3>
        </div>

        <div className="pt-2 border-t border-gray-200 flex justify-between items-center text-xs opacity-50 font-medium">
          <span>{footerLabel}</span>
          <span className="text-sm" aria-hidden="true">
            →
          </span>
        </div>
      </motion.article>
    </a>
  );
});
