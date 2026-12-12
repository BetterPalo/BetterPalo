import { gzipSync } from 'node:zlib';
import { expect, test } from '@playwright/test';

const guide = '/services/cedula/';
const mode = process.env.OFFLINE_GUIDES;

test('a first-visit guide stays readable offline and shows its saved date', async ({
  page,
  context,
}) => {
  test.skip(mode === 'false' || mode === 'remove', 'offline guide registration is disabled');
  await page.goto(guide);
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toContainText('Community Tax Certificate');
  await expect(page.locator('#guide-offline')).toBeHidden();

  const registration =
    (await page.locator('[data-guide-offline-registration]').textContent()) ?? '';
  const worker = await context.request.get('/guide-worker.js');
  expect(worker.ok()).toBe(true);
  expect(registration).toContain('sw.register');
  expect(gzipSync(registration).length + gzipSync(await worker.body()).length).toBeLessThan(5000);

  await expect
    .poll(() =>
      page.evaluate(async () => {
        const names = await caches.keys();
        const pages = names.find((name) => name.startsWith('betterpalo-guide-pages-'));
        const assets = names.find((name) => name.startsWith('betterpalo-guide-assets-'));
        return Boolean(
          pages &&
          assets &&
          (await (await caches.open(pages)).keys()).length &&
          (await (await caches.open(assets)).keys()).some(({ url }) => url.endsWith('.css')) &&
          navigator.serviceWorker.controller,
        );
      }),
    )
    .toBe(true);

  await context.setOffline(true);
  await page.reload();
  await expect(heading).toContainText('Community Tax Certificate');
  await expect(page.locator('#guide-offline')).toContainText(
    'You are offline. This copy was saved on',
  );
  await expect(page.locator('#guide-offline')).toContainText('Fees and steps may have changed.');
  await expect(page.locator('#guide-offline time')).toHaveAttribute(
    'datetime',
    /^\d{4}-\d{2}-\d{2}T/,
  );
  await expect(page.locator('#guide-share [data-share-print] button')).toBeVisible();

  await context.setOffline(false);
  await page.reload();
  await expect(page.locator('#guide-offline')).toBeHidden();
});

test('a disabled build omits registration and never opens guide caches', async ({ page }) => {
  test.skip(mode !== 'false' && mode !== 'remove', 'run against a disabled offline build');
  await page.goto(guide);
  await expect(page.locator('[data-guide-offline-registration]')).toHaveCount(0);
  expect(
    await page.evaluate(async () => (await navigator.serviceWorker.getRegistrations()).length),
  ).toBe(0);
  expect(await page.evaluate(() => caches.keys())).toEqual([]);
});
