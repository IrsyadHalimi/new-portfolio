import { memo } from 'react';
import type { ThemeColor } from '../../types/portfolio';
import { ThemeSwatch } from '../atoms';

interface ThemePickerProps {
  colors: readonly ThemeColor[];
  activeColor: ThemeColor;
  onSelectColor: (color: ThemeColor) => void;
}

export const ThemePicker = memo(function ThemePicker({
  colors,
  activeColor,
  onSelectColor,
}: ThemePickerProps) {
  return (
    <div
      className="flex gap-1 bg-gray-100 p-1 border border-gray-300 pointer-events-auto"
      role="group"
      aria-label="Theme color picker"
    >
      {colors.map((color) => (
        <ThemeSwatch
          key={color.id}
          color={color}
          isSelected={activeColor.id === color.id}
          onSelect={onSelectColor}
        />
      ))}
    </div>
  );
});
