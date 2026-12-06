import { z } from 'astro/zod';
import { checkVerified, provenanceFields } from './provenance';

/** The facts the About page's municipal profile can show, in display order (#98). */
export const profileFacts = [
  'region',
  'province',
  'land-area',
  'income-class',
  'district',
  'psgc',
] as const;

/**
 * One official fact about the LGU. `value` is the source's own wording; null when
 * no official source states it, and then the fact stays needs_confirmation.
 */
export const profileSchema = z
  .object({
    id: z.enum(profileFacts),
    value: z.string().trim().min(1).nullable(),
    ...provenanceFields,
  })
  .superRefine((fact, ctx) => {
    checkVerified(fact, ctx);
    if (fact.status === 'verified' && fact.value === null) {
      ctx.addIssue({
        code: 'custom',
        path: ['value'],
        message:
          'A verified fact needs a value. Leave it needs_confirmation until a source states one.',
      });
    }
  });

export type ProfileData = z.infer<typeof profileSchema>;
