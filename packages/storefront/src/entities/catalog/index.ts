import type { CatalogRepository, Product } from '@shop/commerce';

import catalogValues from './catalog-values.json';
import type { MessageKey } from '@shop/storefront/shared/i18n/resources';

const inventory = [
  {
    sku: 'NK-ZAP-01',
    name: 'sneakers',
    brand: 'Nike',
    category: 'footwear',
    sizes: ['38', '39', '40', '41'],
    color: 'red',
    stock: 12,
    price: 34990,
    image: '/design/reference-photo-2d7454b9f7729d31.png',
  },
  {
    sku: 'GAP-POL-02',
    name: 'basicShirt',
    brand: 'GAP',
    category: 'clothing',
    sizes: ['S', 'M', 'L'],
    color: 'white',
    stock: 24,
    price: 9990,
    previousPrice: 14990,
    image: '/design/reference-photo1-a4c717d91018c5ec.png',
  },
  {
    sku: 'LEV-JEA-03',
    name: 'straightJeans',
    brand: 'Levi’s',
    category: 'clothing',
    sizes: ['30', '32', '34', '36'],
    color: 'blue',
    stock: 8,
    price: 24990,
    image: '/design/reference-photo2-ed0d2a471fecd1cf.png',
  },
  {
    sku: 'ADI-HOO-04',
    name: 'hoodie',
    brand: 'adidas',
    category: 'clothing',
    sizes: ['M', 'L', 'XL'],
    color: 'gray',
    stock: 16,
    price: 19990,
    image: '/design/reference-photo3-a0985bfeba286626.png',
  },
] as const satisfies readonly (Product & {
  name: MessageKey;
  color: MessageKey;
  category: MessageKey;
})[];

export const categoryValues = {
  clothing: catalogValues.clothing,
  footwear: catalogValues.footwear,
};

export const products: readonly Product[] = inventory.map((item) => ({
  ...item,
  name: catalogValues[item.name],
  category: categoryValues[item.category],
  color: catalogValues[item.color],
}));

export const productLabels = new Map<string, { name: MessageKey; color: MessageKey }>(
  inventory.map(({ sku, name, color }) => [sku, { name, color }]),
);

const panoramicPhotos: Readonly<Record<string, string>> = {
  '/design/reference-photo-2d7454b9f7729d31.png': 'catalog-shoe',
  '/design/reference-photo1-a4c717d91018c5ec.png': 'catalog-shirt',
  '/design/reference-photo2-ed0d2a471fecd1cf.png': 'catalog-denim',
  '/design/reference-photo3-a0985bfeba286626.png': 'catalog-hoodie',
};

export function catalogPhotoSrcSet(image: string) {
  const file = panoramicPhotos[image];

  if (file) {
    return [400, 800]
      .map((width) => `/design/panoramic/${file}-${width}.webp ${width}w`)
      .join(', ');
  }
}

export const sampleCatalog: CatalogRepository = { list: async () => products };

export const swatches: Record<string, string> = {
  [catalogValues.red]: 'var(--outlet-red)',
  [catalogValues.white]: '#fff',
  [catalogValues.blue]: '#2f4c72',
  [catalogValues.gray]: '#88898b',
};
