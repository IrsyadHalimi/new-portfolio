import { useEffect, useRef, useState } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { useAtTop } from '../hooks/useAtTop';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../i18n/LanguageContext';
import { ThemeIcon } from './ThemeIcon';
import type { SectionId } from '../types/portfolio';

const SECTIONS: readonly SectionId[] = [
  'about',
  'skills',
  'experience',
  'projects',
  'certification',
  'contact',
];

export function Header() {
  const active = useActiveSection(SECTIONS);
  const { language, content, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const atTop = useAtTop();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  // Listen only while the mobile menu is open: Escape or an outside tap closes it.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <header ref={header} className="header" data-clear={atTop && !open}>
      <nav className="frame header-bar" aria-label="Main">
        <a href="#about" className="wordmark" onClick={() => setOpen(false)}>
          Portfolio
        </a>

        <button
          ref={toggle}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu"
          onClick={() => setOpen((current) => !current)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 9l7 7 7-7" />
          </svg>
        </button>

        <div id="menu" className="menu" data-open={open}>
          <ul className="nav-list">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {content.navigation[id]}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu-controls">
            <button
              type="button"
              className="control"
              onClick={toggleLanguage}
              aria-label={content.ui.switchLanguage}
            >
              {language}
            </button>
            <button
              type="button"
              className="control"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? content.ui.lightMode : content.ui.darkMode}
              title={theme === 'dark' ? content.ui.lightMode : content.ui.darkMode}
            >
              <ThemeIcon />
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
