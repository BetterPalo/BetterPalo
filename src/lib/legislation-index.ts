import { t, type Lang } from '../i18n/ui';
import { formatDate, isoDate } from './guide';
import { pdfCitation } from './pdf-citation';
import type { PublishedRecord } from './publishing';
import { legislationKinds, type LegislationData } from './schemas/legislation';
import { reportUrlFor } from './site';

// These IDs already belong to the shared layout.
const layoutIds = ['main', 'site-menu', 'footer-guide', 'footer-official'];

export function legislationIndex(
  records: readonly PublishedRecord<LegislationData>[],
  lang: Lang,
  pageUrl: URL,
) {
  const ids = new Set(layoutIds);
  const ordered = records.toSorted(
    (a, b) =>
      b.session_date.localeCompare(a.session_date) ||
      a.number.localeCompare(b.number) ||
      a.id.localeCompare(b.id),
  );
  const years = Object.groupBy(ordered, (record) => record.session_date.slice(0, 4));

  return Object.entries(years)
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, records]) => {
      const byKind = Object.groupBy(records ?? [], (record) => record.kind);
      return {
        year,
        headingId: `legislation:year:${year}`,
        kinds: legislationKinds.flatMap((kind) => {
          const group = byKind[kind];
          if (!group) return [];
          return [
            {
              kind,
              headingId: `legislation:kind:${year}:${kind}`,
              title: t(lang, `legislation.${kind}.title`),
              records: group.map((record) => {
                if (ids.has(record.id)) throw new Error(`Duplicate legislation ID "${record.id}".`);
                ids.add(record.id);

                const label = `${t(lang, `legislation.${kind}.number`)} ${record.number}`;
                const original = pdfCitation(record.source, record.source_pages).href;
                return {
                  id: record.id,
                  headingId: `legislation:record:${record.id}`,
                  title: record.title,
                  label,
                  original,
                  searchText: `${label} ${record.title}`.toLowerCase(),
                  correction: reportUrlFor({
                    title: label,
                    url: new URL(`#${record.id}`, pageUrl).href,
                    source: original,
                  }),
                  session: {
                    date: record.session_date,
                    label: formatDate(new Date(record.session_date), lang),
                  },
                  checked: {
                    date: isoDate(record.last_verified),
                    label: formatDate(record.last_verified, lang),
                  },
                };
              }),
            },
          ];
        }),
      };
    });
}
