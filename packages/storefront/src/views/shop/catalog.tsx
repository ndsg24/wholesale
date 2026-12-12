'use client';

import { useTranslation } from 'react-i18next';
import { gsap } from 'gsap';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { filterProducts, type Product } from '@shop/commerce';

import { ProductCard } from './ui/organisms/product-card';
import { Button } from '@shop/storefront/shared/ui/atoms/button';
import { useStoreLinks, useDesign } from '@shop/storefront/shared/designs/scope';
import { categoryValues, productLabels } from '@shop/storefront/entities/catalog';
import { pagesBase } from '@shop/storefront/shared/i18n/static-language';
import { arrangeShelf, designColor } from '@shop/storefront/entities/catalog/design-merchandising';
import { Photo } from '@shop/storefront/shared/ui/atoms/design-photo';
import { FilterSelect } from '@shop/storefront/shared/ui/filter-select';
import { StoreBar } from './ui/organisms/store-bar';

function subscribeToSearch(callback: () => void) {
  window.addEventListener('popstate', callback);

  return () => window.removeEventListener('popstate', callback);
}

const catalogQuery = () => new URLSearchParams(window.location.search).get('q') ?? '';
const normalizeQuery = (value: string) =>
  value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();

export function Catalog({
  items,
  initialCategory = '',
}: {
  items: readonly Product[];
  initialCategory?: '' | keyof typeof categoryValues;
}) {
  const design = useDesign();
  const { t: direction } = useTranslation('directions');
  const storeLinks = useStoreLinks();
  const { t: translate } = useTranslation('common');

  const initialQuery = useSyncExternalStore(subscribeToSearch, catalogQuery, () => '');
  const [editedQuery, setEditedQuery] = useState<string | null>(null);
  const query = design === 'ecommerce' ? (editedQuery ?? initialQuery) : '';
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState('');
  const [size, setSize] = useState('');
  const hero = useRef<HTMLElement>(null);
  useEffect(() => {
    const surface = hero.current;

    if (!surface) {
      return;
    }

    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline
        .fromTo(surface, { '--catalog-cut': '100%' }, { '--catalog-cut': '0%', duration: 0.38 })
        .from(
          surface.querySelector('h1'),
          {
            x: -8,
            textShadow: '3px 0 #171719',
            duration: 0.32,
            clearProps: 'transform,textShadow',
          },
          0,
        );
    });

    return () => media.revert();
  }, []);
  const results = filterProducts(arrangeShelf(items, design), {
    category: category ? categoryValues[category] : undefined,
    brand,
    size,
  }).filter((product) => {
    if (!query) {
      return true;
    }

    const labels = productLabels.get(product.sku);
    const color = designColor(product, design);

    return normalizeQuery(
      [
        product.brand,
        product.sku,
        labels ? translate(labels.name) : product.name,
        color.key ? translate(color.key) : product.color,
      ].join(' '),
    ).includes(normalizeQuery(query));
  });

  return (
    <main className="store">
      <StoreBar />
      <section ref={hero} className="catalog-hero">
        {design ? (
          ['modern', 'lookbook', 'in-store'].includes(design) && (
            <div className="catalog-cover">
              <Photo
                priority
                name={
                  design === 'lookbook' ? 'jeans' : design === 'modern' ? 'catalog-denim' : 'rail'
                }
              />
            </div>
          )
        ) : (
          <picture className="catalog-cover">
            <source
              media="(min-width: 3001px) and (min-aspect-ratio: 21/9)"
              srcSet="/design/panoramic/catalog-rail-2040.webp, /design/panoramic/catalog-rail-4080.webp 2x"
            />
            <source
              media="(min-width: 1600px) and (min-aspect-ratio: 21/9)"
              srcSet="/design/panoramic/catalog-rail-1200.webp, /design/panoramic/catalog-rail-4080.webp 2x"
            />
            <img
              src="/design/collection-photo-ff53db7bd876758a.png"
              alt=""
              data-route-cover=""
              fetchPriority="high"
            />
          </picture>
        )}
        <h1>{design ? direction(`${design}.catalog`) : translate('newArrivals')}</h1>
        <p>{translate('examplePrices')}</p>
      </section>
      <div className="catalog-body">
        <div className="filters" role="group" aria-label={translate('catalogFilters')}>
          {design === 'ecommerce' && (
            <input
              type="search"
              className="catalog-query"
              aria-label={direction('search')}
              placeholder={direction('search')}
              value={query}
              onChange={(event) => setEditedQuery(event.target.value)}
            />
          )}
          <h2 className="filters-title">{translate('filterCatalog')}</h2>
          {pagesBase && (
            <noscript>
              <nav className="static-languages" aria-label={translate('chooseCategory')}>
                <Link href={storeLinks.catalog}>{translate('allCategories')}</Link>
                <Link href={storeLinks.clothingCatalog}>{translate('clothing')}</Link>
                <Link href={storeLinks.footwearCatalog}>{translate('footwear')}</Link>
              </nav>
            </noscript>
          )}
          {(['', 'clothing', 'footwear'] as const).map((k) => (
            <Button
              variant="utility"
              key={k}
              aria-pressed={category === k}
              onClick={() => setCategory(k)}
            >
              {k ? translate(k) : translate('allCategories')}
            </Button>
          ))}
          <FilterSelect
            label={translate('brand')}
            value={brand}
            onChange={setBrand}
            options={items.map((p) => p.brand)}
          />
          <FilterSelect
            label={translate('size')}
            value={size}
            onChange={setSize}
            options={items.flatMap((p) => p.sizes)}
          />
          <span>{translate('chooseProducts')}</span>
        </div>
        <section aria-label={translate('products')} className="product-grid">
          {results.map((p) => (
            <ProductCard key={p.sku} product={p} index={items.indexOf(p)} sizeFilter={size} />
          ))}
        </section>
        {!results.length && (
          <p className="no-results" role="status">
            {translate('noMatchingProducts')}{' '}
            <Button
              variant="utility"
              onClick={() => {
                setEditedQuery('');
                setBrand('');
                setSize('');
                setCategory('');
              }}
            >
              {translate('clearFilters')}
            </Button>
          </p>
        )}
        <div className="catalog-end">
          <p>{translate('cartQuantityHint')}</p>
          <Link className="primary" href={storeLinks.cart}>
            {translate('viewCart')}
          </Link>
        </div>
      </div>
    </main>
  );
}
