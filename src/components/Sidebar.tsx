import { Eye, EyeOff } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Content, Language } from '../constants';

interface SidebarProps {
  activeSection: string;
  showLabels: boolean;
  onToggleLabels: () => void;
  lang: Language;
  content: Content;
}

export default function Sidebar({ activeSection, showLabels, onToggleLabels, lang, content }: SidebarProps) {
  const navItems = [
    { id: 'about', label: content.navigation.about },
    { id: 'experience', label: content.navigation.experience },
    { id: 'certification', label: content.navigation.certification },
    { id: 'projects', label: content.navigation.projects },
    { id: 'skills', label: content.navigation.skills },
    { id: 'contact', label: content.navigation.contact },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <aside className="fixed right-8 top-1/2 -translate-y-1/2 z-10 flex flex-col items-end gap-2">
      {navItems.map((item) => {
        const isActive = activeSection === item.id;
        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="group flex items-center justify-end gap-3 cursor-pointer transition-transform hover:scale-115"
            aria-label={item.label}
            title={item.label}
          >
            <AnimatePresence mode="wait">
              {showLabels && (
                <motion.span
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="text-sm whitespace-nowrap transition-colors duration-200 px-2 py-1"
                  style={{
                    backgroundColor: isActive ? 'var(--theme-color)' : '#e5e7eb',
                    color: isActive ? '#ffffff' : '#374151'
                  }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
            <div
              className={`w-4 h-4 transition-all duration-200 ${!showLabels ? 'block' : 'hidden'}`}
              style={{
                backgroundColor: isActive ? 'var(--theme-color)' : '#d1d5db'
              }}
            />
          </button>
        );
      })}

      <button
        onClick={onToggleLabels}
        className="mt-4 cursor-pointer text-gray-500 hover:text-gray-800 transition-colors"
        aria-label="Toggle Navigation Labels"
      >
        {showLabels ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </aside>
  );
}
