// Half sun on the left, crescent moon on the right.
export function ThemeIcon() {
  return (
    <svg className="theme-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M11 7a5 5 0 0 0 0 10z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        d="M11 2v2M4 5l1.5 1.5M2 12h2M4 19l1.5-1.5M11 20v2"
      />
      <path fill="currentColor" d="M13.5 3.5a8.5 8.5 0 0 1 0 17c5-3 5-14 0-17z" />
    </svg>
  );
}
