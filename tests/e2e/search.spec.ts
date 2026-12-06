import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// The search page (#34): Pagefind over guides and offices, in both languages.
// Uses the cedula guide, so it skips until that guide is published.
test.skip(
  !/^status: verified$/m.test(readFileSync('src/content/services/cedula.yaml', 'utf8')),
  'the cedula guide is not published yet',
);

test('a search from the form finds the guide and updates the address', async ({ page }) => {
  await page.goto('/search/');
  await page.getByLabel('What do you need to do?').fill('cedula');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('status')).toContainText('cedula');
  await expect(page.locator('#search-results a[href="/services/cedula/"]')).toBeVisible();
  expect(new URL(page.url()).searchParams.get('q')).toBe('cedula');
});

test('the home page search sends ?q= and the Filipino page searches Filipino pages', async ({
  page,
}) => {
  await page.goto('/fil/');
  await page.locator('#find-q').fill('cedula');
  await page.locator('#find-q').press('Enter');
  await expect(page).toHaveURL(/\/fil\/search\/\?q=cedula/);
  await expect(page.locator('#search-results a[href="/fil/services/cedula/"]')).toBeVisible();
  await expect(page.locator('#search-results a[href^="/services/"]')).toHaveCount(0);
});

test('only guides and offices are in the index', async ({ page }) => {
  // "Palo at a glance" lives on the home and About pages, which are not indexed.
  await page.goto('/search/?q=barangays');
  await expect(page.getByRole('status')).not.toHaveText(/Searching/);
  const hrefs = await page
    .locator('#search-results a')
    .evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
  for (const href of hrefs) expect(href).toMatch(/^\/(services\/[^/]+|offices)\/$/);
});

test('a search with no match says so and the page has no axe violations', async ({ page }) => {
  await page.goto('/search/?q=zzqxv');
  await expect(page.getByRole('status')).toContainText('No guide or office matches');
  await expect(page.locator('#search-results li')).toHaveCount(0);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
