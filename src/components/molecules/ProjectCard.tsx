import { memo } from 'react';
import { motion } from 'motion/react';
import type { ProjectItem } from '../../types/portfolio';
import { SCALE_REVEAL_VARIANTS } from '../../utils/motion';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  viewDetailsLabel: string;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard = memo(function ProjectCard({
  project,
  index,
  viewDetailsLabel,
  onSelect,
}: ProjectCardProps) {
  const coverImage = project.images[0];

  return (
    <motion.button
      type="button"
      variants={SCALE_REVEAL_VARIANTS}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={() => onSelect(project)}
      className="block w-full text-left break-inside-avoid bg-gray-100 border-2 relative group cursor-pointer overflow-hidden transition-all duration-300 shadow-sm"
      style={{ borderColor: 'var(--theme-color)' }}
      aria-label={`${project.title} - ${viewDetailsLabel}`}
    >
      <div
        className="absolute inset-0 opacity-10 group-hover:opacity-0 transition-colors z-10 pointer-events-none"
        style={{ backgroundColor: 'var(--theme-color)' }}
        aria-hidden="true"
      />

      {coverImage && (
        <img
          src={coverImage}
          alt={project.title}
          className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          decoding="async"
        />
      )}

      <div
        className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300 flex items-center justify-between p-4 px-6 text-white z-20"
        style={{ backgroundColor: 'var(--theme-color)' }}
      >
        <span className="text-xs font-bold tracking-widest uppercase">
          / {project.title}
        </span>
        <span className="text-[10px] opacity-70 tracking-wider">
          {viewDetailsLabel}
        </span>
      </div>
    </motion.button>
  );
});
