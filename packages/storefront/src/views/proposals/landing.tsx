'use client';

import { useRef, useState, type ComponentType } from 'react';
import { useProposalMotion } from './use-proposal-motion';
import { type SectionKind, type DesignId } from '@shop/storefront/shared/designs/registry';
import { StoreOverlays } from '@shop/storefront/widgets/editorial/store-overlays';
import { ProposalHeader } from './header';
import { EditorialSection, ProposalFooter } from './editorial-sections';

export function ProposalLanding({
  design,
  sections,
  Hero,
}: {
  design: DesignId;
  sections: readonly SectionKind[];
  Hero: ComponentType<{ onOpen: (intent: string) => void }>;
}) {
  const [intent, open] = useState('');
  const root = useRef<HTMLElement>(null);
  useProposalMotion(root, design);

  return (
    <>
      <ProposalHeader design={design} onOpen={open} />
      <main ref={root} className="proposal-landing">
        <Hero onOpen={open} />
        {sections.map((section) => (
          <EditorialSection key={section} section={section} design={design} onOpen={open} />
        ))}
      </main>
      <ProposalFooter onOpen={open} />
      <StoreOverlays intent={intent} onChange={open} />
    </>
  );
}
