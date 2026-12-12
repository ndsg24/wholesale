'use client';

import { ProposalLanding } from '@conce/storefront/views/proposals/landing';
import { Hero } from '../../widgets/editorial/hero';

export function Landing() {
  return (
    <ProposalLanding
      design="wholesale"
      sections={[
        'collections',
        'terms',
        'brands',
        'guide',
        'store',
        'community',
        'story',
        'suppliers',
      ]}
      Hero={Hero}
    />
  );
}
