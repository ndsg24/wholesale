import { notFound } from 'next/navigation';
import { CatalogPage } from '@shop/storefront/views/shop/catalog-page';
import links from '@shop/storefront/shared/locales/public-links.json';

import '@shop/storefront/runtime/shop.css';

export const categoryViewParams = () =>
  ['clothing', 'footwear'].map((category) => ({ view: links.routes.catalog.slice(1), category }));
type Props = { params: Promise<{ view: string; category: string }> };

export async function CategoryView({ params }: Props) {
  const { view, category } = await params;

  if ('/' + view !== links.routes.catalog || (category !== 'clothing' && category !== 'footwear')) {
    notFound();
  }

  return <CatalogPage category={category} />;
}
