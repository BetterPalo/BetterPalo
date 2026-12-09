type SearchHit<Result> = { data: () => Promise<Result> };

type SearchPage<Result> = {
  query: string;
  results: readonly Result[];
  total: number;
};

export type SearchState<Result> =
  | { kind: 'idle' | 'loading' | 'error' }
  | ({ kind: 'loadingMore' | 'moreError' } & SearchPage<Result>)
  | ({ kind: 'ready'; focusNew: boolean } & SearchPage<Result>);

type Request<Result> = {
  query: string;
  hits: SearchHit<Result>[];
  results: Result[];
  pending: boolean;
};

/** Owns request ordering and page offsets. Only the latest query can publish results. */
export function searchSession<Result>(
  find: (query: string) => Promise<SearchHit<Result>[]>,
  render: (state: SearchState<Result>) => void,
) {
  const pageSize = 10;
  let current: Request<Result> | undefined;

  function pageOf(request: Request<Result>): SearchPage<Result> {
    return { query: request.query, results: request.results, total: request.hits.length };
  }

  async function fetchPage(request: Request<Result>, more: boolean) {
    request.pending = true;
    if (more) render({ kind: 'loadingMore', ...pageOf(request) });

    const start = request.results.length;
    let page: Result[];
    try {
      page = await Promise.all(
        request.hits.slice(start, start + pageSize).map((hit) => hit.data()),
      );
    } catch {
      if (current !== request) return;
      if (more) {
        request.pending = false;
        render({ kind: 'moreError', ...pageOf(request) });
      } else {
        current = undefined;
        render({ kind: 'error' });
      }
      return;
    }

    if (current !== request) return;
    request.results = [...request.results, ...page];
    request.pending = false;
    render({ kind: 'ready', ...pageOf(request), focusNew: more });
  }

  return {
    async search(query: string) {
      if (!query) {
        current = undefined;
        render({ kind: 'idle' });
        return;
      }

      const request: Request<Result> = { query, hits: [], results: [], pending: true };
      current = request;
      render({ kind: 'loading' });
      try {
        request.hits = await find(query);
      } catch {
        if (current === request) {
          current = undefined;
          render({ kind: 'error' });
        }
        return;
      }
      if (current === request) await fetchPage(request, false);
    },

    async showMore() {
      if (current && !current.pending && current.results.length < current.hits.length) {
        await fetchPage(current, true);
      }
    },
  };
}
