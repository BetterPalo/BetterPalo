import { z } from 'astro/zod';
import { directoryVerificationIssues } from '../publishing';
import { statuses } from './service';
import { sourcePagesSchema } from './source-pages';

const stated = z.string().trim().min(1).nullable();

/** Provenance for the directory records (offices, officials, barangays, resources). Same gate as ADR 0006. */
export const provenanceFields = {
  source: z.url().nullable(),
  /** docs/data-sources.md level, 1 (LGU document) to 6 (community). */
  source_level: z.number().int().min(1).max(6).nullable(),
  /** PDF page numbers as in service guides ("224, 256"). */
  source_pages: sourcePagesSchema,
  retrieved: z.coerce.date().nullable(),
  verified_by: stated,
  last_verified: z.coerce.date().nullable(),
  status: z.enum(statuses),
  notes: stated.default(null),
};

export type Provenance = {
  source: string | null;
  source_level: number | null;
  status: (typeof statuses)[number];
  retrieved: Date | null;
  verified_by: string | null;
  last_verified: Date | null;
};

/** A verified item needs every provenance field and a level 1 to 3 source. */
export function checkVerified(
  item: Omit<Provenance, 'status'> & { status: string },
  ctx: z.RefinementCtx,
): void {
  if (item.status !== 'verified') return;
  const { missing, invalidLevel } = directoryVerificationIssues(item);
  for (const key of missing) {
    ctx.addIssue({
      code: 'custom',
      path: [key],
      message: `A verified item must have "${key}". Leave status as needs_confirmation until it does.`,
    });
  }
  if (invalidLevel) {
    ctx.addIssue({
      code: 'custom',
      path: ['source_level'],
      message:
        'Levels 4 to 6 are research leads (docs/data-sources.md). Find a level 1 to 3 source before verifying.',
    });
  }
}
