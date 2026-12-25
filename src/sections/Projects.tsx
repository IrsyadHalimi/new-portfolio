import { memo, useCallback, useState } from 'react';
import { ProjectDialog } from '../components/ProjectDialog';
import { Section } from '../components/Section';
import { getBrandIcon } from '../data/brandIcons';
import { PROJECTS } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

interface ProjectCardProps {
  project: ProjectItem;
  summary?: string;
  galleryLabel: string;
  repositoryLabel: string;
  onOpen: (project: ProjectItem) => void;
}

// Memoised so opening or closing the dialog leaves the grid untouched.
const ProjectCard = memo(function ProjectCard({
  project,
  summary,
  galleryLabel,
  repositoryLabel,
  onOpen,
}: ProjectCardProps) {
  return (
    <li className="project" data-reveal>
      <button
        type="button"
        className="project-image"
        onClick={() => onOpen(project)}
        aria-label={`${galleryLabel} ${project.title}`}
      >
        <img src={project.images[0]} alt="" loading="lazy" />
      </button>
      <h3>{project.title}</h3>
      {summary && <p className="project-summary">{summary}</p>}
      {project.tech.length > 0 && (
        <p className="project-tech">
          {project.tech.map((slug) => getBrandIcon(slug)?.title ?? slug).join(', ')}
        </p>
      )}
      {project.url && (
        <a className="text-link" href={project.url} target="_blank" rel="noreferrer">
          {repositoryLabel}
        </a>
      )}
    </li>
  );
});

export function Projects() {
  const { navigation, projectSummaries, ui } = useLanguage().content;
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section id="projects" title={navigation.projects}>
      <ul className="projects">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            summary={projectSummaries[project.id]}
            galleryLabel={ui.openGallery}
            repositoryLabel={ui.repository}
            onOpen={setSelected}
          />
        ))}
      </ul>
      {selected && <ProjectDialog project={selected} onClose={close} />}
    </Section>
  );
}
