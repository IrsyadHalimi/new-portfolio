import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import type { ProjectItem } from '../types/portfolio';

interface ProjectDialogProps {
  project: ProjectItem;
  origin?: string;
  summary?: string;
  onClose: () => void;
}

// Mounted only while open, so the image index resets for every project.
export function ProjectDialog({ project, origin, summary, onClose }: ProjectDialogProps) {
  const { ui } = useLanguage().content;
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const total = project.images.length;

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const step = (offset: number) => setIndex((current) => (current + offset + total) % total);
  // Let the exit animation finish before the dialog actually closes.
  const close = () => {
    const dialog = ref.current;
    if (!dialog || dialog.dataset.closing) return;
    dialog.dataset.closing = 'true';
    const animations = dialog.getAnimations({ subtree: true });
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => dialog.close());
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  };

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        // A click on the backdrop targets the dialog element itself.
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="dialog-panel">
        <div className="dialog-head">
          <div>
            <h3 id="dialog-title">{project.title}</h3>
            {origin && <p className="project-origin">{origin}</p>}
          </div>
          <button type="button" className="control" onClick={close}>
            {ui.close}
          </button>
        </div>
        <img
          key={index}
          className="dialog-image"
          src={project.images[index]}
          alt={`${project.title} ${index + 1}`}
        />
        {summary && <p className="dialog-summary">{summary}</p>}
        {total > 1 && (
          <div className="dialog-nav">
            <button type="button" className="control" onClick={() => step(-1)}>
              {ui.previous}
            </button>
            <span>
              {index + 1} / {total}
            </span>
            <button type="button" className="control" onClick={() => step(1)}>
              {ui.next}
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
