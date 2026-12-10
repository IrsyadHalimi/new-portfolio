import { memo } from 'react';
import type { SocialLinkItem } from '../../types/portfolio';
import { BrandIcon } from '../atoms';

interface SocialLinkIconProps {
  social: SocialLinkItem;
}

export const SocialLinkIcon = memo(function SocialLinkIcon({
  social,
}: SocialLinkIconProps) {
  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center p-1 opacity-85 hover:opacity-100 hover:scale-110 transition-all"
      style={{ color: 'var(--theme-color)' }}
      aria-label={social.label}
      title={social.label}
    >
      <BrandIcon
        slug={social.slug}
        decorative
        className="w-7 h-7 md:w-10 md:h-10"
      />
    </a>
  );
});
