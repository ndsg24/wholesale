/* eslint-disable @next/next/no-img-element -- Pages serves these pre-encoded responsive image candidates directly. */
import type { DesignId } from '@shop/storefront/shared/designs/registry';

const originals = {
  warehouse: [480, 800, 1024],
  selection: [480, 800, 1200],
  portrait: [480, 800, 1024],
  orbit: [480, 800, 1024],
  street: [480, 800, 1024],
  outfit: [480, 800, 1200],
} as const;
const library = {
  jeans: [480, 960, 1280, 1920, 2560],
  hoodie: [480, 960, 1440, 1920],
  shoes: [480, 960, 1200, 1920, 2560],
  'catalog-shirt': [400, 800],
  'catalog-denim': [400, 800],
  'catalog-hoodie': [400, 800],
  'catalog-shoe': [400, 800],
  rail: [480, 960, 1200, 1920],
} as const;

export type PhotoName = keyof typeof originals | keyof typeof library;

export const coverPhotos: Record<DesignId, PhotoName> = {
  brutalist: 'warehouse',
  ecommerce: 'selection',
  minimalist: 'portrait',
  modern: 'orbit',
  lookbook: 'street',
  wholesale: 'outfit',
  'in-store': 'rail',
};

export function Photo({
  name,
  sizes = '(max-width: 700px) 100vw, 50vw',
  priority = false,
  className,
  alt = '',
}: {
  name: PhotoName;
  sizes?: string;
  priority?: boolean;
  className?: string;
  alt?: string;
}) {
  const source = name in originals ? '/design/directions/' : '/design/panoramic/';
  const widths: readonly number[] = { ...originals, ...library }[name];
  const url = (width: number) => source + name + '-' + width + '.webp';

  return (
    <img
      className={className}
      src={url(widths[0])}
      srcSet={widths.map((w) => url(w) + ' ' + w + 'w').join(', ')}
      sizes={sizes}
      alt={alt}
      width={widths[widths.length - 1]}
      height={name === 'outfit' ? 800 : widths[widths.length - 1]}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      data-route-cover={priority ? '' : undefined}
    />
  );
}
