import { useEffect, useState } from 'react';
import { THEME_COLORS } from '../data/portfolio';
import type { ThemeColor } from '../types/portfolio';

export function useThemeColor(initialColor: ThemeColor = THEME_COLORS[0]) {
  const [themeColor, setThemeColor] = useState<ThemeColor>(initialColor);

  useEffect(() => {
    document.documentElement.style.setProperty('--theme-color', themeColor.value);
  }, [themeColor]);

  return { themeColor, setThemeColor } as const;
}
