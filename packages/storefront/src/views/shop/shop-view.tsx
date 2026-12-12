import { notFound } from 'next/navigation';
import { CatalogPage } from '@shop/storefront/views/shop/catalog-page';
import { Checkout } from '@shop/storefront/views/shop/checkout';
import links from '@shop/storefront/shared/locales/public-links.json';

import '@shop/storefront/runtime/shop.css';

export const shopViewParams = () =>
  Object.values(links.routes).map((route) => ({ view: route.slice(1) }));
type Props = { params: Promise<{ view: string }> };

export async function ShopView({ params }: Props) {
  const path = '/' + (await params).view;

  if (path === links.routes.catalog) {
    return <CatalogPage category="" />;
  }

  if (path === links.routes.cart) {
    return <Checkout step={1} />;
  }

  if (path === links.routes.delivery) {
    return <Checkout step={2} />;
  }

  if (path === links.routes.payment) {
    return <Checkout step={3} />;
  }

  notFound();
}
