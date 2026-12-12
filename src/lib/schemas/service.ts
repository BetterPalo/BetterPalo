import { z } from 'astro/zod';
import { guideVerificationFields } from '../publishing';
import { guideSourceRevision } from '../guide-translation';
import { sourcePagesSchema } from './source-pages';

/** A string the source states, or null when the source doesn't say. */
const stated = z.string().trim().min(1).nullable();
/** Same, for nested fields that may be left out. */
const optionalStated = stated.default(null);
const date = z.coerce.date().nullable();
const serviceId = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words joined by hyphens.');

export const statuses = ['verified', 'needs_confirmation', 'outdated'] as const;

const requirement = z.object({
  document: z.string().trim().min(1),
  copies: z.number().int().positive().nullable().default(null),
  form: z.enum(['original', 'photocopy', 'certified_true_copy']).nullable().default(null),
  where_to_get: optionalStated,
  conditions: optionalStated,
});

const step = z.object({
  step: z.number().int().positive(),
  applicant_action: z.string().trim().min(1),
  office_action: optionalStated,
  // Office or position only. Never a staff member's name (ADR 0007).
  responsible: optionalStated,
  max_time: optionalStated,
});

const fee = z
  .object({
    // Copied as written in the source, not recalculated.
    amount: optionalStated,
    purpose: optionalStated,
    where_to_pay: optionalStated,
    conditions: optionalStated,
    basis: optionalStated,
  })
  .refine((f) => f.amount !== null || f.basis !== null, {
    message: 'A fee needs an amount or a basis (the ordinance or code it comes from).',
  });

const channel = z.object({
  type: z.enum(['online', 'walk-in']),
  url: z.url().nullable().default(null),
  location: optionalStated,
  supports: z.array(z.string().trim().min(1)).nullable().default(null),
  account_required: z.boolean().nullable().default(null),
  last_tested: date.default(null),
});

const guideText = z.object({
  name: z.string().trim().min(1),
  office: stated,
  transaction_type: stated,
  description: z.string().trim().min(1),
  eligibility: stated,
  requirements: z.array(requirement),
  steps: z.array(step),
  fees: z.array(fee),
  processing_time: stated,
  application_channels: z.array(channel),
  complaint_procedure: stated,
  notes: stated,
  update_note: optionalStated,
});

export const serviceSchema = z
  .object({
    ...guideText.shape,
    id: serviceId,
    destination_id: serviceId.nullable().default(null),
    related: z.array(serviceId).default([]),
    category: z.string().trim().min(1),
    classification: z.enum(['simple', 'complex', 'highly_technical']).nullable(),
    effective_date: date,
    // When the guide's facts last changed (a fee, a step, a requirement), not when
    // they were re-checked. null until a change after publishing (#95, ADR 0007).
    updated: date.default(null),
    filipino: z
      .object({
        source_revision: z.string().regex(/^[a-f0-9]{64}$/),
        reviewed_by: z.string().trim().min(1),
        reviewed_on: z.coerce.date(),
        text: guideText.extend({ office: z.string().trim().min(1) }),
      })
      .nullable()
      .default(null),

    // Provenance (ADR 0006). Names must not change.
    source: z.url().nullable(),
    // PDF page numbers as the PDF viewer counts them: "225", "225–227", or "7, 9–10" (ADR 0007).
    // The page links to <source>#page=<first page>. null when not recorded.
    source_pages: sourcePagesSchema,
    edition: stated,
    retrieved: date,
    verified_by: stated,
    last_verified: date,
    status: z.enum(statuses),
  })
  .superRefine((s, ctx) => {
    const seen = new Set([s.id]);
    s.related.forEach((id, index) => {
      if (seen.has(id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['related', index],
          message: 'A related guide must be unique and cannot link to itself.',
        });
      }
      seen.add(id);
    });
    const translation = s.filipino;
    if (translation && translation.source_revision === guideSourceRevision(s)) {
      const text = translation.text;
      const fixedFacts = (guide: z.infer<typeof guideText>) => ({
        requirements: guide.requirements.map(({ copies, form }) => [copies, form]),
        steps: guide.steps.map(({ step }) => step),
        fees: guide.fees.map(({ amount }) => amount),
        channels: guide.application_channels.map(({ type, url, account_required, last_tested }) => [
          type,
          url,
          account_required,
          last_tested,
        ]),
      });
      if (JSON.stringify(fixedFacts(s)) !== JSON.stringify(fixedFacts(text))) {
        ctx.addIssue({
          code: 'custom',
          path: ['filipino', 'text'],
          message:
            'A current translation must preserve quantities, step numbers, fees and channel facts.',
        });
      }
    }
    if (s.status !== 'verified') return;
    for (const key of guideVerificationFields) {
      if (s[key] === null) {
        ctx.addIssue({
          code: 'custom',
          path: [key],
          message: `A verified service must have "${key}". Set status to needs_confirmation until it does.`,
        });
      }
    }
  });

export type ServiceData = z.infer<typeof serviceSchema>;
