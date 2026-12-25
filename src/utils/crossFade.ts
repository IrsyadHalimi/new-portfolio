import { flushSync } from 'react-dom';

// Cross-fades the page between two states. Browsers without View Transitions just switch.
export function crossFade(update: () => void) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  // flushSync so React has painted the new state before the browser captures it.
  document.startViewTransition(() => flushSync(update));
}
