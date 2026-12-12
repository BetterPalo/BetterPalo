import { z } from 'astro/zod';
import { checkVerified, provenanceFields } from './provenance';
import { locationIdSchema } from './location';
import { checkRecordReviewer } from './record-review';

const stated = z.string().trim().min(1).nullable();

const detail = z
  .object({
    value: z.string().trim().min(1),
    ...provenanceFields,
  })
  .superRefine(checkVerified)
  .superRefine(checkRecordReviewer)
  .optional();

export const officeDetailFields = [
  'floor',
  'room',
  'hours',
  'email',
  'accessibility',
  'parking',
] as const;

export const officeSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words joined by hyphens.'),
    /** As printed in the Charter's List of Offices (p. 256). */
    name: z.string().trim().min(1),
    /** One line summarising the services the office lists in the Charter; null when the Charter has no section for it. */
    description: stated,
    /**
     * As printed on Charter p. 256. Shown as a tel: link on verified offices; the
     * lead checked the numbers on 2026-11-21.
     */
    phone: stated,
    location_id: locationIdSchema.nullable().default(null),
    details: z
      .object({
        floor: detail,
        room: detail,
        hours: detail,
        email: detail.refine((field) => !field || z.email().safeParse(field.value).success, {
          message: 'Enter a public office email address.',
        }),
        accessibility: detail,
        parking: detail,
      })
      .default({}),
    ...provenanceFields,
  })
  .superRefine(checkVerified);

export type OfficeData = z.infer<typeof officeSchema>;
