import { isoDate } from './guide';
import { pdfCitation } from './pdf-citation';
import { isPublished } from './publishing';
import type { LegislationData } from './schemas/legislation';

export function legislationExport(records: readonly LegislationData[]) {
  const rows = records
    .filter(isPublished)
    .map((record) => ({
      id: record.id,
      type: record.kind,
      number: record.number,
      session_date: record.session_date,
      source_url: pdfCitation(record.source, record.source_pages).href,
      source_checked: isoDate(record.last_verified),
    }))
    .sort((a, b) => b.session_date.localeCompare(a.session_date) || a.id.localeCompare(b.id));

  return {
    version: 1,
    license: 'CC0-1.0',
    source_checked_through:
      rows
        .map(({ source_checked }) => source_checked)
        .sort()
        .at(-1) ?? null,
    records: rows,
  };
}
