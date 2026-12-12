'use client';

import dynamic from 'next/dynamic';
import { LazyInquiry } from '@shop/storefront/features/inquiry/lazy-inquiry';

const CollectionSelection = dynamic(
  () => import('./collection-selection').then((m) => m.CollectionSelection),
  { ssr: false },
);
const CommunityReelPlayer = dynamic(
  () => import('./community-reels').then((m) => m.CommunityReelPlayer),
  { ssr: false },
);

export function StoreOverlays({
  intent,
  onChange,
}: {
  intent: string;
  onChange: (next: string) => void;
}) {
  const close = () => onChange('');

  if (!intent) {
    return null;
  }

  if (intent.startsWith('reel:')) {
    return <CommunityReelPlayer key={intent} id={intent.slice(5)} onClose={close} />;
  }

  if (intent.startsWith('sizes:')) {
    return (
      <CollectionSelection
        footwear={intent === 'sizes:footwear'}
        onClose={close}
        onConsult={(lines) => onChange('inquire:' + lines.join(', '))}
      />
    );
  }

  return <LazyInquiry key={intent} intent={intent} onClose={close} />;
}
