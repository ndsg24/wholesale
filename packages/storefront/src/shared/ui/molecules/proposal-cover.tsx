'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { useDesign, useStoreLinks } from '@conce/storefront/shared/designs/scope';
import { coverPhotos, Photo, type PhotoName } from '@conce/storefront/shared/ui/atoms/design-photo';
import type { DesignId } from '@conce/storefront/shared/designs/registry';

export type OpenAction = (intent: string) => void;

export function CollectionIndex({ onOpen, look = false }: { onOpen: OpenAction; look?: boolean }) {
  const { t } = useTranslation('campaign');
  const { t: selection } = useTranslation('selection');
  const names = look
    ? [1, 0, 3].map((i) => selection('lines', { returnObjects: true })[i])
    : t('names', { returnObjects: true });
  const design = useDesign();
  const photos: PhotoName[] = look
    ? ['jeans', 'catalog-shirt', 'shoes']
    : ['jeans', 'hoodie', design === 'ecommerce' ? 'selection' : 'shoes'];

  return (
    <div className="collection-index">
      {names.map((name, i) => (
        <button
          type="button"
          key={name}
          onClick={() => onOpen(i === 2 ? 'sizes:footwear' : 'sizes:clothing')}
        >
          <Photo name={photos[i]} sizes="(max-width: 700px) 28vw, 25vw" />
          <span>
            <small>0{i + 1} / 03</small>
            <strong>{name}</strong>
            <em>{t('sizes')} ↗</em>
          </span>
        </button>
      ))}
    </div>
  );
}

export function CoverTitle({ design }: { design: DesignId }) {
  const { t } = useTranslation('directions');

  return (
    <h1>
      {t(`${design}.first`)} <em>{t(`${design}.last`)}</em>
    </h1>
  );
}

export function CoverPhoto({ design }: { design: DesignId }) {
  return (
    <Photo
      name={coverPhotos[design]}
      priority
      className="cover-photo"
      sizes="(max-width: 700px) 100vw, (min-width: 2500px) 46vw, 56vw"
    />
  );
}

export function CatalogAction() {
  const links = useStoreLinks();
  const { t } = useTranslation('artwork');

  return (
    <Link className="proposal-button" href={links.catalog}>
      {t('viewCatalog')} <span>↗</span>
    </Link>
  );
}
