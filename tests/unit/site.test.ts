import { describe, expect, it } from 'vitest';
import { REPORT_URL, reportUrlFor } from '../../src/lib/site';

describe('reportUrlFor', () => {
  it('prefills the data-correction form by field id and keeps the template', () => {
    const url = new URL(
      reportUrlFor({
        title: 'Cedula',
        url: 'https://example.org/services/cedula/',
        source: 'https://example.org/charter.pdf#page=225',
      }),
    );
    expect(url.origin + url.pathname).toBe(
      new URL(REPORT_URL).origin + new URL(REPORT_URL).pathname,
    );
    expect(url.searchParams.get('template')).toBe('data-correction.yml');
    expect(url.searchParams.get('title')).toBe('[data] Cedula');
    expect(url.searchParams.get('page')).toBe('Cedula: https://example.org/services/cedula/');
    expect(url.searchParams.get('source')).toBe('https://example.org/charter.pdf#page=225');
  });

  it('leaves the source field empty when the guide has none', () => {
    const url = new URL(reportUrlFor({ title: 'X', url: 'https://example.org/x/' }));
    expect(url.searchParams.has('source')).toBe(false);
  });
});
