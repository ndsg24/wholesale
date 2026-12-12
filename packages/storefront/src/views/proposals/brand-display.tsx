'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { type DesignId } from '@shop/storefront/shared/designs/registry';
import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import { brandGroups } from '@shop/storefront/entities/catalog/brand-groups';

const brands = brandGroups.flat();
const marks = [
  '/design/brands-levis-d0370ce74ca7f1b4.svg',
  '/design/group-4bcc529fdaeceaaa.svg',
  '/design/brands-new-balance-ad0ed074d32758f5.svg',
  '/design/group1-11bade62226f9072.svg',
];
const mark = (i: number) => marks[i] ?? '/design/brand-' + (i + 1) + '.svg';

function BrandMark({ index }: { index: number }) {
  return (
    <Image
      unoptimized
      width={160}
      height={80}
      loading="lazy"
      decoding="async"
      alt=""
      src={mark(index)}
    />
  );
}

export function BrandDisplay({
  design,
  onOpen,
}: {
  design: DesignId;
  onOpen: (intent: string) => void;
}) {
  const { t } = useTranslation('directions');
  const { t: art } = useTranslation('artwork');
  const { t: common } = useTranslation('common');
  const links = useStoreLinks();
  const scroller = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [focus, setFocus] = useState(0);
  const wall = design === 'brutalist' || design === 'ecommerce' || design === 'modern';
  const inquire = (brand: string) => onOpen('inquire:' + brand);

  function go(index: number) {
    const node = scroller.current;

    if (node) {
      node.scrollTo({
        left: node.clientWidth * index,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
      });
    }
  }

  function card(brand: string) {
    const i = brands.indexOf(brand);

    return (
      <button
        key={brand}
        aria-label={design === 'modern' ? brand : common('inquireAbout') + brand}
        aria-pressed={design === 'modern' ? focus === i : undefined}
        onClick={() => (design === 'modern' ? setFocus(i) : inquire(brand))}
      >
        <small>{String(i + 1).padStart(2, '0')} / 16</small>
        <BrandMark index={i} />
        <span>{brand}　↗</span>
      </button>
    );
  }

  return (
    <div className="brand-display">
      {design === 'modern' && (
        <button className="focused-brand" onClick={() => inquire(brands[focus])}>
          <BrandMark index={focus} />
          <span>{common('inquireAbout') + brands[focus]} ↗</span>
        </button>
      )}
      <header>
        <div>
          <h2>{t(`${design}.brands`)}</h2>
          <p>{t('brandHint')}</p>
        </div>
        {design === 'brutalist' && (
          <button className="proposal-button" onClick={() => onOpen('wholesale')}>
            {art('startOrder')} ↗
          </button>
        )}
        {design === 'ecommerce' && (
          <Link className="proposal-button" href={links.cart}>
            {t('list')}
          </Link>
        )}
      </header>
      {wall ? (
        <div className="brand-wall">
          {(design === 'ecommerce' ? [...brands].sort() : brands).map(card)}
        </div>
      ) : (
        <>
          <div
            className="brand-pages"
            ref={scroller}
            onScroll={(e) => {
              const el = e.currentTarget;
              setPage(Math.round(el.scrollLeft / el.clientWidth));
            }}
          >
            {brandGroups.map((group) => (
              <div className="brand-quartet" key={group[0]}>
                {group.map(card)}
              </div>
            ))}
          </div>
          <div className="brand-pager">
            {brandGroups.map((_, i) => (
              <button
                key={i}
                aria-label={common('brands') + ' ' + (i * 4 + 1) + '–' + (i * 4 + 4)}
                aria-pressed={i === page}
                onClick={() => go(i)}
              >
                {String(i * 4 + 1).padStart(2, '0')} – {String(i * 4 + 4).padStart(2, '0')}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
