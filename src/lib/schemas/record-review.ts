import type { z } from 'astro/zod';
import { lgu } from '../../config/lgu';

function normalizeHandle(handle: string): string {
  return handle.trim().replace(/^@/, '').toLowerCase();
}

const reviewers = new Set(lgu.recordReviewers?.map(normalizeHandle));
export const reviewerRosterKey = JSON.stringify([...reviewers].sort());

export function checkRecordReviewer(
  record: { status: string; verified_by: string | null },
  ctx: z.RefinementCtx,
): void {
  if (record.status !== 'verified' || record.verified_by === null) return;
  if (reviewers.has(normalizeHandle(record.verified_by))) return;

  ctx.addIssue({
    code: 'custom',
    path: ['verified_by'],
    message:
      'Use a reviewer listed in src/config/lgu.ts. Leave status as needs_confirmation until a team member reviews the record.',
  });
}
