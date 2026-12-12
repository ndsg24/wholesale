import type { Metadata } from 'next';
import { loadDictionary } from '../i18n/resources';
import { requestLanguage } from '../i18n/request-language';
import links from '../locales/public-links.json';
import { isDesign } from './registry';

export async function designMetadata(id?: string, view?: string): Promise<Metadata> {
  const { directions, common } = await loadDictionary(await requestLanguage());
  let title = directions.gallery;

  if (id && isDesign(id)) {
    const step = (['cart', 'delivery', 'payment'] as const).find(
      (key) => links.routes[key] === '/' + view,
    );
    const label = step
      ? common[step]
      : view
        ? directions[id].catalog
        : directions[id].first + ' ' + directions[id].last;
    title = directions[id].name + ' · ' + label;
  }

  return {
    title: title + ' · ' + common.storeLabel,
    description: common.pageDescription,
    robots: { index: false, follow: true },
  };
}
