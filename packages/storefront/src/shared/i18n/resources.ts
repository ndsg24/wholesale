import type dictionary from '../locales/es.json';

import { pagesBase } from './static-language';

export const languages = ['es', 'en', 'pt'] as const;

export type Language = (typeof languages)[number];

export type LocaleResources = typeof dictionary;

export type MessageKey = keyof LocaleResources['common'];

export const documentLanguages = { es: 'es-CL', en: 'en', pt: 'pt-BR' } as const;

export const languageCookie = 'wholesale.language';

export const preferenceKey = 'wholesale.preferences';

export function isLanguage(value: unknown): value is Language {
  return languages.some((language) => language === value);
}

const loaders = {
  es: () => import('../locales/es.json'),
  en: () => import('../locales/en.json'),
  pt: () => import('../locales/pt.json'),
} satisfies Record<Language, () => Promise<{ default: LocaleResources }>>;

const dictionaries = new Map<Language, Promise<LocaleResources>>();

export function dictionaryPath(language: Language) {
  return pagesBase + '/dictionaries/' + language + (pagesBase ? '.json' : '');
}

async function readDictionary(language: Language): Promise<LocaleResources> {
  if (typeof window === 'undefined') {
    return (await loaders[language]()).default;
  }

  const response = await fetch(dictionaryPath(language));

  if (!response.ok) {
    throw new Error('Unable to load the selected language.');
  }

  return response.json();
}

export function loadDictionary(language: Language): Promise<LocaleResources> {
  const cached = dictionaries.get(language);

  if (cached) {
    return cached;
  }

  const request = readDictionary(language).catch((error: unknown) => {
    dictionaries.delete(language);
    throw error;
  });

  dictionaries.set(language, request);

  return request;
}

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: LocaleResources;
  }
}
