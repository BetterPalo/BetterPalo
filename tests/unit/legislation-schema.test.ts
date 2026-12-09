import { expect, it } from 'vitest';
import { legislationSchema } from '../../src/lib/schemas/legislation';
import { isPublished } from '../../src/lib/publishing';
import { checkRecordReviewer } from '../../src/lib/schemas/record-review';

const draft = {
  id: 'ordinance-2026-01',
  kind: 'ordinance',
  number: '01',
  title: 'Example ordinance',
  session_date: '2026-03-10',
  source: null,
  source_level: null,
  retrieved: null,
  verified_by: null,
  last_verified: null,
  status: 'needs_confirmation',
};

it('keeps records without an original in the draft dataset only', () => {
  expect(isPublished(legislationSchema.parse(draft))).toBe(false);
  expect(legislationSchema.safeParse({ ...draft, status: 'verified' }).success).toBe(false);
});

it('rejects impossible session dates and non-HTTPS original links', () => {
  expect(legislationSchema.safeParse({ ...draft, session_date: '2026-02-30' }).success).toBe(false);
  expect(legislationSchema.safeParse({ ...draft, source: 'file:///ordinance.pdf' }).success).toBe(
    false,
  );
});

it('allows printed numbers to repeat across types and series with distinct record IDs', () => {
  const records = [
    draft,
    { ...draft, id: 'resolution-2026-01', kind: 'resolution' },
    { ...draft, id: 'ordinance-2025-01', session_date: '2025-03-10' },
  ].map((record) => legislationSchema.parse(record));
  expect(records.map(({ number }) => number)).toEqual(['01', '01', '01']);
  expect(new Set(records.map(({ id }) => id)).size).toBe(records.length);
});

it('requires a rostered handle when a real legislation record is marked verified', () => {
  const realSchema = legislationSchema.superRefine(checkRecordReviewer);
  const candidate = {
    ...draft,
    source: 'https://example.org/ordinance.pdf',
    source_level: 1,
    retrieved: '2026-03-11',
    last_verified: '2026-03-11',
    status: 'verified',
  };

  expect(realSchema.safeParse({ ...candidate, verified_by: '@ZYXAVY' }).success).toBe(true);
  for (const verified_by of ['Codex', 'sample', 'Zyxavy and Codex']) {
    const result = realSchema.safeParse({ ...candidate, verified_by });
    expect(result.success ? [] : result.error.issues.map((issue) => issue.path)).toContainEqual([
      'verified_by',
    ]);
  }
  expect(legislationSchema.safeParse({ ...candidate, verified_by: 'sample' }).success).toBe(true);
});
