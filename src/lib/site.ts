/**
 * Fixed links for the site chrome (notice, header, footer).
 * URLs live in `src/config/lgu.ts` (and `docs/data-sources.md`); change them together.
 */
import type { Key } from '../i18n/ui';
import { lgu } from '../config/lgu';

export const REPO_URL = lgu.repoUrl;
export const REPORT_URL = `${REPO_URL}/issues/new?template=data-correction.yml`;
/**
 * The data-correction form with the page filled in (#94). GitHub prefills issue
 * form fields from query params named by field id. Only page facts go in; the
 * resident still writes the report and chooses what to send.
 */
export function reportUrlFor(page: { title: string; url: string; source?: string }): string {
  const url = new URL(REPORT_URL);
  url.searchParams.set('title', `[data] ${page.title}`);
  url.searchParams.set('page', `${page.title}: ${page.url}`);
  if (page.source) url.searchParams.set('source', page.source);
  return url.href;
}

export const BUG_REPORT_URL = `${REPO_URL}/issues/new?template=bug-report.yml`;
export const CONTRIBUTING_URL = `${REPO_URL}/blob/main/CONTRIBUTING.md`;
export const BETTERGOV_URL = 'https://bettergov.ph';

/** English path of the search page; the Find button shows once it exists. */
export const SEARCH_PATH = '/search/';

export interface NavItem {
  /** English path. The Filipino path is derived with `localizedPath`. */
  path: string;
  key: Key;
}

/** Header and footer navigation. Items whose page does not exist are hidden. */
export const navItems: readonly NavItem[] = [
  { path: '/services/', key: 'nav.services' },
  { path: '/tourism/', key: 'nav.tourism' },
  { path: '/offices/', key: 'nav.offices' },
  { path: '/about/', key: 'nav.about' },
  { path: '/sitemap/', key: 'nav.sitemap' },
];

export interface ExternalLink {
  href: string;
  key: Key;
  /** One line saying what the source is for. */
  noteKey: Key;
}

export const officialLinks: readonly ExternalLink[] = [
  {
    key: 'footer.official.charter',
    noteKey: 'sources.note.charter',
    href: lgu.charter.url,
  },
  {
    key: 'footer.official.lgu',
    noteKey: 'sources.note.lgu',
    href: lgu.officialSiteUrl,
  },
];
