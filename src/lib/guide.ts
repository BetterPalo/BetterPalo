import { locales, type Lang } from '../i18n/locales';

/** "225–227" → 225. The schema guarantees the string starts with digits. */
export function firstSourcePage(pages: string): number {
  const match = pages.trim().match(/^\d+/);
  if (!match) throw new Error(`source_pages "${pages}" does not start with a page number`);
  return Number(match[0]);
}

/** True for one page ("225"), false for a range or a list. Picks "p." or "pp.". */
export function isSinglePage(pages: string): boolean {
  return /^\d+$/.test(pages.trim());
}

/** The source link: the PDF opened at the first page when pages are recorded. */
export function sourceHref(source: string, pages: string | null): string {
  if (pages === null) return source;
  return `${source.split('#')[0]}#page=${firstSourcePage(pages)}`;
}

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
