import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';

const sampleContent = process.env.SAMPLE_CONTENT === 'true';
const packet = 'https://example.gov.ph/council-minutes.pdf';

test('the public index omits pending records and sample data', async ({ page }) => {
  test.skip(sampleContent, 'checks the production build');
  const records: { id: string; status: string }[] = parse(
    readFileSync('src/content/legislation.yaml', 'utf8'),
  );
  for (const path of ['/legislation/', '/fil/legislation/']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('main')).not.toContainText('betterlgu-sample-content');
    for (const { id, status } of records) {
      if (status === 'verified') await expect(page.locator(`#${id}`)).toBeVisible();
      else await expect(page.locator(`#${id}`)).toHaveCount(0);
    }
  }
});

test.describe('sample legislation', () => {
  test.skip(!sampleContent, 'needs a SAMPLE_CONTENT=true build');

  test('lists the source and prefilled correction for each record without JavaScript', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 360, height: 780 },
    });
    try {
      const page = await context.newPage();
      for (const prefix of ['', '/fil']) {
        await page.goto(`${prefix}/transparency/`);
        const path = `${prefix}/legislation/`;
        await page.getByRole('main').locator(`a[href="${path}"]`).click();
        const ordinance = page.getByRole('article', { name: /(?:Ordinance|Ordinansa).*2026-01/ });
        const resolution = page.getByRole('article', {
          name: /(?:Resolution|Resolusyon).*2026-01/,
        });
        await expect(ordinance.locator(`a[href="${packet}#page=4"]`)).toBeVisible();
        await expect(resolution.locator(`a[href="${packet}#page=8"]`)).toBeVisible();

        const correction = await resolution
          .locator('a[href*="data-correction"]')
          .getAttribute('href');
        const prefill = new URL(correction!);
        expect(prefill.searchParams.get('title')).toContain('2026-01');
        expect(prefill.searchParams.get('page')).toContain(`${path}#sample-resolution-2026-01`);
        expect(prefill.searchParams.get('source')).toBe(`${packet}#page=8`);
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
        expect(fits).toBe(true);
      }
    } finally {
      await context.close();
    }
  });

  test('filters by title or number and clears the filter', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/legislation/');
    const search = page.getByRole('searchbox', { name: 'Find by title or number' });
    const ordinance = page.getByRole('article', { name: /Ordinance No. 2026-01/ });
    const resolution = page.getByRole('article', { name: /Resolution No. 2026-01/ });
    await search.fill('2026-01');
    await expect(ordinance).toBeVisible();
    await expect(resolution).toBeVisible();
    await search.fill('library');
    await expect(ordinance).toBeHidden();
    await expect(resolution).toBeVisible();
    await search.fill('no-such-record');
    await expect(page.getByRole('status')).toContainText('No matching records');
    await search.fill('');
    await expect(ordinance).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.goto('/fil/legislation/');
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
});
