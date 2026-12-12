import { z } from 'astro/zod';
import { checkVerified, provenanceFields } from './provenance';
import { statuses } from './service';

export const locationIdSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words joined by hyphens.');
export const locationCategories = ['municipal-service', 'health'] as const;

const stated = z.string().trim().min(1).nullable().default(null);

export const locationSchema = z
  .strictObject({
    id: locationIdSchema,
    name: z.string().trim().min(1),
    category: z.enum(locationCategories),
    address: stated,
    directions: stated,
    pin: z
      .strictObject({
        latitude: z.number().min(-90).max(90),
        longitude: z.number().min(-180).max(180),
        source: z.url({ protocol: /^https?$/ }),
        status: z.enum(['confirmed', 'needs_review']),
      })
      .nullable()
      .default(null),
    ...provenanceFields,
    status: z.enum([...statuses, 'withdrawn']),
  })
  .superRefine((location, ctx) => {
    checkVerified(location, ctx);
    if (!location.address && !location.directions) {
      ctx.addIssue({
        code: 'custom',
        path: ['address'],
        message: 'Record a street address or verified written directions.',
      });
    }
  });

export type LocationData = z.infer<typeof locationSchema>;
