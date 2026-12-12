'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import {
  CoverTitle,
  CoverPhoto,
  CollectionIndex,
  type OpenAction,
} from '@conce/storefront/shared/ui/molecules/proposal-cover';
import { useStoreLinks } from '@conce/storefront/shared/designs/scope';

export function Hero({ onOpen }: { onOpen: OpenAction }) {
  const links = useStoreLinks();
  const { t: t } = useTranslation('directions');
  const { t: art } = useTranslation('artwork');
  const { t: select } = useTranslation('selection');

  return (
    <section className="proposal-hero dispatch-cover">
      <CoverPhoto design="wholesale" />
      <div className="dispatch-paper">
        <small className="eyebrow">{t('supply')}</small>
        <i className="barcode" aria-hidden="true" />
        <CoverTitle design="wholesale" />
        <p>
          {select('minimum')}
          <br />
          {select('delivery')}
        </p>
        <div className="wide-index">
          <CollectionIndex onOpen={onOpen} />
        </div>
        <div className="cover-actions">
          <button className="proposal-button" onClick={() => onOpen('wholesale')}>
            {art('startOrder')} ↗
          </button>
          <Link href={links.catalog}>{art('viewCatalog')}</Link>
        </div>
      </div>
    </section>
  );
}
