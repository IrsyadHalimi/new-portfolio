import { useSyncExternalStore } from 'react';
import { crossFade } from '../utils/crossFade';

export type Theme = 'light' | 'dark';

// The theme lives on <html data-theme>, set before first paint by index.html.
// CSS does the recolouring, so only components that read it here re-render.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

function toggleTheme() {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
  crossFade(() => {
    document.documentElement.dataset.theme = next;
    listeners.forEach((listener) => listener());
  });
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Storage can be blocked; the choice then lasts for this visit only.
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme);
  return { theme, toggleTheme };
}
