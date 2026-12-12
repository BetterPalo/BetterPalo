import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const prefix of ['', '/fil']) {
  for (const path of ['/barangays/', '/statistics/', '/map/', '/offices/business-permits/']) {
    test(`${prefix}${path} fits phone and desktop layouts with no accessibility violations`, async ({
      page,
    }) => {
      await page.goto(`${prefix}${path}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      for (const width of [360, 1280]) {
        await page.setViewportSize({ width, height: 720 });
        const overflows = await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        );
        expect(overflows).toBe(false);
        expect((await new AxeBuilder({ page }).analyze()).violations.map(({ id }) => id)).toEqual(
          [],
        );
      }
    });
  }

  test(`${prefix}/ loads no map-provider or boundary requests before activation`, async ({
    page,
  }) => {
    const requests: string[] = [];
    page.on('request', (request) => {
      if (/tile\.openstreetmap\.org|palo-barangays\.geojson/.test(request.url()))
        requests.push(request.url());
    });
    await page.goto(`${prefix}/`);
    const preview = page.locator('#explore [data-map-preview]');
    await preview.scrollIntoViewIfNeeded();
    await expect(preview).toBeVisible();
    expect(requests).toEqual([]);
  });

  test(`${prefix}/map/ has a static destination and barangay list with scripts disabled`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto(`${prefix}/map/#location-municipal-hall-eboss`);
    await expect(page.locator('#location-municipal-hall-eboss')).toContainText(
      'Municipal Hall in Palo, Leyte',
    );
    await expect(page.locator('[data-barangay-id]')).toHaveCount(33);
    await expect(page.locator('#barangay-anahaway')).toContainText('1,620');
    await context.close();
  });

  test(`${prefix}/offices/ returns to the office details after opening a profile`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/offices/#office-business-permits`);
    await page
      .locator('#office-business-permits')
      .getByRole('link', { name: /office profile|profile ng tanggapan/i })
      .click();
    await expect(page).toHaveURL(`${prefix}/offices/business-permits/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Business Permits & Licensing Office',
    );
    await page.goBack();
    await expect(page).toHaveURL(`${prefix}/offices/#office-business-permits`);
  });
}

test('the locator filters text entries and clears empty results', async ({ page }) => {
  await page.goto('/map/');
  await page.getByRole('searchbox', { name: 'Search by name' }).fill('absent');
  await expect(page.locator('[data-location-count]')).toHaveText('0');
  await expect(page.getByText('No matches.', { exact: false })).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.locator('[data-location-count]')).toHaveText('1');
  await page.getByLabel('Category', { exact: true }).selectOption('health');
  await expect(page.locator('[data-location-count]')).toHaveText('0');
  await page.getByLabel('Category', { exact: true }).selectOption('municipal-service');
  await expect(page.locator('#location-municipal-hall-eboss')).toBeVisible();
});

test('the boundary layer loads separately and both selections use the same barangay record', async ({
  page,
}) => {
  const boundaryRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('palo-barangays.geojson')) boundaryRequests.push(request.url());
  });
  await page.route('https://tile.openstreetmap.org/**', (route) => route.abort());
  await page.goto('/map/');
  const showMap = page.getByRole('button', { name: 'Show interactive map' });
  await showMap.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByText('The basemap could not load.', { exact: false })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Show barangay boundaries' })).not.toBeChecked();
  expect(boundaryRequests).toEqual([]);
  await page.getByRole('checkbox', { name: 'Show barangay boundaries' }).check();
  const firstPolygon = page.getByRole('link', { name: 'Anahaway · 1,620' });
  await expect(firstPolygon).toBeVisible();
  await expect(page.locator('[data-map-canvas] path[role="link"]')).toHaveCount(33);
  await firstPolygon.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/map/#barangay-anahaway');
  await expect(page.locator('#barangay-anahaway')).toBeFocused();
  await page.getByRole('button', { name: 'Show on map Anahaway' }).click();
  await expect(page.locator('[data-map-canvas]')).toBeFocused();
  await expect(page.getByRole('button', { name: 'Show on map Anahaway' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await page.getByRole('link', { name: 'Skip map and go to list' }).click();
  await expect(page).toHaveURL('/map/#map-panel-list');
  expect(boundaryRequests).toHaveLength(1);
});

test('a failed boundary download leaves census rows and service destinations available', async ({
  page,
}) => {
  await page.route('https://tile.openstreetmap.org/**', (route) => route.abort());
  await page.route('**/palo-barangays.geojson', (route) => route.abort());
  await page.goto('/fil/map/');
  await page.getByRole('button', { name: 'Ipakita ang interaktibong mapa' }).click();
  await page.getByRole('checkbox', { name: 'Ipakita ang mga hangganan ng barangay' }).click();
  await expect(page.getByText('Hindi nag-load ang mga hangganan.', { exact: false })).toBeVisible();
  await expect(page.locator('#barangay-anahaway')).toContainText('1,620');
  await expect(page.locator('#location-municipal-hall-eboss')).toBeVisible();
});
