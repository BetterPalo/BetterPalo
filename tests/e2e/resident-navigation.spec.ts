import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const prefix of ['', '/fil']) {
  for (const width of [360, 1280]) {
    test(`resident navigation without scripts ${width} ${prefix || 'en'}`, async ({ browser }) => {
      const page = await browser.newPage({
        javaScriptEnabled: false,
        viewport: { width, height: 760 },
      });
      await page.goto(prefix + '/hotlines/');
      const menu = page.locator('.menu-button');
      if (width === 360) await menu.click();
      const community = page.locator('.nav-group').filter({ hasText: /Community|Komunidad/ });
      await community.click();
      const current = page.locator('.destinations:popover-open a[aria-current="page"]');
      await expect(current).toHaveAttribute('href', prefix + '/hotlines/');
      await expect(current).toBeInViewport();
      await page.keyboard.press('Escape');
      await expect(community).toBeFocused();
      if (width === 360) await page.keyboard.press('Escape');
      const numbers = page.locator('main a[href^="tel:"]');
      for (const a of await numbers.all()) {
        await expect(a).toHaveAttribute(
          'href',
          'tel:' + (await a.innerText()).replace(/(?!^\+)\D/g, ''),
        );
        await expect(a.locator('..').locator('time')).toBeVisible();
      }
      await page.locator('footer a[href$="/privacy/"]').click();
      await expect(page).toHaveURL(new RegExp(prefix + '/privacy/$'));
      await page.close();
    });
  }
  for (const route of [
    'hotlines',
    'privacy',
    'business',
    'health',
    'documents',
    'updates',
    'changelog',
    'sources',
    'faq',
  ]) {
    test(`${prefix}/${route}/ is accessible`, async ({ page }) => {
      const response = await page.goto(prefix + '/' + route + '/');
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }
}

test('barangay profiles preserve the selected place across languages and link back from neighbours', async ({
  page,
}) => {
  await page.goto('/barangays/anahaway/');
  await expect(page.locator('h1')).toHaveText('Anahaway');
  await expect(page.locator('header a[hreflang="fil"]')).toHaveAttribute(
    'href',
    '/fil/barangays/anahaway/',
  );
  const neighbour = page.locator('main li a[href^="/barangays/"]').first();
  await neighbour.click();
  await expect(page.locator('main li a[href="/barangays/anahaway/"]')).toHaveCount(1);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
