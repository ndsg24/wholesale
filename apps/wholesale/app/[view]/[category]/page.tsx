import { CategoryView, categoryViewParams } from '@shop/storefront/views/shop/category-view';
import { designMetadata } from '@shop/storefront/shared/designs/metadata';

export const dynamicParams = false;

export const generateStaticParams = categoryViewParams;

export async function generateMetadata({ params }: { params: Promise<{ view: string }> }) {
  return designMetadata('wholesale', (await params).view);
}

export default CategoryView;
