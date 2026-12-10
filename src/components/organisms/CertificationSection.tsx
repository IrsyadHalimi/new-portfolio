import { memo } from 'react';
import { motion } from 'motion/react';
import type { CertificationItem } from '../../types/portfolio';
import {
  REVEAL_TRANSITION,
  ROTATE_REVEAL_VARIANTS,
  VIEWPORT_SUBTLE,
} from '../../utils/motion';
import { SectionHeading } from '../atoms';
import { CertificationCard } from '../molecules';

interface CertificationSectionProps {
  title: string;
  certifications: readonly CertificationItem[];
  footerLabel: string;
}

export const CertificationSection = memo(function CertificationSection({
  title,
  certifications,
  footerLabel,
}: CertificationSectionProps) {
  return (
    <section
      id="certification"
      className="py-20 min-h-screen flex flex-col justify-center"
      style={{ borderColor: 'var(--theme-color)' }}
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_SUBTLE}
        variants={ROTATE_REVEAL_VARIANTS}
        transition={REVEAL_TRANSITION}
      >
        <SectionHeading title={title} animated={false} />

        <div className="flex gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth snap-x snap-mandatory">
          {certifications.map((cert) => (
            <CertificationCard
              key={cert.id}
              certification={cert}
              footerLabel={footerLabel}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
});
