import type { Lang } from '../i18n/ui';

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

const locales: Record<Lang, string> = { en: 'en-US', fil: 'fil-PH' };

/** "November 14, 2026" / "Nobyembre 14, 2026". YAML dates are UTC midnight. */
export function formatDate(date: Date, lang: Lang): string {
  return new Intl.DateTimeFormat(locales[lang], { dateStyle: 'long', timeZone: 'UTC' }).format(
    date,
  );
}

/** "2026-11-14", for <time datetime>. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Items grouped by office, offices A–Z; each group keeps the input order. */
export function groupByOffice<T extends { office: string | null }>(items: T[]): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = item.office ?? '';
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b));
}

/** "0910-042-6565" → "tel:09100426565": keep the digits and a leading +. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/(?!^\+)\D/g, '')}`;
}
