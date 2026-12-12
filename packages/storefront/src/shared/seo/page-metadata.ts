import type { Metadata } from 'next';

import { requestLanguage } from '../i18n/request-language';
import { loadDictionary } from '../i18n/resources';
import { languageAlternates, localizedUrl, siteOrigin, type PublicPage } from './site';

const openGraphLocales = { es: 'es_CL', en: 'en_US', pt: 'pt_BR' } as const;

export async function publicMetadata(page: PublicPage): Promise<Metadata> {
  const language = await requestLanguage();
  const { common } = await loadDictionary(language);
  const title = page === 'home' ? common.pageTitle : common.catalogTitle;
  const description = page === 'home' ? common.pageDescription : common.catalogDescription;
  const origin = siteOrigin();
  const url = origin && localizedUrl(origin, page, language);
  const image = origin && new URL('/design/campaign-1200.webp', origin).href;

  return {
    title,
    description,
    robots: { index: Boolean(origin), follow: true },
    alternates: origin
      ? { canonical: url, languages: languageAlternates(origin, page) }
      : undefined,
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      siteName: common.storeLabel,
      locale: openGraphLocales[language],
      images: image ? [{ url: image, alt: common.socialImageDescription }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      images: image ? [{ url: image, alt: common.socialImageDescription }] : undefined,
    },
  };
}

export async function checkoutMetadata(step: 'cart' | 'delivery' | 'payment'): Promise<Metadata> {
  const { common } = await loadDictionary(await requestLanguage());

  return {
    title: common[step] + ' · ' + common.storeLabel,
    robots: { index: false, follow: false },
  };
}
