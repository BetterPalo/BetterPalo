import { readFileSync, readdirSync } from 'node:fs';
import { createServer } from 'node:http';
import { once } from 'node:events';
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

  const unopened = await context.newPage();
  await expect(unopened.goto('/services/building-permit/')).rejects.toThrow(/net::ERR_/);
  await unopened.close();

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

test('offline reading drops the oldest guide and refuses expired copies', async ({
  page,
  context,
}) => {
  test.skip(mode === 'false' || mode === 'remove', 'offline guide registration is disabled');
  const paths = ['/services/', '/fil/services/'].flatMap((prefix) =>
    readdirSync(`dist${prefix}`, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `${prefix}${entry.name}/`)
      .sort(),
  );
  expect(paths.length).toBeGreaterThanOrEqual(31);
  const [oldest, retained, ...rest] = paths.slice(0, 31);
  await page.goto(oldest!);
  await page.waitForFunction(
    async () => navigator.serviceWorker.controller && !!(await caches.match(location.href)),
  );
  for (const path of [retained!, ...rest]) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  const expired = page.url();
  await page.evaluate(async () => {
    const name = (await caches.keys()).find((key) => key.startsWith('betterpalo-guide-pages-'));
    if (!name) throw new Error('Missing guide cache');
    const cache = await caches.open(name);
    const copy = await cache.match(location.href);
    if (!copy) throw new Error('Latest guide was not saved');
    const headers = new Headers(copy.headers);
    headers.set('x-guide-saved', String(Date.now() - 30 * 86400000));
    await cache.put(location.href, new Response(copy.body, { headers }));
  });

  await context.setOffline(true);
  for (const url of [oldest!, expired]) {
    const probe = await context.newPage();
    await expect(probe.goto(url)).rejects.toThrow(/net::ERR_/);
    await probe.close();
  }
  await page.goto(retained!);
  await expect(page.locator('#guide-offline')).toBeVisible();
  expect(await page.evaluate(async (url) => !!(await caches.match(url)), expired)).toBe(false);
});

test('the removal worker clears only guide caches and unregisters on update', async ({ page }) => {
  test.skip(mode === 'false' || mode === 'remove', 'requires the normal production build');
  let worker = readFileSync('dist/guide-worker.js');
  const html = readFileSync('dist/services/cedula/index.html');
  const server = createServer((request, response) => {
    if (request.url === '/guide-worker.js') {
      response.writeHead(200, { 'Content-Type': 'text/javascript' }).end(worker);
    } else if (request.url === guide) {
      response.writeHead(200, { 'Content-Type': 'text/html' }).end(html);
    } else {
      response.writeHead(404).end();
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Missing test port');
    await page.goto(`http://127.0.0.1:${address.port}${guide}`);
    await page.waitForFunction(
      async () => navigator.serviceWorker.controller && !!(await caches.match(location.href)),
    );
    await page.evaluate(async () => {
      await caches.open('unrelated');
    });

    worker = readFileSync('src/workers/remove-guide-worker.js');
    await page.evaluate(async () => {
      const registration = await navigator.serviceWorker.ready;
      await registration.update();
    });
    await expect
      .poll(() =>
        page.evaluate(async () => ({
          registrations: (await navigator.serviceWorker.getRegistrations()).length,
          caches: await caches.keys(),
        })),
      )
      .toEqual({ registrations: 0, caches: ['unrelated'] });
  } finally {
    server.close();
  }
});
