/* eslint-disable @next/next/no-head-element -- Shared App Router root layout for all eight applications. */
import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { Preferences } from '@shop/storefront/features/preferences';
import {
  dictionaryPath,
  documentLanguages,
  languageCookie,
  languages,
  preferenceKey,
  loadDictionary,
  type Language,
} from '@shop/storefront/shared/i18n/resources';
import { requestLanguage } from '@shop/storefront/shared/i18n/request-language';
import { pagesBase } from '@shop/storefront/shared/i18n/static-language';
import { StaticLanguageLinks } from '@shop/storefront/shared/i18n/static-language-links';
import '@fontsource-variable/roboto-flex/wght.css';
import './globals.css';
import '@shop/storefront/shared/ui/press-controls.css';
import { RouteFeedback } from './route-feedback';

export const metadata: Metadata = pagesBase ? { robots: { index: false, follow: false } } : {};

// Older visits stored the language only in local storage. Sync it before hydration
// so the server and browser agree without downloading the default dictionary first.
function prepareLanguage(language: Language) {
  return `(() => { try {
    const stored = localStorage.getItem(${JSON.stringify(preferenceKey)});
    const saved = stored?.split(':')[1];
    const explicit = new URL(location.href).searchParams.get('lang');
    if (explicit === ${JSON.stringify(language)}) {
      localStorage.setItem(${JSON.stringify(preferenceKey)}, (stored?.split(':')[0] || 'light') + ':' + explicit);
    } else if (${JSON.stringify(languages)}.includes(saved) && saved !== ${JSON.stringify(language)}) {
      const cookie = ${JSON.stringify(languageCookie + '=')} + saved;
      document.cookie = cookie + '; Path=/; Max-Age=31536000; SameSite=Lax';
      if (document.cookie.split('; ').includes(cookie)) { location.reload(); return; }
    }
  } catch {}
    const preload = document.createElement('link');
    preload.rel = 'preload';
    preload.as = 'fetch';
    preload.crossOrigin = 'anonymous';
    preload.href = ${JSON.stringify(dictionaryPath(language))};
    document.head.append(preload);
  })()`;
}

export default async function Layout({ children }: { children: ReactNode }) {
  const language = await requestLanguage();

  return (
    <html lang={documentLanguages[language]} data-scroll-behavior="smooth">
      <head>
        <noscript>
          <style>{'.route-loader[open] { display: none !important; }'}</style>
        </noscript>
        {pagesBase ? (
          <link rel="preload" as="fetch" crossOrigin="anonymous" href={dictionaryPath(language)} />
        ) : (
          <script dangerouslySetInnerHTML={{ __html: prepareLanguage(language) }} />
        )}
      </head>
      <body>
        {pagesBase && (
          <StaticLanguageLinks label={(await loadDictionary(language)).navigation.language} />
        )}
        <Preferences initialLanguage={language}>
          <RouteFeedback />
          {children}
        </Preferences>
      </body>
    </html>
  );
}
