import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  LANGUAGE_OPTIONS,
  type LanguageOption,
  type LocaleCode,
  type TranslationDictionary,
} from './types';
import { en } from './en';

const STORAGE_KEY = 'vanmool_locale';

const dictionaryCache = new Map<LocaleCode, TranslationDictionary>([['en', en]]);

const LOCALE_LOADERS: Record<
  Exclude<LocaleCode, 'en'>,
  () => Promise<TranslationDictionary>
> = {
  'zh-CN': () => import('./locales/zhCN').then((m) => m.zhCN),
  'zh-TW': () => import('./locales/zhTW').then((m) => m.zhTW),
  fr: () => import('./locales/fr').then((m) => m.fr),
  ru: () => import('./locales/ru').then((m) => m.ru),
  tr: () => import('./locales/tr').then((m) => m.tr),
  es: () => import('./locales/es').then((m) => m.es),
  ar: () => import('./locales/ar').then((m) => m.ar),
  de: () => import('./locales/de').then((m) => m.de),
  pt: () => import('./locales/pt').then((m) => m.pt),
  it: () => import('./locales/it').then((m) => m.it),
  ja: () => import('./locales/ja').then((m) => m.ja),
  ko: () => import('./locales/ko').then((m) => m.ko),
  nl: () => import('./locales/nl').then((m) => m.nl),
};

export async function loadLocaleDictionary(
  code: LocaleCode
): Promise<TranslationDictionary> {
  const cached = dictionaryCache.get(code);
  if (cached) return cached;
  if (code === 'en') return en;

  const loaded = await LOCALE_LOADERS[code]();
  dictionaryCache.set(code, loaded);
  return loaded;
}

function isSupportedLocale(value: string | null | undefined): value is LocaleCode {
  return LANGUAGE_OPTIONS.some((option) => option.code === value);
}

function readSavedLocale(): LocaleCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isSupportedLocale(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted browsing modes.
  }
  return 'en';
}

export interface I18nContextValue {
  locale: LocaleCode;
  language: LanguageOption;
  languages: readonly LanguageOption[];
  dir: 'ltr' | 'rtl';
  isLoadingLocale: boolean;
  t: TranslationDictionary;
  setLocale: (next: LocaleCode) => void;
}

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  // Always hydrate first in English ('en') so SSR HTML and initial client render match cleanly.
  const [locale, setLocaleState] = useState<LocaleCode>('en');
  const [activeDict, setActiveDict] = useState<TranslationDictionary>(en);
  const [isLoadingLocale, setIsLoadingLocale] = useState<boolean>(false);

  useEffect(() => {
    const saved = readSavedLocale();
    if (saved !== 'en') {
      setLocaleState(saved);
    }
  }, []);

  const language = useMemo(
    () => LANGUAGE_OPTIONS.find((item) => item.code === locale) ?? LANGUAGE_OPTIONS[0],
    [locale]
  );

  useEffect(() => {
    let cancelled = false;
    const cached = dictionaryCache.get(locale);
    if (cached) {
      setActiveDict(cached);
      setIsLoadingLocale(false);
      return;
    }

    setIsLoadingLocale(true);
    loadLocaleDictionary(locale)
      .then((dict) => {
        if (!cancelled) {
          setActiveDict(dict);
          setIsLoadingLocale(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setActiveDict(en);
          setIsLoadingLocale(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const setLocale = useCallback((next: LocaleCode) => {
    if (!isSupportedLocale(next)) return;
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.lang = language.code;
    root.dir = language.dir;
  }, [language]);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      language,
      languages: LANGUAGE_OPTIONS,
      dir: language.dir,
      isLoadingLocale,
      t: activeDict,
      setLocale,
    }),
    [locale, language, isLoadingLocale, activeDict, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
