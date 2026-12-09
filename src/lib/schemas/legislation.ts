import { z } from 'astro/zod';
import { checkVerified, provenanceFields } from './provenance';

export const legislationKinds = ['ordinance', 'resolution'] as const;

export const legislationSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    kind: z.enum(legislationKinds),
    number: z.string().trim().min(1),
    title: z.string().trim().min(1),
    session_date: z.iso.date(),
    ...provenanceFields,
    source: z.url({ protocol: /^https$/ }).nullable(),
  })
  .superRefine(checkVerified);

export type LegislationData = z.infer<typeof legislationSchema>;
