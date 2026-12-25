import { useSyncExternalStore } from 'react';

function subscribe(listener: () => void) {
  window.addEventListener('scroll', listener, { passive: true });
  return () => window.removeEventListener('scroll', listener);
}

// A boolean snapshot: scrolling only re-renders when the answer changes.
const getAtTop = () => window.scrollY < 8;

export function useAtTop() {
  return useSyncExternalStore(subscribe, getAtTop);
}
