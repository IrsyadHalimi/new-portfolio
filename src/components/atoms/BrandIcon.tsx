import { memo } from 'react';
import { getBrandIcon } from '../../data/brandIcons';

interface BrandIconProps {
  slug: string;
  className?: string;
  label?: string;
  decorative?: boolean;
}

export const BrandIcon = memo(function BrandIcon({
  slug,
  className = 'w-5 h-5',
  label,
  decorative = false,
}: BrandIconProps) {
  const icon = getBrandIcon(slug);

  if (!icon) {
    return (
      <span
        className="inline-flex items-center justify-center text-[10px] font-bold uppercase tracking-tight leading-none"
        title={label || slug}
      >
        {label || slug}
      </span>
    );
  }

  const accessibleLabel = label || icon.title;

  return (
    <svg
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : accessibleLabel}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`shrink-0 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {!decorative && <title>{accessibleLabel}</title>}
      <path d={icon.path} />
    </svg>
  );
});
