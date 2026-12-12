'use client';

import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import { type DesignId, type SectionKind } from '@shop/storefront/shared/designs/registry';
import { useStoreLinks } from '@shop/storefront/shared/designs/scope';
import { editorialMedia } from '@shop/storefront/widgets/editorial/editorial-media';
import { BrandDisplay } from './brand-display';
import { RetailLines } from './retail-lines';
import { Photo } from '@shop/storefront/shared/ui/atoms/design-photo';
import { StoreMap } from '@shop/storefront/shared/ui/molecules/store-map';

type Props = { design: DesignId; onOpen: (intent: string) => void };

function Community({ onOpen }: Pick<Props, 'onOpen'>) {
  const { t } = useTranslation('artwork');
  const { t: reel } = useTranslation('reels');

  return (
    <div className="community-spread">
      <div>
        <h2>{t('joinCommunity')}</h2>
        <p>{t('communityCount')}</p>
      </div>
      <div className="reel-wall">
        {editorialMedia.map(({ id, photo, instagramId }, i) => (
          <button
            key={id}
            aria-label={reel(instagramId ? 'play' : 'photo') + ' ' + (i + 1)}
            onClick={() => onOpen('reel:' + id)}
          >
            <Photo name={photo} sizes="(max-width: 700px) 40vw, 20vw" />
            <span aria-hidden="true">{instagramId ? '▶' : '↗'}</span>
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
            <Photo name="rail" sizes="(max-width:700px) 95vw, 42vw" alt="" />
            <div>
              <small className="eyebrow">{art('storyEyebrow')}</small>
              <h2>{t(`${design}.story`)}</h2>
              <b>{art('founder')}</b>
              <p>{art('founderHistory')}</p>
              <p>{art('storeHistory')}</p>
              <Link className="editorial-link" href={links.catalog}>
                {art('visitStore')} ↗
              </Link>
            </div>
          </div>
        );
      case 'store':
        return (
          <div className="location-spread">
            <div>
              <small className="eyebrow">{art('pickupLocation')}</small>
              <h2>{common('visitStoreSection')}</h2>
              <p>
                {art('openingHours')}
                <br />
                {art('holidays')}
              </p>
              <div className="cover-actions">
                <button className="proposal-button" onClick={() => onOpen('quick')}>
                  {art('directions')}
                </button>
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
        <strong>{t('footerBrand')}</strong>
        <button onClick={() => onOpen('quick')}>{t('footerInquiry')} ↗</button>
      </div>
      <div>
        <span>{t('footerAddress')}</span>
        <p>{t('footerHours')}</p>
      </div>
      <div>
        <button onClick={() => onOpen('privacy')}>{t('footerPrivacy')}</button>
      </div>
    </footer>
  );
}
