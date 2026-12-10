import { memo } from 'react';
import type { Language, ThemeColor } from '../../types/portfolio';
import { LanguageToggle, ThemePicker } from '../molecules';

interface TopControlsProps {
  colors: readonly ThemeColor[];
  activeColor: ThemeColor;
  lang: Language;
  switchLanguageLabel: string;
  onSelectColor: (color: ThemeColor) => void;
  onToggleLang: () => void;
}

export const TopControls = memo(function TopControls({
  colors,
  activeColor,
  lang,
  switchLanguageLabel,
  onSelectColor,
  onToggleLang,
}: TopControlsProps) {
  return (
    <header className="fixed top-8 right-8 z-20 flex items-center gap-4">
      <ThemePicker
        colors={colors}
        activeColor={activeColor}
        onSelectColor={onSelectColor}
      />
      <LanguageToggle
        lang={lang}
        ariaLabel={switchLanguageLabel}
        onToggle={onToggleLang}
      />
    </header>
  );
});
