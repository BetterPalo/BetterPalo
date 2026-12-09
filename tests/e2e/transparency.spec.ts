import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  { lang: 'en', prefix: '', title: 'Budget, audits, and procurement' },
  { lang: 'fil', prefix: '/fil', title: 'Badyet, audit, at mga bid' },
] as const;

for (const { lang, prefix, title } of pages) {
  test(`${lang}: find official sources for local spending without JavaScript`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 360, height: 780 },
    });

    try {
      const page = await context.newPage();
      const path = `${prefix}/transparency/`;
      await page.goto(`${prefix}/resources/`);
      await page.getByRole('main').getByRole('link', { name: title }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible();

      const main = page.getByRole('main');
      await expect(main.locator('a[href^="https://compass.gov.ph/lgu-snapshot?"]')).toBeVisible();
      await expect(
        main.locator('a[href^="https://www.coa.gov.ph/reports/annual-audit-reports/"]'),
      ).toBeVisible();
      await expect(
        main.locator('a[href^="https://sarangani.region12.dilg.gov.ph/"]'),
      ).toBeVisible();
      await expect(main.locator('a[href*="refid=11436802"]')).toBeVisible();
      await expect(main.locator('a[href*="fdpp.dilg.gov.ph"]')).toHaveCount(0);
      const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
      expect(fits).toBe(true);

      await page.goto(`${prefix}/sitemap/`);
      await expect(page.getByRole('main').getByRole('link', { name: title })).toHaveAttribute(
        'href',
        path,
      );
    } finally {
      await context.close();
    }
  });
}

test('the transparency guide has no axe violations in English and Filipino', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/transparency/', '/fil/transparency/']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});
