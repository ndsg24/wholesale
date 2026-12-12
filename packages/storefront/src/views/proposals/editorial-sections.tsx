'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { type DesignId, type SectionKind } from '@conce/storefront/shared/designs/registry';
import { useStoreLinks } from '@conce/storefront/shared/designs/scope';
import { reelIds } from '@conce/storefront/widgets/editorial/reel-ids';
import { BrandDisplay } from './brand-display';
import { RetailLines } from './retail-lines';
import { Photo } from '@conce/storefront/shared/ui/atoms/design-photo';
import { StoreMap, directionsUrl } from '@conce/storefront/shared/ui/molecules/store-map';

const reels = [
  '/design/reel-dwrr-pwk-awvo-9a4d523151b73efb-480.webp',
  '/design/panoramic/print-shoes-480.webp',
  '/design/reel-dxwy-pc-ixn3g-d8d67fa6da9cacda-480.webp',
  '/design/panoramic/rail-480.webp',
  '/design/reel-dy-gpbcdt-b60a8adbd9bf77aa-480.webp',
];
const social = [
  ['Instagram', 'https://instagram.com/conce.outlet'],
  ['TikTok', 'https://tiktok.com/@conceoutlet'],
  ['Facebook', 'https://facebook.com/conceoutlet'],
] as const;
type Props = { design: DesignId; onOpen: (intent: string) => void };

function Community({ onOpen }: Pick<Props, 'onOpen'>) {
  const { t } = useTranslation('artwork');
  const { t: reel } = useTranslation('reels');

  return (
    <div className="community-spread">
      <div>
        <small className="eyebrow">@conce.outlet</small>
        <h2>+300.000</h2>
        <p>{t('communityCount')}</p>
        <div className="social-links">
          {social.map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer">
              {name} ↗
            </a>
          ))}
        </div>
      </div>
      <div className="reel-wall">
        {reelIds.map((id, i) => (
          <button
            key={id}
            aria-label={reel('play') + ' ' + (i + 1)}
            onClick={() => onOpen('reel:' + id)}
          >
            <Image unoptimized width={480} height={640} src={reels[i]} loading="lazy" alt="" />
            <span aria-hidden="true">▶</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function EditorialSection({ section, design, onOpen }: Props & { section: SectionKind }) {
  const { t } = useTranslation('directions');
  const { t: art } = useTranslation('artwork');
  const { t: common } = useTranslation('common');
  const { t: sel } = useTranslation('selection');
  const links = useStoreLinks();

  function content() {
    switch (section) {
      case 'brands':
        return <BrandDisplay design={design} onOpen={onOpen} />;
      case 'collections':
        return <RetailLines design={design} onOpen={onOpen} />;
      case 'community':
        return <Community onOpen={onOpen} />;
      case 'guide':
        return (
          <div className="buy-guide">
            <header>
              <h2>{common('purchaseGuide')}</h2>
              <button className="proposal-button" onClick={() => onOpen('wholesale')}>
                {art('startOrder')}
              </button>
            </header>
            <ol>
              {(['chooseStyles', 'confirmStock', 'collectOrder'] as const).map((key) => (
                <li key={key}>{art(key)}</li>
              ))}
            </ol>
          </div>
        );
      case 'story':
        return (
          <div className="story-spread">
            <Photo name="founder" sizes="(max-width:700px) 95vw, 42vw" alt={art('founder')} />
            <div>
              <small className="eyebrow">{art('storyEyebrow')}</small>
              <h2>{t(`${design}.story`)}</h2>
              <b>{art('founder')}</b>
              <p>{art('founderHistory')}</p>
              <p>{art('storeHistory')}</p>
              <a className="editorial-link" href={directionsUrl}>
                {art('visitStore')} ↗
              </a>
            </div>
          </div>
        );
      case 'store':
        return (
          <div className="location-spread">
            <div>
              <small className="eyebrow">{art('pickupLocation')}</small>
              <h2>Lincoyán 877</h2>
              <p>
                {art('openingHours')}
                <br />
                {art('holidays')}
              </p>
              <div className="cover-actions">
                <a className="proposal-button" href={directionsUrl}>
                  {art('directions')}
                </a>
                <button className="editorial-link" onClick={() => onOpen('whatsapp')}>
                  WhatsApp ↗
                </button>
              </div>
            </div>
            <StoreMap />
          </div>
        );
      case 'questions':
        return (
          <div className="question-list">
            <h2>{art('beforeBuying')}</h2>
            {(
              [
                ['minimumQuestion', 'minimumAnswer'],
                ['sizesQuestion', 'sizesAnswer'],
                ['deliveryQuestion', 'deliveryAnswer'],
              ] as const
            ).map(([q, a]) => (
              <details key={q}>
                <summary>{art(q)}</summary>
                <p>{art(a)}</p>
              </details>
            ))}
          </div>
        );
      case 'assistant':
        return (
          <div className="intent-panel">
            <div>
              <small className="eyebrow">{common('wholesaleOrder')}</small>
              <h2>{t('assistant')}</h2>
            </div>
            <div>
              <strong>{t('intent')}</strong>
              <div className="cover-actions">
                {(['footwear', 'clothing', 'underwear'] as const).map((key) => (
                  <button
                    key={key}
                    className="proposal-button"
                    onClick={() =>
                      onOpen(key === 'underwear' ? 'inquire:' + common(key) : 'sizes:' + key)
                    }
                  >
                    {common(key)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      case 'terms':
        return (
          <div className="purchase-terms">
            <strong>06</strong>
            <div>
              <small className="eyebrow">{t('quantity')}</small>
              <h2>{t('wholesaleGoods')}</h2>
              <p>
                {sel('minimum')} {sel('delivery')}
              </p>
              <button className="editorial-link" onClick={() => onOpen('wholesale')}>
                {art('startOrder')} ↗
              </button>
            </div>
          </div>
        );
      case 'list':
        return (
          <div className="service-band">
            <h2>{t('ready')}</h2>
            <Link className="proposal-button" href={links.cart}>
              {t('list')} →
            </Link>
          </div>
        );
      case 'suppliers':
        return (
          <div className="service-band">
            <div>
              <small className="eyebrow">{common('suppliers')}</small>
              <h2>{t(`${design}.suppliers`)}</h2>
              <p>{t('stockHelp')}</p>
            </div>
            <button className="proposal-button" onClick={() => onOpen('supplier')}>
              {art('offerStock')} ↗
            </button>
          </div>
        );
    }
  }

  return (
    <section id={section} className={'proposal-section section-' + section}>
      <div className="section-inner">{content()}</div>
    </section>
  );
}

export function ProposalFooter({ onOpen }: Pick<Props, 'onOpen'>) {
  const { t } = useTranslation('artwork');

  return (
    <footer className="proposal-footer">
      <div>
        <strong className="proposal-wordmark">CONCE.OUTLET</strong>
        <button onClick={() => onOpen('quick')}>{t('footerInquiry')} ↗</button>
      </div>
      <div>
        <a href={directionsUrl}>{t('footerAddress')} ↗</a>
        <p>{t('footerHours')}</p>
      </div>
      <div>
        {social.map(([name, url]) => (
          <a key={name} href={url}>
            {name} ↗
          </a>
        ))}
        <button onClick={() => onOpen('privacy')}>{t('footerPrivacy')}</button>
      </div>
    </footer>
  );
}
