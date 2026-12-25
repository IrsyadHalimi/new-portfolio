import { useEffect, type RefObject } from 'react';

// Shifts each [data-drift] child slowly as the page scrolls. Writes to the DOM, so nothing re-renders.
export function useScrollDrift(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const layers = Array.from(root.querySelectorAll<HTMLElement>('[data-drift]'), (element) => {
      const [x = 0, y = 0] = (element.dataset.drift ?? '').split(' ').map(Number);
      return { element, x, y };
    });

    let frame = 0;
    const apply = () => {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      // Based on progress, so the shapes never leave the screen however long the page is.
      const progress = range > 0 ? Math.min(window.scrollY / range, 1) : 0;
      for (const { element, x, y } of layers) {
        const shiftX = (progress * x * window.innerWidth).toFixed(1);
        const shiftY = (progress * y * window.innerHeight).toFixed(1);
        element.style.translate = `${shiftX}px ${shiftY}px`;
      }
    };
    // At most one update per frame, however often the event fires.
    const schedule = () => {
      frame ||= requestAnimationFrame(apply);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    apply();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref]);
}
