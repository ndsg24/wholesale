'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';

import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import { useSelection } from '@shop/storefront/features/checkout';

export function StoreBar({ step = 0 }: { step?: number }) {
  const storeLinks = useStoreLinks();
  const { t: translate } = useTranslation('common');

  const { cart } = useSelection();

  return (
    <header className="store-bar">
      <Link
        data-press="text"
        href={[storeLinks.home, storeLinks.catalog, storeLinks.cart, storeLinks.delivery][step]}
        className="store-back"
      >
        {translate('backWithArrow')}
      </Link>
      <Link className="wordmark" href={storeLinks.home} aria-label={translate('homeLink')}>
        {translate('storeLabel')}
      </Link>
      {step ? (
        <span className="step-count">0{step} / 03</span>
      ) : (
        <Link data-press="utility" className="cart-link" href={storeLinks.cart}>
          {translate('cart') + '  '}
          {cart.units}
        </Link>
      )}
    </header>
  );
}
