import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';

test('council sessions link to the original excerpt and localized measures with JavaScript disabled', async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 360, height: 780 },
  });
  try {
    const page = await context.newPage();
    for (const prefix of ['', '/fil']) {
      await page.goto(`${prefix}/council/#session-2026-09-22`);
      const session = page.getByRole('article');
      await expect(session.locator('time[datetime="2026-09-22"]')).toBeVisible();
      await expect(session.getByRole('link', { name: /fictional sample/ })).toHaveCount(0);
      const citation = await session.getByRole('link', { name: /\(PDF\)/ }).getAttribute('href');
      expect(citation).toBe(
        'https://carloloreto.com.ph/wp-content/uploads/2026/10/ITEM-NO.-01-3.pdf#page=4',
      );
      const correction = new URL(
        (await session.locator('a[href*="data-correction"]').getAttribute('href'))!,
      );
      expect(correction.searchParams.get('page')).toContain(
        `${prefix}/council/#session-2026-09-22`,
      );
      expect(correction.searchParams.get('source')).toBe(citation);
      await session.locator(`a[href="${prefix}/legislation/#ordinance-2026-08"]`).click();
      await expect(page.locator('#ordinance-2026-08')).toBeVisible();
    }
  } finally {
    await context.close();
  }
});

test('year and measure type combine with the legislation text search', async ({ page }) => {
  await page.goto('/legislation/');
  const ordinance = page.locator('#ordinance-2026-08');
  const resolution = page.locator('#resolution-2026-184');
  const year = page.getByRole('combobox', { name: 'Session year' });
  const kind = page.getByRole('combobox', { name: 'Measure type' });
  const search = page.getByRole('searchbox', { name: 'Find by title or number' });

  await year.selectOption('2026');
  await kind.selectOption('resolution');
  await expect(resolution).toBeVisible();
  await expect(ordinance).toBeHidden();
  await search.fill('2026-08');
  await expect(page.getByRole('status')).toHaveText('No matching records.');
  await kind.selectOption('');
  await expect(ordinance).toBeVisible();
  await expect(resolution).toBeHidden();
});

test('the historical procurement index preserves the source and separates notice and status', async ({
  page,
}) => {
  await page.goto('/procurement/#philgeps-11436802');
  const notice = page.getByRole('article', { name: 'PhilGEPS bid notice 11436802' });
  await expect(notice).toContainText('MUNICIPALITY OF PALO - LEYTE LEYTE');
  await expect(notice).toContainText('November 2024');
  await expect(notice).toContainText('Status shown on the bid notice');
  await expect(
    notice.getByRole('link', { name: 'Open the original PhilGEPS notice' }),
  ).toHaveAttribute('href', /refid=11436802$/);
  await page.getByRole('combobox', { name: 'Year' }).selectOption('2024');
  await expect(notice).toBeVisible();
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('both data catalogs link to the same export of verified production records', async ({
  page,
  request,
}) => {
  const records: { id: string; status: string }[] = parse(
    readFileSync('src/content/legislation.yaml', 'utf8'),
  );
  const eligible = records
    .filter(({ status }) => status === 'verified')
    .map(({ id }) => id)
    .sort();
  const response = await request.get('/open-data/legislation.json');
  expect(response.ok()).toBe(true);
  const exported: { records: { id: string }[]; license: string } = await response.json();
  expect(exported.license).toBe('CC0-1.0');
  expect(exported.records.map(({ id }) => id).sort()).toEqual(eligible);
  for (const prefix of ['', '/fil']) {
    await page.goto(`${prefix}/open-data/`);
    await expect(page.locator('a[download]')).toHaveAttribute(
      'href',
      '/open-data/legislation.json',
    );
    await expect(page.getByText('CC0 1.0')).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});
