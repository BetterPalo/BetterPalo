export const locales = {
  en: { name: 'English', short: 'EN', dateLocale: 'en-US' },
  fil: { name: 'Filipino', short: 'FIL', dateLocale: 'fil-PH' },
} as const;

export type Lang = keyof typeof locales;
export const defaultLang: Lang = 'en';
export const localeCodes = Object.keys(locales) as Lang[];
