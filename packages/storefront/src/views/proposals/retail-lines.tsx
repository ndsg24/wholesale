'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CartError } from '@shop/commerce';
import { products } from '@shop/storefront/entities/catalog';
import { useSelection } from '@shop/storefront/features/checkout';
import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import type { DesignId } from '@shop/storefront/shared/designs/registry';
import { Photo, type PhotoName } from '@shop/storefront/shared/ui/atoms/design-photo';

type Props = { design: DesignId; onOpen: (intent: string) => void };
const pictures: PhotoName[] = ['catalog-shirt', 'jeans', 'hoodie', 'selection'];
const retailOrder: Partial<Record<DesignId, number[]>> = {
  ecommerce: [3, 0, 1, 2],
  lookbook: [1, 3, 0],
  wholesale: [3, 0, 1, 2, 4],
  'in-store': [0, 3, 1, 2],
};
const retailSkus = ['GAP-POL-02', 'LEV-JEA-03', 'ADI-HOO-04', 'NK-ZAP-01'];

export function RetailLines({ design, onOpen }: Props) {
  const { t } = useTranslation('directions');
  const { t: common } = useTranslation('common');
  const { t: select } = useTranslation('selection');
  const { t: art } = useTranslation('artwork');
  const links = useStoreLinks();
  const { mutate } = useSelection();
  const [feedback, setFeedback] = useState('');
  const [filter, setFilter] = useState('');
  const names = [...select('lines', { returnObjects: true }), common('underwear')];
  const categories = ['footwear', 'clothing', 'underwear'] as const;

  function openLine(index: number) {
    onOpen(
      index === 4
        ? 'inquire:' + common('underwear')
        : 'sizes:' + (index === 3 ? 'footwear' : 'clothing'),
    );
  }

  function add(index: number) {
    const product = products.find((item) => item.sku === retailSkus[index]);

    if (!product) {
      return;
    }

    const size = product.sizes[0];

    try {
      mutate((cart) => cart.add(product, size, 1));
      setFeedback(common('cartAdded', { size }));
    } catch (error) {
      setFeedback(common(error instanceof CartError ? error.code : 'couldNotAdd'));
    }
  }

  if (design === 'brutalist') {
    return (
      <div className="inventory-index">
        <h2>{t('brutalist.collections')}</h2>
        {categories.map((key, i) => (
          <button
            key={key}
            onClick={() => onOpen(key === 'underwear' ? 'inquire:' + common(key) : 'sizes:' + key)}
          >
            <small>[ 0{i + 1} ]</small>
            <strong>{common(key)}</strong>
            <span>{t('indexDetails', { returnObjects: true })[i]}</span>
            <i>↗</i>
          </button>
        ))}
        <p>{select('stock')}</p>
      </div>
    );
  }

  if (design === 'minimalist') {
    return (
      <div className="retail-lines">
        <small className="eyebrow">01 / {t('selection')}</small>
        <h2>{t('minimalist.collections')}</h2>
        <div className="minimal-pair">
          {categories.slice(0, 2).map((key, i) => (
            <button key={key} onClick={() => onOpen('sizes:' + key)}>
              <Photo name={i === 0 ? 'shoes' : 'catalog-shirt'} />
              <span>{common(key)} ↗</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const order = retailOrder[design] ?? [0, 1, 2, 3];
  const visible = order.filter((i) => !filter || (filter === 'footwear' ? i === 3 : i !== 3));

  return (
    <div className="retail-lines">
      <header>
        <h2>{t(`${design}.collections`)}</h2>
        <p>{art('samplePhotos')}</p>
        {design === 'ecommerce' && (
          <div className="retail-filters">
            {(['', 'footwear', 'clothing'] as const).map((key) => (
              <button key={key} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {key ? common(key) : common('allCategories')}
              </button>
            ))}
          </div>
        )}
        {design === 'wholesale' && (
          <Link className="editorial-link" href={links.cart}>
            {t('list')} ↗
          </Link>
        )}
      </header>
      <div className="retail-editorial">
        {design === 'lookbook' && <Photo className="look-detail" name="outfit" />}
        <div className="retail-grid">
          {visible.map((i, position) => (
            <article key={i}>
              <button onClick={() => openLine(i)}>
                {i < 4 ? (
                  <Photo name={pictures[i]} sizes="(max-width:700px) 45vw, 22vw" />
                ) : (
                  <span className="line-code">B2B / 05</span>
                )}
                <span>
                  {design === 'wholesale' && (
                    <small>{String(position + 1).padStart(2, '0')} / 05</small>
                  )}
                  {names[i]} <i>↗</i>
                </span>
              </button>
              {design === 'ecommerce' && (
                <button className="add-to-list" onClick={() => add(i)}>
                  + {common('add')} · {t('list')}
                </button>
              )}
            </article>
          ))}
        </div>
      </div>
      {design === 'ecommerce' && <p role="status">{feedback}</p>}
      <Link className="editorial-link" href={links.catalog}>
        {art('viewCatalog')} ↗
      </Link>
    </div>
  );
}
