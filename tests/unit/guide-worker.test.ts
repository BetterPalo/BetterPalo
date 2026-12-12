import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { expect, it } from 'vitest';

const source = readFileSync('src/workers/guide-worker.js', 'utf8');
const removal = readFileSync('src/workers/remove-guide-worker.js', 'utf8');
const origin = 'https://betterpalo.example';
const day = 24 * 60 * 60 * 1000;
const date = Date.UTC(2026, 0, 1, 12);
const guide = (slug: string) => `${origin}/services/${slug}/`;
const stylesheet = `${origin}/_astro/base.min.css`;
const tiles = `${origin}/map/tiles/0/0/0.png`;

class MemoryCache {
  entries = new Map<string, Response>();

  async keys() {
    return [...this.entries.keys()].map((key) => new Request(key));
  }

  async put(key: string, response: Response) {
    this.entries.set(key, response.clone());
  }

  async match(key: string | Request) {
    return this.entries.get(typeof key === 'string' ? key : key.url)?.clone();
  }

  async delete(key: string | Request) {
    return this.entries.delete(typeof key === 'string' ? key : key.url);
  }
}

type Event = {
  request?: Pick<Request, 'url' | 'method' | 'mode' | 'referrer'>;
  source?: { url: string };
  data?: { html: string; assets: string[]; saved: number };
  waitUntil: (promise: Promise<unknown>) => void;
  respondWith: (promise: Promise<Response>) => void;
};

function testWorker() {
  const state = { online: true, today: date, fee: 100, unregistered: false };
  const stored = new Map<string, MemoryCache>();
  const caches = {
    async open(name: string) {
      let cache = stored.get(name);
      if (!cache) {
        cache = new MemoryCache();
        stored.set(name, cache);
      }
      return cache;
    },
    keys: async () => [...stored.keys()],
    delete: async (name: string) => stored.delete(name),
  };

  function load(code: string) {
    const handlers = new Map<string, (event: Event) => void>();
    runInNewContext(code, {
      self: {
        addEventListener: (type: string, handler: (event: Event) => void) =>
          handlers.set(type, handler),
        registration: {
          unregister: () => {
            state.unregistered = true;
          },
        },
      },
      caches,
      fetch: async (request: Request | string) => {
        if (!state.online) throw new Error('Offline');
        const url = typeof request === 'string' ? request : request.url;
        return url.endsWith('.css')
          ? new Response('body { color: blue }', { headers: { 'content-type': 'text/css' } })
          : new Response(`Fee PHP ${state.fee} <time data-guide-saved></time>`, {
              headers: { 'content-type': 'text/html' },
            });
      },
      Date: class extends Date {
        static override now() {
          return state.today;
        }
      },
      Request,
      Response,
      URL,
      location: { origin },
    });

    return async (type: string, details: Omit<Event, 'waitUntil' | 'respondWith'> = {}) => {
      const pending: Promise<unknown>[] = [];
      let response: Promise<Response> | undefined;
      handlers.get(type)?.({
        ...details,
        waitUntil: (promise) => pending.push(promise),
        respondWith: (promise) => {
          response = promise;
        },
      });
      await Promise.all(pending);
      return response;
    };
  }

  const dispatch = load(source);
  return {
    state,
    caches,
    navigate: (url: string) =>
      dispatch('fetch', { request: { url, method: 'GET', mode: 'navigate', referrer: '' } }),
    asset: (url: string, referrer: string) =>
      dispatch('fetch', { request: { url, method: 'GET', mode: 'cors', referrer } }),
    saveFirstGuide: (url: string) =>
      dispatch('message', {
        source: { url },
        data: {
          html: 'Fee PHP 100 <time data-guide-saved=""></time>',
          assets: [stylesheet, tiles],
          saved: state.today,
        },
      }),
    remove: () => load(removal)('activate'),
  };
}

it('keeps the first guide and its stylesheet, adds the saved date offline, and picks up a changed fee on reconnect', async () => {
  const worker = testWorker();
  const url = guide('first-guide');
  await worker.saveFirstGuide(url);
  worker.state.online = false;

  const saved = await worker.navigate(url);
  expect(await saved?.text()).toContain(
    'Fee PHP 100 <time data-guide-saved datetime="2026-01-01T12:00:00.000Z">January 1, 2026</time>',
  );
  expect(await (await worker.asset(stylesheet, url))?.text()).toContain('color: blue');
  expect(await worker.asset(tiles, url)).toBeUndefined();
  expect((await worker.navigate(guide('unopened')))?.type).toBe('error');

  worker.state.online = true;
  worker.state.fee = 120;
  worker.state.today += day;
  expect(await (await worker.navigate(url))?.text()).toBe(
    'Fee PHP 120 <time data-guide-saved></time>',
  );
  worker.state.online = false;
  expect(await (await worker.navigate(url))?.text()).toContain('Fee PHP 120');
});

it('evicts the oldest of 31 guides and expires copies after 30 days', async () => {
  const worker = testWorker();
  for (let index = 0; index <= 30; index++) {
    worker.state.today = date + index;
    await worker.navigate(guide(`guide-${index}`));
  }
  worker.state.online = false;
  expect((await worker.navigate(guide('guide-0')))?.type).toBe('error');
  expect((await worker.navigate(guide('guide-1')))?.ok).toBe(true);
  expect((await worker.navigate(guide('guide-30')))?.ok).toBe(true);
  worker.state.today = date + 30 * day + 30;
  expect((await worker.navigate(guide('guide-30')))?.type).toBe('error');
});

it('clears guide caches and unregisters without clearing other caches', async () => {
  const worker = testWorker();
  await worker.saveFirstGuide(guide('first-guide'));
  await worker.caches.open('other-feature');
  expect((await worker.caches.keys()).length).toBeGreaterThan(1);

  await worker.remove();

  expect(await worker.caches.keys()).toEqual(['other-feature']);
  expect(worker.state.unregistered).toBe(true);
});
