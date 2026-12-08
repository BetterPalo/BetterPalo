import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { lgu } from '../../src/config/lgu';
import { t } from '../../src/i18n/ui';
import { formatNumber } from '../../src/lib/site-facts';

// The White Portal home page, in English and Filipino.
// Names and figures come from src/config/lgu.ts, so this spec works for any LGU.

test('home page has one heading and every section', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(`${lgu.brand}.`);

  for (const name of [
    'Find a service',
    'One errand, one clear sheet.',
    'Popular services.',
    `${lgu.name} at a glance.`,
    'Offices and where to go.',
    'Check it against the official source.',
    'Get in touch, or pitch in.',
    `Know ${lgu.name}? Help write its guides.`,
  ]) {
    await expect(page.getByRole('heading', { level: 2, name })).toBeVisible();
  }
});

test('hotlines are tap-to-call links with their source', async ({ page }) => {
  await page.goto('/');
  const hotlines = page.getByRole('region', { name: 'Hotlines, one tap away.' });
  // The section shows only when a matching office with a phone is verified.
  test.skip((await hotlines.count()) === 0, 'no verified hotline');
  const calls = hotlines.locator('a[href^="tel:"]');
  expect(await calls.count()).toBeGreaterThan(0);
  await expect(calls.first()).toHaveAttribute('href', /^tel:\+?\d+$/);
  await expect(hotlines.locator('a[rel="external"]')).toBeVisible();
  await expect(hotlines.locator('time')).toBeVisible();
});

test('the facts come from the Charter and the census', async ({ page }) => {
  await page.goto('/');
  const glance = page.getByRole('region', { name: `${lgu.name} at a glance.` });
  await expect(glance).toContainText(formatNumber(lgu.census.population));
  await expect(glance).toContainText(lgu.census.source);
  await expect(glance).toContainText(String(lgu.charter.services));
  await expect(glance).toContainText(String(lgu.charter.offices));
  await expect(glance).toContainText(String(lgu.census.barangays));
});

test('category tiles distinguish Charter counts from the published guide count', async ({
  page,
}) => {
  await page.goto('/');
  const tiles = page.getByRole('region', { name: 'Popular services.' });
  await expect(tiles).toContainText('Grouped by the offices that handle them');
  await expect(tiles.getByText('services in the Charter')).toHaveCount(5);
  const directory = tiles.getByRole('link', { name: /Browse verified guides/ });
  await expect(directory).toHaveAttribute('href', '/services/');
  const label = await directory.innerText();
  await page.goto('/services/');
  const published = await page.locator('main section[data-office] li').count();
  expect(label).toMatch(new RegExp(`\\b${published} guides?\\b`));
});

test('the home page only links to guides that exist', async ({ page }) => {
  // The "Popular:" shortcuts and the sample-sheet button appear only when guides
  // are published. Whichever of them are shown must resolve to a real guide page;
  // when none are shown, there is nothing to check.
  for (const [path, popularLabel, sampleLabel, servicesPrefix] of [
    ['/', t('en', 'home.find.popular'), t('en', 'home.sheet.sample'), '/services/'],
    ['/fil/', t('fil', 'home.find.popular'), t('fil', 'home.sheet.sample'), '/fil/services/'],
  ] as const) {
    await page.goto(path);
    const shortcuts = page
      .locator('p', { has: page.getByText(popularLabel, { exact: true }) })
      .getByRole('link');
    const sample = page.getByRole('link', { name: sampleLabel, exact: true });
    const hrefs = [
      ...(await shortcuts.evaluateAll((links) => links.map((link) => link.getAttribute('href')))),
      ...(await sample.evaluateAll((links) => links.map((link) => link.getAttribute('href')))),
    ];
    for (const href of hrefs) {
      expect(href?.startsWith(servicesPrefix) ?? false, `${path} links to ${href}`).toBe(true);
      const response = await page.request.get(href as string);
      expect(response.status(), `${path} links to ${href}`).toBe(200);
    }
  }

  await page.goto('/');
  // The search page exists, so the hero card is a form that sends ?q= to it.
  await expect(page.locator('form[action="/search/"] input[name="q"]')).toBeVisible();
});

test('every internal link on the home page resolves', async ({ page }) => {
  for (const path of ['/', '/fil/']) {
    await page.goto(path);
    const hrefs = await page
      .locator('main a[href^="/"]')
      .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href')))]);
    for (const href of hrefs) {
      const response = await page.request.get(href as string);
      expect(response.status(), `${path} links to ${href}`).toBe(200);
    }
  }
});

test('the Filipino home page is in Filipino and links to Filipino pages', async ({ page }) => {
  await page.goto('/fil/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fil');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Maligayang pagdating sa');
  await expect(
    page.getByRole('heading', { level: 2, name: 'Mga sikat na serbisyo.' }),
  ).toBeVisible();
  await expect(
    page.getByRole('region', { name: 'Mga sikat na serbisyo.' }).getByRole('link').first(),
  ).toHaveAttribute('href', /^\/fil\/services\/(?:#[a-z-]+)?$/);
});

test('the hero sun rotates in view and pauses offscreen', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const sun = page.locator('[data-hero-sun] svg');

  await expect(sun).toHaveCSS('animation-play-state', 'running');
  await expect
    .poll(() => sun.evaluate((element) => Number.parseFloat(getComputedStyle(element).rotate)))
    .toBeGreaterThan(0);

  await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
  await expect(sun).toHaveCSS('animation-play-state', 'paused');
});

test('the hero sun stays static when reduced motion is requested', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('[data-hero-sun] svg')).toHaveCSS('animation-name', 'none');
});

test('the home page has no accessibility violations on a phone and a laptop', async ({ page }) => {
  for (const [width, height] of [
    [360, 720],
    [1280, 800],
  ] as [number, number][]) {
    await page.setViewportSize({ width, height });
    for (const path of ['/', '/fil/']) {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations, `${path} at ${width}px`).toEqual([]);
    }
  }
});

test('the home page does not scroll sideways from 320 px to a wide screen', async ({ page }) => {
  for (const width of [320, 360, 390, 768, 1024, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['/', '/fil/']) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  }
});

test('phone buttons and links are big enough to tap', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 720 });
  await page.goto('/');
  for (const name of ['Browse services', 'Report a wrong detail']) {
    const box = await page.getByRole('main').getByRole('link', { name }).first().boundingBox();
    expect(box?.height, `${name} is at least 44px tall`).toBeGreaterThanOrEqual(44);
  }
});
