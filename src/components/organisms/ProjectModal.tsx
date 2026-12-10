import { memo, useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useModalAccessibility } from '../../hooks/useModalAccessibility';
import type { ProjectItem, UILabels } from '../../types/portfolio';
import { TechBadge, ThemeDivider } from '../atoms';
import { ImageCarousel } from '../molecules';

interface ProjectModalProps {
  project: ProjectItem | null;
  labels: UILabels;
  onClose: () => void;
}

interface CarouselState {
  projectId: number | null;
  index: number;
}

export const ProjectModal = memo(function ProjectModal({
  project,
  labels,
  onClose,
}: ProjectModalProps) {
  const [carousel, setCarousel] = useState<CarouselState>({
    projectId: null,
    index: 0,
  });

  const projectId = project?.id ?? null;
  const imageCount = project?.images.length ?? 0;
  const currentImgIdx = carousel.projectId === projectId ? carousel.index : 0;

  const handleSelectIndex = useCallback(
    (index: number) => {
      setCarousel({ projectId, index });
    },
    [projectId],
  );

  const handleNext = useCallback(() => {
    if (imageCount <= 1) return;
    setCarousel((prev) => {
      const baseIndex = prev.projectId === projectId ? prev.index : 0;
      return { projectId, index: (baseIndex + 1) % imageCount };
    });
  }, [imageCount, projectId]);

  const handlePrev = useCallback(() => {
    if (imageCount <= 1) return;
    setCarousel((prev) => {
      const baseIndex = prev.projectId === projectId ? prev.index : 0;
      return { projectId, index: (baseIndex - 1 + imageCount) % imageCount };
    });
  }, [imageCount, projectId]);

  useModalAccessibility({
    isOpen: Boolean(project),
    onClose,
    onPrev: imageCount > 1 ? handlePrev : undefined,
    onNext: imageCount > 1 ? handleNext : undefined,
  });

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[110] flex items-center justify-center p-4 md:p-10 overflow-y-auto"
        >
          <motion.div
            initial={{ y: 50, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 50, opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white max-w-4xl w-full flex flex-col md:flex-row shadow-2xl overflow-hidden"
            style={{ borderColor: 'var(--theme-color)' }}
          >
            <ImageCarousel
              images={project.images}
              currentIndex={currentImgIdx}
              title={project.title}
              previousLabel={labels.previousImage}
              nextLabel={labels.nextImage}
              onPrev={handlePrev}
              onNext={handleNext}
              onSelectIndex={handleSelectIndex}
            />

            <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between bg-white text-gray-900">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold tracking-widest uppercase opacity-40">
                    {labels.projectDetails}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={labels.closeModal}
                    className="text-gray-400 hover:text-black font-medium text-sm transition-colors cursor-pointer"
                  >
                    ESC ✕
                  </button>
                </div>

                <h3
                  id="project-modal-title"
                  className="text-base md:text-2xl font-black mb-3 leading-tight"
                >
                  {project.title}
                </h3>

                <ThemeDivider className="w-12 h-1 mb-4" />

                {project.description && (
                  <p className="text-sm leading-relaxed text-gray-600 font-medium mb-6">
                    {project.description}
                  </p>
                )}

                {project.tech.length > 0 && (
                  <div className="mb-6">
                    <span className="block text-[10px] font-bold tracking-wider uppercase opacity-50 mb-2">
                      {labels.techStack}
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {project.tech.map((techSlug) => (
                        <TechBadge key={techSlug} slug={techSlug} />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {project.url && (
                <div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-center w-full py-3 text-xs font-bold uppercase tracking-wider text-white transition-transform active:scale-95 shadow-md"
                    style={{ backgroundColor: 'var(--theme-color)' }}
                  >
                    {labels.repository}
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
