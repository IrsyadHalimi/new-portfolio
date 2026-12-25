import { useEffect } from 'react';

// Fades in every [data-reveal] element the first time it scrolls into view.
// One observer for the page, working on the DOM, so scrolling causes no re-render.
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.shown = '';
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );

    document.querySelectorAll('[data-reveal]:not([data-shown])').forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);
}
