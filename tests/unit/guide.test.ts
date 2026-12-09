import { describe, expect, it } from 'vitest';
import { formatDate, isoDate, telHref } from '../../src/lib/guide';
import { pdfCitation } from '../../src/lib/pdf-citation';

describe('guide helpers', () => {
  it('keeps only digits and a leading plus in tel: links', () => {
    expect(telHref('0910-042-6565')).toBe('tel:09100426565');
    expect(telHref('+63 (53) 123 4567')).toBe('tel:+63531234567');
  });

  it('links to the first page and uses the plural page label for ranges and lists', () => {
    for (const [pages, first] of [
      ['225–227', 225],
      ['225-227', 225],
      ['7, 9–10', 7],
    ]) {
      expect(pdfCitation('https://example.org/c.pdf', String(pages))).toEqual({
        href: `https://example.org/c.pdf#page=${first}`,
        pageLabel: 'guide.source.pages',
      });
    }
  });

  it('preserves an existing fragment without a page citation and replaces it for a single page', () => {
    const source = 'https://example.org/c.pdf#page=3';
    expect(pdfCitation(source, null)).toEqual({ href: source, pageLabel: null });
    expect(pdfCitation(source, '10')).toEqual({
      href: 'https://example.org/c.pdf#page=10',
      pageLabel: 'guide.source.page',
    });
  });

  it('formats a UTC date in English', () => {
    expect(formatDate(new Date('2026-11-14'), 'en')).toBe('November 14, 2026');
  });

  it('formats a UTC date in Filipino', () => {
    expect(formatDate(new Date('2026-11-14'), 'fil')).toBe('Nobyembre 14, 2026');
  });

  it('writes the date as YYYY-MM-DD for a time element', () => {
    expect(isoDate(new Date('2026-11-14'))).toBe('2026-11-14');
  });
});
