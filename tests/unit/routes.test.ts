import { describe, expect, it } from 'vitest';
import {
  guidePath,
  localizedPath,
  normalizePath,
  routeAlternates,
  routeExists,
  sitemapEntries,
} from '../../src/lib/routes';

const guide = {
  id: 'cedula',
  name: 'Community Tax Certificate',
  office: 'Office of the Municipal Treasurer',
  status: 'verified',
} as const;

describe('localized routes', () => {
  it('normalizes equivalent forms without trimming the suffix of other filenames', () => {
    expect(normalizePath('/sitemap')).toBe('/sitemap/');
    expect(normalizePath('/')).toBe('/');
    expect(normalizePath('/fil/index.html')).toBe('/fil/');
    expect(normalizePath('/myindex.html')).toBe('/myindex/');
  });

  it('discovers actual static pages and ignores the 404 and dynamic templates', () => {
    expect(routeExists('/')).toBe(true);
    expect(routeExists('/sitemap')).toBe(true);
    expect(routeExists('/fil/sitemap/')).toBe(true);
    expect(routeExists('/404/')).toBe(false);
    expect(routeExists('/services/[id]/')).toBe(false);
    expect(routeExists('/services/missing/')).toBe(false);
  });

  it('shares the resolved variant between localized links and the switcher', () => {
    expect(localizedPath('en', '/sitemap/')).toBe('/sitemap/');
    expect(localizedPath('fil', '/sitemap')).toBe('/fil/sitemap/');
    expect(routeAlternates('en', '/sitemap')).toMatchObject([
      { lang: 'fil', path: '/fil/sitemap/', switchPath: '/fil/sitemap/' },
    ]);
    expect(routeAlternates('fil', '/fil/sitemap/')).toMatchObject([
      { lang: 'en', path: '/sitemap/', switchPath: '/sitemap/' },
    ]);
  });

  it('uses the English link or the alternate language home when a variant is absent', () => {
    expect(localizedPath('fil', '/english-only/')).toBe('/english-only/');
    expect(routeAlternates('en', '/404')).toMatchObject([
      { lang: 'fil', path: undefined, switchPath: '/fil/' },
    ]);
  });

  it('only resolves a dynamic alternate from the matching published guide', () => {
    expect(guidePath('fil', guide)).toBe('/fil/services/cedula/');
    expect(routeAlternates('en', '/services/cedula/', guide)).toMatchObject([
      { lang: 'fil', path: '/fil/services/cedula/' },
    ]);
    expect(routeAlternates('en', '/services/cedula/')).toMatchObject([
      { lang: 'fil', path: undefined },
    ]);
    expect(routeAlternates('en', '/services/missing/', guide)).toMatchObject([
      { lang: 'fil', path: undefined },
    ]);
  });
});

describe('sitemap entries', () => {
  it('lists pages once, groups them, and labels untranslated text independently of the route', () => {
    const english = sitemapEntries('en', [guide]);
    const filipino = sitemapEntries('fil', [guide]);

    expect(english.site).toContainEqual(
      expect.objectContaining({
        path: '/',
        label: { text: 'Home', pending: false },
      }),
    );
    expect(english.offices.map(({ path }) => path)).toContain('/offices/');
    expect(english.about.map(({ path }) => path)).toContain('/about/');
    expect(filipino.site).toContainEqual(
      expect.objectContaining({
        path: '/fil/how-it-works/',
        label: { text: 'How It Works', pending: true },
      }),
    );
    expect(filipino.services).toContainEqual(
      expect.objectContaining({
        path: '/fil/services/cedula/',
        label: { text: guide.name, pending: true },
        alternates: [expect.objectContaining({ lang: 'en', path: '/services/cedula/' })],
      }),
    );

    const paths = Object.values(english)
      .flat()
      .map((entry) => entry.path);
    expect(paths).toHaveLength(new Set(paths).size);
    expect(
      paths.some((path) => path.startsWith('/fil/') || path.includes('[') || path === '/404/'),
    ).toBe(false);
    expect(sitemapEntries('en', []).services.map(({ path }) => path)).toEqual(['/services/']);
  });
});
