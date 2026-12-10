import { memo } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { SectionId } from '../../types/portfolio';

interface NavItemProps {
  id: SectionId;
  label: string;
  isActive: boolean;
  showLabel: boolean;
  onSelect: (id: SectionId) => void;
}

export const NavItem = memo(function NavItem({
  id,
  label,
  isActive,
  showLabel,
  onSelect,
}: NavItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className="group flex items-center justify-end gap-3 cursor-pointer transition-transform hover:scale-115"
      aria-label={label}
      aria-current={isActive ? 'location' : undefined}
      title={label}
    >
      <AnimatePresence mode="wait">
        {showLabel && (
          <motion.span
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="text-sm whitespace-nowrap transition-colors duration-200 px-2 py-1"
            style={{
              backgroundColor: isActive ? 'var(--theme-color)' : '#e5e7eb',
              color: isActive ? '#ffffff' : '#374151',
            }}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>

      <div
        className={`w-4 h-4 transition-all duration-200 ${!showLabel ? 'block' : 'hidden'}`}
        style={{
          backgroundColor: isActive ? 'var(--theme-color)' : '#d1d5db',
        }}
        aria-hidden="true"
      />
    </button>
  );
});
