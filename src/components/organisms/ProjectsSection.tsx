import { memo, useCallback, useState } from 'react';
import { motion } from 'motion/react';
import type { ProjectItem, UILabels } from '../../types/portfolio';
import { VIEWPORT_SUBTLE } from '../../utils/motion';
import { SectionHeading } from '../atoms';
import { ProjectCard } from '../molecules';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  title: string;
  projects: readonly ProjectItem[];
  labels: UILabels;
}

export const ProjectsSection = memo(function ProjectsSection({
  title,
  projects,
  labels,
}: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const handleCloseModal = useCallback(() => {
    setActiveProject(null);
  }, []);

  return (
    <section id="projects" className="py-20 min-h-screen">
      <SectionHeading title={title} />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_SUBTLE}
        className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            viewDetailsLabel={labels.viewDetails}
            onSelect={setActiveProject}
          />
        ))}
      </motion.div>

      <ProjectModal
        project={activeProject}
        labels={labels}
        onClose={handleCloseModal}
      />
    </section>
  );
});
