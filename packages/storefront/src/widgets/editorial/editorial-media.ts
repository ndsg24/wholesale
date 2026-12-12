import type { PhotoName } from '@shop/storefront/shared/ui/atoms/design-photo';

interface EditorialItem {
  id: string;
  photo: PhotoName;
  instagramId?: string;
}

export const editorialMedia: readonly EditorialItem[] = [
  { id: 'denim', photo: 'jeans' },
  { id: 'footwear', photo: 'shoes' },
  { id: 'layers', photo: 'hoodie' },
  { id: 'palette', photo: 'rail' },
  { id: 'silhouette', photo: 'outfit' },
];
