import { memo } from 'react';
import type { Language } from '../../types/portfolio';

interface LanguageToggleProps {
  lang: Language;
  ariaLabel: string;
  onToggle: () => void;
}

export const LanguageToggle = memo(function LanguageToggle({
  lang,
  ariaLabel,
  onToggle,
}: LanguageToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={ariaLabel}
      className="text-white text-xs px-2 py-1 font-bold transition-colors cursor-pointer shadow-sm"
      style={{ backgroundColor: 'var(--theme-color)' }}
    >
      {lang}
    </button>
  );
});
