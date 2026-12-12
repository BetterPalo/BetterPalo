const pageCache = 'betterpalo-guide-pages-v1';
const assetCache = 'betterpalo-guide-assets-v1';
const lifetime = 30 * 24 * 60 * 60 * 1000;
const pageLimit = 30;
const savedHeader = 'x-guide-saved';
let writes = Promise.resolve();

function guideKey(href) {
  const url = new URL(href);
  if (
    url.origin === location.origin &&
    /^\/(fil\/)?services\/[a-z0-9]+(?:-[a-z0-9]+)*\/?$/.test(url.pathname)
  ) {
    return new URL(url.pathname.replace(/\/?$/, '/'), url.origin).href;
  }
}

function essentialAsset(href) {
  const { origin, pathname } = new URL(href);
  return (
    origin === location.origin &&
    (/^\/_astro\/[^/]+\.(css|woff2?)$/.test(pathname) ||
      /^\/_astro\/seal\.[^/]+\.webp$/.test(pathname) ||
      /^\/favicon(?:-\d+x\d+)?\.(ico|png)$/.test(pathname))
  );
}

function savedAt(response) {
  return Number(response?.headers.get(savedHeader));
}

function put(cache, key, response, saved) {
  return cache.put(
    key,
    new Response(response.body, {
      headers: {
        'content-type': response.headers.get('content-type') || 'text/html; charset=utf-8',
        [savedHeader]: String(saved),
      },
    }),
  );
}

async function cachedAsset(request, fetchAsset) {
  let live;
  try {
    live = await fetchAsset();
  } catch {
    const cache = await caches.open(assetCache);
    const response = await cache.match(request.url);
    if (savedAt(response) > Date.now() - lifetime) return response;
    await cache.delete(request.url);
    return Response.error();
  }
  if (live.ok) {
    await caches
      .open(assetCache)
      .then((cache) => put(cache, request.url, live.clone(), Date.now()))
      .catch(() => {});
  }
  return live;
}

function savePage(key, response, saved) {
  const write = writes.then(async () => {
    const cache = await caches.open(pageCache);
    if (savedAt(await cache.match(key)) >= saved) return;
    await put(cache, key, response, saved);

    const entries = await Promise.all(
      (await cache.keys()).map(async (request) => ({
        request,
        saved: savedAt(await cache.match(request)),
      })),
    );
    entries.sort((a, b) => b.saved - a.saved);
    const threshold = Date.now() - lifetime;
    await Promise.all(
      entries
        .filter((entry, index) => index >= pageLimit || entry.saved <= threshold)
        .map(({ request }) => cache.delete(request)),
    );

    const assets = await caches.open(assetCache);
    await Promise.all(
      (await assets.keys()).map(async (request) => {
        if (savedAt(await assets.match(request)) <= threshold) await assets.delete(request);
      }),
    );
  });
  writes = write.catch(() => {});
  return writes;
}

self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

// The first document loaded before the worker had control. Save it without a
// second HTML request and reuse the browser's cache for its essential assets.
self.addEventListener('message', (event) => {
  const { html, assets, saved } = event.data ?? {};
  const key = event.source?.url && guideKey(event.source.url);
  if (!key || typeof html !== 'string' || !Array.isArray(assets) || !Number.isFinite(saved)) return;

  event.waitUntil(
    Promise.all([
      savePage(
        key,
        new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }),
        saved,
      ),
      ...assets
        .filter((url) => typeof url === 'string' && essentialAsset(url))
        .map((url) =>
          cachedAsset(new Request(url), () => fetch(url, { cache: 'force-cache' })).catch(() => {}),
        ),
    ]),
  );
});

async function loadGuide(event, key) {
  let live;
  try {
    live = await fetch(event.request, { cache: 'no-cache' });
  } catch {
    const cache = await caches.open(pageCache);
    const copy = await cache.match(key);
    const saved = savedAt(copy);
    if (!copy || saved <= Date.now() - lifetime) {
      await cache.delete(key);
      return Response.error();
    }
    const iso = new Date(saved).toISOString();
    const lang = new URL(key).pathname.startsWith('/fil/') ? 'fil-PH' : 'en-US';
    const date = new Intl.DateTimeFormat(lang, { dateStyle: 'long' }).format(saved);
    const html = (await copy.text()).replace(
      /<time data-guide-saved(?:="")?><\/time>/,
      `<time data-guide-saved datetime="${iso}">${date}</time>`,
    );
    return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  if (live.ok && (live.headers.get('content-type') || '').includes('text/html')) {
    await savePage(key, live.clone(), Date.now());
  }
  return live;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  if (request.mode === 'navigate') {
    const key = guideKey(request.url);
    if (key) event.respondWith(loadGuide(event, key));
    return;
  }
  if (request.referrer && guideKey(request.referrer) && essentialAsset(request.url)) {
    event.respondWith(cachedAsset(request, () => fetch(request)));
  }
});
