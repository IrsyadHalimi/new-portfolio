import { memo } from 'react';
import type { ThemeColor } from '../../types/portfolio';

interface ThemeSwatchProps {
  color: ThemeColor;
  isSelected: boolean;
  onSelect: (color: ThemeColor) => void;
}

export const ThemeSwatch = memo(function ThemeSwatch({
  color,
  isSelected,
  onSelect,
}: ThemeSwatchProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(color)}
      className={`w-4 h-4 transition-transform hover:scale-110 cursor-pointer ${
        isSelected ? 'ring-2 ring-gray-400 ring-offset-1' : ''
      }`}
      style={{ backgroundColor: color.value }}
      title={color.label}
      aria-label={`Select ${color.label} theme`}
      aria-pressed={isSelected}
    />
  );
});
