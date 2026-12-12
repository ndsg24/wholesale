import type { ReactNode } from 'react';
import DocumentLayout, { metadata } from '@shop/storefront/runtime/layout';
import { DesignScope } from '@shop/storefront/shared/designs/scope';
import './design.css';

export { metadata };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocumentLayout>
      <DesignScope design="wholesale">{children}</DesignScope>
    </DocumentLayout>
  );
}
