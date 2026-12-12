import { expect, it } from 'vitest';
import { legislationExport } from '../../src/lib/legislation-export';
import { legislationSchema } from '../../src/lib/schemas/legislation';

const ordinance = legislationSchema.parse({
  id: 'ordinance-2024-01',
  kind: 'ordinance',
  number: '01',
  title: 'Original text is not included in metadata',
  session_date: '2024-05-01',
  source: 'https://example.gov.ph/minutes.pdf',
  source_level: 1,
  source_pages: '4–7',
  retrieved: '2024-05-02',
  last_verified: '2024-05-03',
  verified_by: 'Zyxavy',
  status: 'verified',
  notes: 'Internal reviewer notes also stay out of the export',
});

it('exports public factual fields for only eligible measures and keeps series distinct', () => {
  const resolution = {
    ...ordinance,
    id: 'resolution-2026-01',
    kind: 'resolution' as const,
    session_date: '2026-07-14',
    source_pages: '8',
    last_verified: new Date('2026-07-15'),
  };
  const result = legislationExport([
    ordinance,
    resolution,
    { ...ordinance, id: 'pending', status: 'needs_confirmation' },
    { ...resolution, id: 'withdrawn', status: 'outdated' },
  ]);
  expect(result).toEqual({
    version: 1,
    license: 'CC0-1.0',
    source_checked_through: '2026-07-15',
    records: [
      {
        id: 'resolution-2026-01',
        type: 'resolution',
        number: '01',
        session_date: '2026-07-14',
        source_url: 'https://example.gov.ph/minutes.pdf#page=8',
        source_checked: '2026-07-15',
      },
      {
        id: 'ordinance-2024-01',
        type: 'ordinance',
        number: '01',
        session_date: '2024-05-01',
        source_url: 'https://example.gov.ph/minutes.pdf#page=4',
        source_checked: '2024-05-03',
      },
    ],
  });
});

it('has no records or source-check date when nothing can be published', () => {
  expect(legislationExport([{ ...ordinance, status: 'needs_confirmation', source: null }])).toEqual(
    {
      version: 1,
      license: 'CC0-1.0',
      source_checked_through: null,
      records: [],
    },
  );
});
