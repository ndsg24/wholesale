import { productLabels, swatches } from './index';
import type { MessageKey } from '@shop/storefront/shared/i18n/resources';
import type { Product } from '@shop/commerce';
import type { DesignId } from '@shop/storefront/shared/designs/registry';
import type { PhotoName } from '@shop/storefront/shared/ui/atoms/design-photo';

const shoe = 'NK-ZAP-01';
const shirt = 'GAP-POL-02';
const denim = 'LEV-JEA-03';
const hoodie = 'ADI-HOO-04';
const shelves: Record<DesignId, readonly string[]> = {
  brutalist: [denim, hoodie, shoe, shirt],
  ecommerce: [shoe, hoodie, shirt, denim],
  minimalist: [shirt, shoe, hoodie, denim],
  modern: [shoe, denim, hoodie, shirt],
  lookbook: [denim, shirt, hoodie, shoe],
  wholesale: [shoe, shirt, denim, hoodie],
  'in-store': [hoodie, shoe, denim, shirt],
};

export function arrangeShelf(items: readonly Product[], design?: DesignId) {
  return design
    ? [...items].sort((a, b) => shelves[design].indexOf(a.sku) - shelves[design].indexOf(b.sku))
    : items;
}

export function productPhoto(sku: string, design: DesignId): PhotoName {
  if (sku === shoe) {
    return design === 'modern'
      ? 'catalog-shoe'
      : design === 'minimalist' || design === 'lookbook'
        ? 'shoes'
        : 'selection';
  }

  if (sku === hoodie) {
    return 'hoodie';
  }

  if (sku === denim) {
    return design === 'brutalist' || design === 'lookbook' ? 'jeans' : 'catalog-denim';
  }

  return 'catalog-shirt';
}

export function designColor(
  product: Product,
  design?: DesignId,
): { key: MessageKey | undefined; swatch: string } {
  if (design && design !== 'modern' && product.sku === shoe) {
    return { key: 'black', swatch: '#181818' };
  }

  return { key: productLabels.get(product.sku)?.color, swatch: swatches[product.color] };
}
