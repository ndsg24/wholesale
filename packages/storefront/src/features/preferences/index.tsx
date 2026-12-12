'use client';

import { useRouter } from 'next/navigation';
import {
  createContext,
  useContext,
  useDeferredValue,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

import { TranslationProvider } from '@shop/storefront/shared/i18n/provider';
import {
  isLanguage,
  languageCookie,
  preferenceKey,
  type Language,
} from '@shop/storefront/shared/i18n/resources';

import { pagesBase, switchStaticLanguage } from '@shop/storefront/shared/i18n/static-language';

const PreferenceContext = createContext<{
  dark: boolean;
  language: Language;
  toggle: () => void;
  choose: (language: Language) => void;
}>({ dark: false, language: 'es', toggle: () => {}, choose: () => {} });

let unsavedPreference: string | undefined;

const subscribe = (fn: () => void) => {
  window.addEventListener('wholesale-preferences', fn);
  window.addEventListener('storage', fn);

  return () => {
    window.removeEventListener('wholesale-preferences', fn);
    window.removeEventListener('storage', fn);
  };
};

const values = (initialLanguage: Language) => {
  if (unsavedPreference) {
    return unsavedPreference;
  }

  try {
    return localStorage.getItem(preferenceKey) || 'light:' + initialLanguage;
  } catch {
    return 'light:' + initialLanguage;
  }
};

export function Preferences({
  children,
  initialLanguage,
}: {
  children: ReactNode;
  initialLanguage: Language;
}) {
  const router = useRouter();
  const preference = useSyncExternalStore(
    subscribe,
    () => values(initialLanguage),
    () => 'light:' + initialLanguage,
  );
  const raw = useDeferredValue(preference);
  const [theme, lang] = raw.split(':');
  const dark = theme === 'dark';
  const language = !pagesBase && isLanguage(lang) ? lang : initialLanguage;

  const save = (nextTheme: string, nextLanguage: Language) => {
    const preference = nextTheme + ':' + nextLanguage;

    try {
      localStorage.setItem(preferenceKey, preference);
      unsavedPreference = undefined;
    } catch {
      unsavedPreference = preference;
    }

    if (!pagesBase) {
      document.cookie =
        languageCookie + '=' + nextLanguage + '; Path=/; Max-Age=31536000; SameSite=Lax';
    }

    window.dispatchEvent(new Event('wholesale-preferences'));
  };

  return (
    <PreferenceContext.Provider
      value={{
        dark,
        language,
        toggle: () => save(dark ? 'light' : 'dark', language),
        choose: (nextLanguage) => {
          save(theme, nextLanguage);
          const url = new URL(window.location.href);

          if (pagesBase) {
            if (nextLanguage !== language) {
              window.location.assign(switchStaticLanguage(language, nextLanguage, url));
            }

            return;
          }

          if (nextLanguage === 'es') {
            url.searchParams.delete('lang');
          } else {
            url.searchParams.set('lang', nextLanguage);
          }

          window.history.replaceState(null, '', url);
          router.refresh();
        },
      }}
    >
      <TranslationProvider language={language}>
        <div data-theme={dark ? 'dark' : 'light'}>{children}</div>
      </TranslationProvider>
    </PreferenceContext.Provider>
  );
}

export const usePreferences = () => useContext(PreferenceContext);
