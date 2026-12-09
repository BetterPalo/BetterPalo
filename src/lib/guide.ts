import { locales, type Lang } from '../i18n/locales';

/** "November 14, 2026" / "Nobyembre 14, 2026". YAML dates are UTC midnight. */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(locales[lang].dateLocale, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
}

/** "2026-11-14", for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** "0910-042-6565" → "tel:09100426565": keep the digits and a leading +. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/(?!^\+)\D/g, '')}`;
}
