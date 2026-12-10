import { memo } from 'react';
import { motion } from 'motion/react';
import type { SkillItem } from '../../types/portfolio';
import { VIEWPORT_SUBTLE } from '../../utils/motion';
import { BrandIcon } from '../atoms';

interface SkillPillProps {
  skill: SkillItem;
  index: number;
}

export const SkillPill = memo(function SkillPill({
  skill,
  index,
}: SkillPillProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_SUBTLE}
      transition={{ delay: index * 0.05 }}
      className="px-3 md:px-6 py-2 md:py-3 border-2 text-sm md:text-lg font-bold cursor-default flex items-center gap-3 group"
      style={{
        borderColor: 'var(--theme-color)',
        color: 'var(--theme-color)',
      }}
      whileHover={{
        backgroundColor: 'var(--theme-color)',
        color: '#ffffff',
        borderColor: 'var(--theme-color)',
      }}
    >
      <BrandIcon
        slug={skill.slug}
        decorative
        className="w-4 h-4 md:w-5 md:h-5 transition-colors duration-200"
      />
      <span>{skill.name}</span>
    </motion.span>
  );
});
