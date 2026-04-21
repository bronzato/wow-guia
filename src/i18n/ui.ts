import pt from './pt.json';
import en from './en.json';

export const languages = { pt: 'Português', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'pt';

const dict: Record<Lang, Record<string, string>> = { pt, en };

export function t(key: string, lang: Lang = defaultLang): string {
  return dict[lang][key] ?? dict[defaultLang][key] ?? key;
}

export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg === 'en') return 'en';
  return 'pt';
}

export const guidesBase: Record<Lang, string> = {
  pt: '/pt/guias',
  en: '/en/guides',
};

export const searchPath: Record<Lang, string> = {
  pt: '/pt/buscar',
  en: '/en/search',
};
