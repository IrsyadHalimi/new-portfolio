import { getBrandIcon } from '../data/brandIcons';

export function BrandIcon({ slug }: { slug: string }) {
  const icon = getBrandIcon(slug);
  if (!icon) return null;

  return (
    <svg className="brand-icon" viewBox={icon.viewBox ?? '0 0 24 24'} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
