'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  languageRoot,
  pagesBase,
  storefrontZone,
} from '@conce/storefront/shared/i18n/static-language';
import { useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelection } from '@conce/storefront/features/checkout';
import { usePreferences } from '@conce/storefront/features/preferences';
import { useStoreLinks } from '@conce/storefront/shared/designs/scope';
import { languages } from '@conce/storefront/shared/i18n/resources';
import names from '@conce/storefront/shared/locales/language-names.json';

export function HeaderTools() {
  const links = useStoreLinks();
  const path = usePathname() || links.home;
  const { t } = useTranslation('navigation');
  const { t: copy } = useTranslation('directions');
  const { dark, toggle, choose, language } = usePreferences();
  const { cart } = useSelection();
  const tools = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      const node = tools.current;

      if (node && !node.contains(event.target as Node)) {
        node.querySelector('details[open]')?.removeAttribute('open');
      }
    }

    document.addEventListener('pointerdown', outside);

    return () => document.removeEventListener('pointerdown', outside);
  }, []);

  return (
    <div
      className="proposal-tools"
      ref={tools}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          const active = tools.current?.querySelector<HTMLDetailsElement>('details[open]');

          if (active) {
            active.open = false;
            active.querySelector('summary')?.focus();
          }
        }
      }}
    >
      <details className="proposal-language" name="store-utilities">
        <summary aria-label={t('language')}>{language.toUpperCase()} ⌄</summary>
        <div className="language-options">
          {languages.map((code) => (
            <a
              href={
                pagesBase
                  ? languageRoot(code) + storefrontZone + path
                  : storefrontZone + path + '?lang=' + code
              }
              key={code}
              lang={code}
              aria-current={language === code ? 'true' : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
                  return;
                }

                e.preventDefault();
                e.currentTarget.closest('details')?.removeAttribute('open');
                choose(code);
              }}
            >
              {names[code]}
            </a>
          ))}
        </div>
      </details>
      <button aria-label={copy('appearance')} aria-pressed={dark} onClick={toggle}>
        ◐
      </button>
      <Link href={links.cart} aria-label={t('cart') + ' (' + cart.units + ')'}>
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path d="M3 4h2l2 12h12l2-9H6" />
          <circle cx="9" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
        {cart.units > 0 && <sup>{cart.units}</sup>}
      </Link>
      <details className="proposal-menu" name="store-utilities">
        <summary aria-label={t('menu')}>
          <i />
          <i />
        </summary>
        <nav
          aria-label={t('menu')}
          onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}
        >
          <Link href={links.catalog}>{t('catalog')}</Link>
          <a href="#brands">{t('brands')}</a>
          <a href="#story">{t('story')}</a>
          <a href="#community">{t('community')}</a>
          <a href="#store">{t('visitStore')}</a>
        </nav>
      </details>
    </div>
  );
}
