import { ShopView, shopViewParams } from '@shop/storefront/views/shop/shop-view';
import { designMetadata } from '@shop/storefront/shared/designs/metadata';

export const dynamicParams = false;

export const generateStaticParams = shopViewParams;

export async function generateMetadata({ params }: { params: Promise<{ view: string }> }) {
  return designMetadata('wholesale', (await params).view);
}

export default ShopView;
