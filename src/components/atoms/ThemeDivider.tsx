import { memo } from 'react';

interface ThemeDividerProps {
  className?: string;
}

export const ThemeDivider = memo(function ThemeDivider({
  className = 'w-12 h-0.5 mb-4',
}: ThemeDividerProps) {
  return (
    <div
      className={className}
      style={{ backgroundColor: 'var(--theme-color)' }}
      aria-hidden="true"
    />
  );
});
