// PDF viewer page numbers (ADR 0007), with either a hyphen or an en dash for ranges.
const pagePattern = /^\d+(?:[–-]\d+)?(?:, ?\d+(?:[–-]\d+)?)*$/;

export function parseSourcePages(value: string) {
  const pages = value.trim();
  if (!pagePattern.test(pages)) return 'format';

  const ranges = pages.split(',').map((part) => part.trim().split(/[–-]/).map(Number));
  for (const [first = 0, last = first] of ranges) {
    if (!Number.isSafeInteger(first) || !Number.isSafeInteger(last) || first < 1 || last < first) {
      return 'range';
    }
  }

  return { firstPage: Number.parseInt(pages, 10), singlePage: /^\d+$/.test(pages) };
}

export function pdfCitation(source: string, pages: string | null) {
  if (pages === null) return { href: source, pageLabel: null };

  const parsed = parseSourcePages(pages);
  if (typeof parsed === 'string') throw new Error(`Invalid PDF page citation "${pages}"`);

  return {
    href: `${source.split('#')[0]}#page=${parsed.firstPage}`,
    pageLabel: parsed.singlePage ? ('guide.source.page' as const) : ('guide.source.pages' as const),
  };
}
