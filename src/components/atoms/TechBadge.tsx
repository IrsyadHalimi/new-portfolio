import { memo } from 'react';
import { getBrandTitle } from '../../data/brandIcons';
import { BrandIcon } from './BrandIcon';

interface TechBadgeProps {
  slug: string;
}

export const TechBadge = memo(function TechBadge({ slug }: TechBadgeProps) {
  const title = getBrandTitle(slug);

  return (
    <div
      className="p-2 bg-gray-100 border border-gray-200 rounded hover:border-gray-400 transition-colors flex items-center justify-center text-gray-800 hover:text-black"
      title={title}
    >
      <BrandIcon slug={slug} label={title} className="w-5 h-5" />
    </div>
  );
});
