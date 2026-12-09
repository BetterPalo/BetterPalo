import { z } from 'astro/zod';
import { parseSourcePages } from '../pdf-citation';

export const sourcePagesSchema = z
  .string()
  .trim()
  .superRefine((value, ctx) => {
    const pages = parseSourcePages(value);
    if (typeof pages !== 'string') return;

    ctx.addIssue({
      code: 'custom',
      message:
        pages === 'format'
          ? 'Use PDF page numbers like "225" or "225–227".'
          : 'source_pages must be page numbers from 1 up, with each range going upward, for example "225–227".',
    });
  })
  .nullable()
  .default(null);
