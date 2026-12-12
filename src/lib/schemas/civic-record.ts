import { z } from 'astro/zod';
import { checkVerified, provenanceFields } from './provenance';

const common = {
  ...provenanceFields,
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  source: z.url({ protocol: /^https$/ }).nullable(),
};

export const civicRecordSchema = z
  .discriminatedUnion('kind', [
    z.object({
      ...common,
      kind: z.literal('council'),
      date: z.iso.date(),
    }),
    z.object({
      ...common,
      kind: z.literal('procurement'),
      reference: z.string().regex(/^\d+$/),
      date: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
      buyer: z.string().trim().min(1),
      description: z.object({ en: z.string().trim().min(1), fil: z.string().trim().min(1) }),
      notice_status: z.enum(['awarded', 'closed', 'open', 'cancelled']),
    }),
  ])
  .superRefine(checkVerified);
