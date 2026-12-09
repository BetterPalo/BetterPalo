import { expect, it } from 'vitest';
import { legislationIndex } from '../../src/lib/legislation-index';
import { legislationSchema } from '../../src/lib/schemas/legislation';
import { isPublished } from '../../src/lib/publishing';

const source = 'https://example.org/minutes.pdf';
const page = new URL('https://example.org/fil/legislation/');
const record = legislationSchema.parse({
  id: 'legislation-2026',
  kind: 'ordinance',
  number: '01',
  title: 'Municipal library hours',
  session_date: '2026-03-10',
  source,
  source_level: 1,
  source_pages: '4, 8–10',
  retrieved: '2026-03-11',
  last_verified: '2026-03-11',
  verified_by: 'Zyxavy',
  status: 'verified',
});

it('groups repeated numbers by year and kind and preserves public correction anchors', () => {
  const groups = legislationIndex(
    [
      { ...record, id: 'ordinance-2025-01', session_date: '2025-03-10' },
      { ...record, id: 'resolution-2026-01', kind: 'resolution' as const },
      { ...record, id: 'ordinance-2026-older', session_date: '2026-01-10' },
      record,
    ].filter(isPublished),
    'fil',
    page,
  );
  expect(groups.map(({ year }) => year)).toEqual(['2026', '2025']);
  const [latest] = groups;
  expect(latest?.kinds.map(({ records }) => records.map(({ id }) => id))).toEqual([
    ['legislation-2026', 'ordinance-2026-older'],
    ['resolution-2026-01'],
  ]);
  const ordinance = latest?.kinds[0]?.records[0];
  expect(latest?.headingId).not.toBe(ordinance?.id);
  expect(ordinance?.headingId).not.toBe(ordinance?.id);
  expect(ordinance?.original).toBe(`${source}#page=4`);
  const correction = new URL(ordinance!.correction);
  expect(correction.searchParams.get('page')).toContain(`${page.href}#legislation-2026`);
  expect(correction.searchParams.get('source')).toBe(`${source}#page=4`);
});

it('rejects duplicate public fragments when collections are combined', () => {
  expect(() => legislationIndex([record, record].filter(isPublished), 'fil', page)).toThrow(
    'Duplicate legislation ID "legislation-2026"',
  );
});

it('rejects a record ID already used by the page layout', () => {
  expect(() =>
    legislationIndex([{ ...record, id: 'main' }].filter(isPublished), 'fil', page),
  ).toThrow('Duplicate legislation ID "main"');
});
