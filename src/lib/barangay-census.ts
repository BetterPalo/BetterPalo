import type { BarangayData } from './schemas/barangay';
import type { LguConfig } from './lgu';

export function barangayCensus(rows: BarangayData[], census: LguConfig['census']) {
  const verified = rows.flatMap((row) =>
    row.status === 'verified' && row.census_year === census.year && row.population !== null
      ? [{ ...row, population: row.population }]
      : [],
  );
  const unique = new Set(verified.map((row) => row.id));
  const sources = new Set(verified.map((row) => row.source));
  const complete =
    unique.size === census.barangays && verified.length === unique.size && sources.size === 1;
  const total = complete ? verified.reduce((sum, row) => sum + row.population, 0) : null;
  return {
    total,
    reconciliation:
      total === null ? 'incomplete' : total === census.population ? 'matches' : 'mismatch',
  } as const;
}
