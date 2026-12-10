import { memo } from 'react';
import { motion } from 'motion/react';
import {
  REVEAL_TRANSITION,
  ROTATE_REVEAL_VARIANTS,
  VIEWPORT_HEADING,
} from '../../utils/motion';

interface SectionHeadingProps {
  title: string;
  animated?: boolean;
  className?: string;
}

export const SectionHeading = memo(function SectionHeading({
  title,
  animated = true,
  className = '',
}: SectionHeadingProps) {
  const heading = (
    <h2 className={`text-lg font-bold uppercase tracking-[0.3em] mb-3 ${className}`}>
      / {title}
    </h2>
  );

  if (!animated) {
    return heading;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_HEADING}
      variants={ROTATE_REVEAL_VARIANTS}
      transition={REVEAL_TRANSITION}
    >
      {heading}
    </motion.div>
  );
});
