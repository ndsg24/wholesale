import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Dialog } from '@shop/storefront/shared/ui/dialog';
import { editorialMedia } from './editorial-media';
import { Photo } from '@shop/storefront/shared/ui/atoms/design-photo';
import './community-reels.css';

export function CommunityReelPlayer({ id, onClose }: { id: string; onClose(): void }) {
  const { t } = useTranslation('reels');
  const index = editorialMedia.findIndex((item) => item.id === id);
  const item = editorialMedia[index];
  const clip = item?.instagramId;
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'delayed'>('loading');
  useEffect(() => {
    if (!clip || status !== 'loading') {
      return;
    }

    const timer = setTimeout(() => setStatus('delayed'), 12000);

    return () => clearTimeout(timer);
  }, [clip, status, attempt]);

  if (!item) {
    return null;
  }

  const title = `${t(clip ? 'reel' : 'photo')} ${index + 1} ${t('of')} ${editorialMedia.length}`;

  return (
    <Dialog label={title} onClose={onClose}>
      <div className="community-player">
        <header>
          <h2>{title}</h2>
          <button type="button" onClick={onClose}>
            {t('close')} <span aria-hidden="true">×</span>
          </button>
        </header>
        <div className="community-player-body">
          {clip ? (
            <iframe
              key={attempt}
              title={title}
              src={`https://www.instagram.com/reel/${clip}/embed/`}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setStatus('ready')}
              onError={() => setStatus('delayed')}
            />
          ) : (
            <Photo name={item.photo} sizes="(max-width: 700px) 92vw, 452px" />
          )}
          {clip && status !== 'ready' && (
            <div className="community-player-status">
              <p role="status">{status === 'loading' ? t('loading') : t('unavailable')}</p>
              {status === 'delayed' && (
                <button
                  className="primary"
                  type="button"
                  onClick={() => {
                    setStatus('loading');
                    setAttempt((value) => value + 1);
                  }}
                >
                  {t('retry')}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Dialog>
  );
}
