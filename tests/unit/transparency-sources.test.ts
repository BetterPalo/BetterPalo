import { expect, it } from 'vitest';
import { transparencySources } from '../../src/lib/transparency-sources';

it('keeps national destinations available when the LGU has no local links', () => {
  const groups = transparencySources(undefined);
  expect(groups.map(({ id }) => id)).toEqual(['compass', 'coa', 'dilg', 'philgeps']);
  expect(groups[0]?.links.map(({ href }) => href)).toEqual(['https://compass.gov.ph/']);
  expect(groups[3]?.buyer).toBeUndefined();
});

it('supports a standalone local snapshot and dates the group by its oldest link', () => {
  const snapshot = { href: 'https://compass.gov.ph/lgu-snapshot', checked: '2026-01-01' };
  const [compass] = transparencySources({ compassSnapshot: snapshot });
  expect(compass?.links[0]?.href).toBe(snapshot.href);
  expect(compass?.checked).toBe('2026-01-01');
});
