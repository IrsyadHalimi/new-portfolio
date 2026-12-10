import { memo } from 'react';
import { motion } from 'motion/react';
import type { SkillItem } from '../../types/portfolio';
import { FADE_LEFT_VARIANTS } from '../../utils/motion';
import { SectionHeading } from '../atoms';
import { SkillPill } from '../molecules';

interface SkillsSectionProps {
  title: string;
  skills: readonly SkillItem[];
}

export const SkillsSection = memo(function SkillsSection({
  title,
  skills,
}: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center py-20"
    >
      <SectionHeading title={title} />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        variants={FADE_LEFT_VARIANTS}
      >
        <div className="flex flex-wrap gap-3 md:gap-6">
          {skills.map((skill, index) => (
            <SkillPill key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
});
