'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { type DesignId } from '@shop/storefront/shared/designs/registry';
import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import { usePreferences } from '@shop/storefront/features/preferences';
import {
  languageRoot,
  pagesBase,
  storefrontZone,
} from '@shop/storefront/shared/i18n/static-language';
import { HeaderTools } from './header-tools';

export function ProposalHeader({
  design,
  onOpen,
}: {
  design: DesignId;
  onOpen: (intent: string) => void;
}) {
  const links = useStoreLinks();
  const { t } = useTranslation('navigation');
  const { t: copy } = useTranslation('directions');
  const { language } = usePreferences();

  return (
    <header className="proposal-header">
      <div>
        <Link className="proposal-wordmark" href={links.home} aria-label={t('home')}>
          {t('home')}
        </Link>
        {design === 'ecommerce' && (
          <form
            className="header-search"
            role="search"
            action={
              (pagesBase ? languageRoot(language) : '') + storefrontZone + links.catalog + '/'
            }
          >
            <input
              name="q"
              type="search"
              aria-label={copy('search')}
              placeholder={copy('search')}
            />
          </form>
        )}
        {design === 'in-store' && (
          <a className="header-location" href="#store">
            {copy('pickup')}
          </a>
        )}
        {design === 'wholesale' && <small className="header-business">B2B</small>}
        <nav className="proposal-navigation" aria-label={t('primaryNavigation')}>
          <Link href={links.catalog}>{t('catalog')}</Link>
          {design !== 'in-store' && <a href="#brands">{t('brands')}</a>}
          {design === 'minimalist' ? (
            <>
              <a href="#story">{t('story')}</a>
              <a href="#guide">{t('purchaseGuide')}</a>
            </>
          ) : design === 'wholesale' ? (
            <Link href={links.cart}>{copy('list')}</Link>
          ) : (
            design !== 'ecommerce' && <a href="#community">{t('community')}</a>
          )}
          {design === 'in-store' ? (
            <button onClick={() => onOpen('whatsapp')}>WhatsApp</button>
          ) : (
            design !== 'minimalist' && (
              <button className="nav-order" onClick={() => onOpen('wholesale')}>
                {copy('supply')}
              </button>
            )
          )}
        </nav>
        <HeaderTools />
      </div>
    </header>
  );
}
