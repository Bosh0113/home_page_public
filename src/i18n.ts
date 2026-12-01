import ui from './data/ui.json';

export const locales = ['en', 'zh', 'ja'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'en';

export const langMeta: Record<Lang, { label: string; htmlLang: string }> = {
  en: { label: 'English', htmlLang: 'en' },
  zh: { label: '中文', htmlLang: 'zh-CN' },
  ja: { label: '日本語', htmlLang: 'ja' },
};

export type Localized<T = string> = Record<Lang, T>;

/** Pick the current language's value from a { en, zh, ja } object. */
export function l<T>(value: Localized<T> | undefined, lang: Lang): T | undefined {
  if (!value) return undefined;
  return value[lang] ?? value[defaultLang];
}

export function t(lang: Lang) {
  return ui[lang];
}

/** getStaticPaths for pages under src/pages/[...lang]/ — English lives at the root. */
export function langPaths() {
  return locales.map((lang) => ({
    params: { lang: lang === defaultLang ? undefined : lang },
    props: { lang },
  }));
}

/** Build a site URL that respects the configured base path. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export type Page = '' | 'research' | 'publications' | 'activities';

export function pageUrl(lang: Lang, page: Page): string {
  const prefix = lang === defaultLang ? '' : `${lang}/`;
  return url(`${prefix}${page}${page ? '/' : ''}`);
}
