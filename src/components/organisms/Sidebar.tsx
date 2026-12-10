import { memo, useCallback } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { SECTION_IDS } from '../../data/portfolio';
import type { NavigationLabels, SectionId } from '../../types/portfolio';
import { NavItem } from '../molecules';

interface SidebarProps {
  activeSection: SectionId;
  showLabels: boolean;
  navigation: NavigationLabels;
  toggleLabel: string;
  onToggleLabels: () => void;
}

export const Sidebar = memo(function Sidebar({
  activeSection,
  showLabels,
  navigation,
  toggleLabel,
  onToggleLabels,
}: SidebarProps) {
  const handleScrollToSection = useCallback((id: SectionId) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <aside
      className="fixed right-8 top-1/2 -translate-y-1/2 z-20 flex flex-col items-end gap-2"
      aria-label="Section navigation"
    >
      <nav className="flex flex-col items-end gap-2">
        {SECTION_IDS.map((id) => (
          <NavItem
            key={id}
            id={id}
            label={navigation[id]}
            isActive={activeSection === id}
            showLabel={showLabels}
            onSelect={handleScrollToSection}
          />
        ))}
      </nav>

      <button
        type="button"
        onClick={onToggleLabels}
        className="mt-4 cursor-pointer text-gray-700 hover:text-black bg-white/85 backdrop-blur-xs p-1 rounded shadow-xs transition-colors"
        aria-label={toggleLabel}
        aria-pressed={showLabels}
        title={toggleLabel}
      >
        {showLabels ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </aside>
  );
});
