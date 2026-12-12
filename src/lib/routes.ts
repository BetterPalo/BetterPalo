import { defaultLang, localeCodes, locales, type Lang } from '../i18n/locales';
import { lookup } from '../i18n/ui';
import type { PublishedGuide } from './publishing';

export const areas = ['services', 'offices', 'about', 'site'] as const;
type Area = (typeof areas)[number];
type Guide = Pick<PublishedGuide, 'id' | 'status'>;

interface PageLabel {
  text: string;
  pending: boolean;
}

const pageFiles = Object.keys(import.meta.glob('../pages/**/*.astro'));
const templates = new Set(
  pageFiles
    .map((file) => file.slice('../pages/'.length, -'.astro'.length))
    .filter((file) => file !== '404')
    .map((file) => normalizePath('/' + file.replace(/(^|\/)index$/, '$1'))),
);

export function normalizePath(pathname: string): string {
  const path = pathname.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '/');
  return path.endsWith('/') ? path : `${path}/`;
}

export function localePath(lang: Lang, enPath = '/'): string {
  return lang === defaultLang ? enPath : `/${lang}${enPath}`;
}

function englishPath(pathname: string): string {
  const path = normalizePath(pathname);
  const lang = localeCodes.find((code) => code !== defaultLang && path.startsWith(`/${code}/`));
  return lang ? path.slice(lang.length + 1) : path;
}

export function routeExists(path: string): boolean {
  const normalized = normalizePath(path);
  return !normalized.includes('[') && templates.has(normalized);
}

/** Shared by Astro's guide page generation and links to the generated pages. */
export function publishesGuide(lang: Lang, guide: Guide): boolean {
  return guide.status === 'verified' && templates.has(localePath(lang, '/services/[id]/'));
}

function pageVariant(lang: Lang, enPath: string, guide?: Guide): string | undefined {
  const candidate = localePath(lang, enPath);
  if (routeExists(candidate)) return candidate;
  const profile = /^\/(offices|barangays)\/[a-z0-9-]+\/$/.exec(enPath);
  if (profile && templates.has(localePath(lang, `/${profile[1]}/[id]/`))) return candidate;

  // Dynamic templates become links only for verified guides supplied by the data module.
  if (guide && enPath === `/services/${guide.id}/` && publishesGuide(lang, guide)) return candidate;
}

export function localizedPath(lang: Lang, enPath: string): string {
  const path = normalizePath(enPath);
  return pageVariant(lang, path) ?? path;
}

export function guidePath(lang: Lang, guide: Guide): string {
  const path = `/services/${guide.id}/`;
  return pageVariant(lang, path, guide) ?? path;
}

export function routeAlternates(lang: Lang, pathname: string, guide?: Guide) {
  const path = englishPath(pathname);
  return localeCodes
    .filter((code) => code !== lang)
    .map((code) => {
      const variant = pageVariant(code, path, guide);
      return {
        lang: code,
        name: locales[code].name,
        path: variant,
        switchPath: variant ?? localePath(code),
      };
    });
}

function areaOf(path: string): Area {
  return areas.find((area) => path.startsWith(`/${area}/`)) ?? 'site';
}

function labelFor(lang: Lang, enPath: string): PageLabel {
  const slug = enPath.slice(1, -1);
  const found = lookup(lang, `page.${slug || 'home'}`);
  if (found) return { text: found.text, pending: !found.translated };

  const last = slug.split('/').pop() || 'home';
  const text = last
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
  return { text, pending: lang !== defaultLang };
}

/** Sitemap links use the English page when the requested page variant is missing. */
export function sitemapEntries(
  lang: Lang,
  guides: (Guide & { name: string; office: string })[],
  offices: { id: string; name: string }[] = [],
  barangays: { id: string; name: string }[] = [],
) {
  const entries: Record<
    Area,
    {
      path: string;
      label: PageLabel;
      detail?: string;
      alternates: ReturnType<typeof routeAlternates>;
    }[]
  > = { services: [], offices: [], about: [], site: [] };

  for (const path of [...templates].sort()) {
    if (!routeExists(path) || englishPath(path) !== path) continue;
    const label = labelFor(lang, path);
    const variant = pageVariant(lang, path);
    entries[areaOf(path)].push({
      path: variant ?? path,
      label: { ...label, pending: label.pending || variant === undefined },
      alternates: routeAlternates(lang, path),
    });
  }
  for (const guide of guides) {
    const path = guidePath(lang, guide);
    entries.services.push({
      path,
      // A guide can have a localized page while its Charter text is still English.
      label: { text: guide.name, pending: lang !== defaultLang },
      detail: guide.office,
      alternates: routeAlternates(lang, path, guide),
    });
  }

  for (const office of offices) {
    const path = pageVariant(lang, `/offices/${office.id}/`);
    if (path)
      entries.offices.push({
        path,
        label: { text: office.name, pending: lang !== defaultLang },
        alternates: routeAlternates(lang, path),
      });
  }
  for (const barangay of barangays) {
    const path = pageVariant(lang, `/barangays/${barangay.id}/`);
    if (path)
      entries.about.push({
        path,
        label: { text: barangay.name, pending: false },
        alternates: routeAlternates(lang, path),
      });
  }
  return entries;
}
