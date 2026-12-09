import { expect, it, vi } from 'vitest';
import { searchSession, type SearchState } from '../../src/lib/search-session';

const hit = (result: string) => ({ data: async () => result });

it('ignores results from superseded and cleared queries', async () => {
  const old = Promise.withResolvers<ReturnType<typeof hit>[]>();
  const cleared = Promise.withResolvers<ReturnType<typeof hit>[]>();
  const render = vi.fn<(state: SearchState<string>) => void>();
  const session = searchSession(
    async (query) =>
      query === 'old' ? old.promise : query === 'clear me' ? cleared.promise : [hit(query)],
    render,
  );

  const pending = session.search('old');
  await session.search('new');
  old.resolve([hit('old result')]);
  await pending;
  expect(render).toHaveBeenLastCalledWith({
    kind: 'ready',
    query: 'new',
    results: ['new'],
    total: 1,
    focusNew: false,
  });

  const pendingClear = session.search('clear me');
  await session.search('');
  cleared.resolve([hit('cleared result')]);
  await pendingClear;
  expect(render).toHaveBeenLastCalledWith({ kind: 'idle' });
});

it('fetches each page once while pending and retries a failed page at the same offset', async () => {
  const firstAttempt = Promise.withResolvers<string>();
  const lastHit = vi.fn().mockReturnValueOnce(firstAttempt.promise).mockResolvedValueOnce('last');
  const firstPage = Array.from({ length: 10 }, (_, index) => String(index + 1));
  const render = vi.fn<(state: SearchState<string>) => void>();
  const session = searchSession(async () => [...firstPage.map(hit), { data: lastHit }], render);

  await session.search('guide');
  const pending = session.showMore();
  await session.showMore();
  expect(lastHit).toHaveBeenCalledTimes(1);
  expect(render).toHaveBeenLastCalledWith({
    kind: 'loadingMore',
    query: 'guide',
    results: firstPage,
    total: 11,
  });
  firstAttempt.reject(new Error('fragment unavailable'));
  await pending;
  expect(render).toHaveBeenLastCalledWith({
    kind: 'moreError',
    query: 'guide',
    results: firstPage,
    total: 11,
  });

  await session.showMore();
  await session.showMore();
  expect(lastHit).toHaveBeenCalledTimes(2);
  expect(render).toHaveBeenLastCalledWith({
    kind: 'ready',
    query: 'guide',
    results: [...firstPage, 'last'],
    total: 11,
    focusNew: true,
  });
});

it('discards a page that finishes after a replacement query', async () => {
  const more = Promise.withResolvers<string>();
  const firstPage = Array.from({ length: 10 }, (_, index) => hit(String(index)));
  const render = vi.fn<(state: SearchState<string>) => void>();
  const session = searchSession(
    async (query) =>
      query === 'old' ? [...firstPage, { data: () => more.promise }] : [hit(query)],
    render,
  );

  await session.search('old');
  const pending = session.showMore();
  await session.search('new');
  more.resolve('old result');
  await pending;
  expect(render).toHaveBeenLastCalledWith({
    kind: 'ready',
    query: 'new',
    results: ['new'],
    total: 1,
    focusNew: false,
  });
});
