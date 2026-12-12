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

test('search returns published guides, offices and places', async ({ page }) => {
  await page.goto('/search/?q=barangays');
  await expect(page.locator('#search-results a').first()).toBeVisible();
  const hrefs = await page
    .locator('#search-results a')
    .evaluateAll((links) => links.map((a) => new URL((a as HTMLAnchorElement).href).pathname));
  for (const href of hrefs)
    expect(href).toMatch(
      /^\/(services\/[^/]+|offices(?:\/[^/]+)?|barangays(?:\/[^/]+)?|statistics|map)\/$/,
    );
});

test('a search with no match says so and the page has no axe violations', async ({ page }) => {
  await page.goto('/search/?q=zzqxv');
  await expect(page.getByRole('status')).toContainText('No results for');
  await expect(page.locator('#search-results li')).toHaveCount(0);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('a new submission retries a failed Pagefind load', async ({ page }) => {
  await page.route('**/pagefind/pagefind.js', (route) => route.abort(), { times: 1 });
  await page.goto('/search/?q=cedula');
  await expect(page.getByRole('status')).toContainText('Search is not available');

  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.locator('#search-results a[href="/services/cedula/"]')).toBeVisible();
});

test('show more exposes pending state and focuses the first newly added result', async ({
  page,
}) => {
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route('**/pagefind/pagefind.js', (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      body: `
      export async function search() {
        return { results: Array.from({ length: 11 }, (_, index) => ({
          async data() {
            if (index === 10) await fetch('/test-next-search-page');
            return { url: '/services/result-' + index + '/', excerpt: 'Guide', meta: { title: 'Result ' + index } };
          },
        })) };
      }
    `,
    }),
  );
  await page.route('**/test-next-search-page', async (route) => {
    await gate;
    await route.fulfill({ body: '' });
  });
  try {
    await page.goto('/search/?q=office');
    const more = page.locator('#search-more');
    const results = page.locator('#search-results li');
    await expect(results).toHaveCount(10);
    await more.click();
    await expect(more).toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByRole('status')).toHaveText('Loading more results…');
  } finally {
    release();
  }
  await expect(page.locator('#search-results li')).toHaveCount(11);
  await expect(page.locator('#search-more')).toBeHidden();
  await expect(page.getByRole('link', { name: /Result 10/ })).toBeFocused();
});

test('a barangay search opens its published profile', async ({ page }) => {
  await page.goto('/search/?q=Anahaway');
  await page.locator('#search-results a[href="/barangays/anahaway/"]').click();
  await expect(page.locator('h1')).toHaveText('Anahaway');
});
