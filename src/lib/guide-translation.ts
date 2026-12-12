import { createHash } from 'node:crypto';
import type { Lang } from '../i18n/locales';
import type { Service } from './data';
import type { ServiceData } from './schemas/service';

export function guideSourceRevision({
  id,
  name,
  description,
  category,
  office,
  classification,
  transaction_type,
  eligibility,
  requirements,
  steps,
  fees,
  processing_time,
  application_channels,
  complaint_procedure,
  effective_date,
  notes,
  updated,
  update_note,
  source,
  source_pages,
  edition,
}: ServiceData): string {
  return createHash('sha256')
    .update(
      JSON.stringify({
        id,
        name,
        description,
        category,
        office,
        classification,
        transaction_type,
        eligibility,
        requirements,
        steps,
        fees,
        processing_time,
        application_channels,
        complaint_procedure,
        effective_date,
        notes,
        updated,
        update_note,
        source,
        source_pages,
        edition,
      }),
    )
    .digest('hex');
}

export function localizeGuide(
  lang: Lang,
  guide: Service,
): {
  guide: Service;
  contentLang: Lang;
  translation: 'original' | 'untranslated' | 'stale' | 'reviewed';
} {
  if (lang === 'en') return { guide, contentLang: 'en', translation: 'original' };
  if (!guide.filipino) return { guide, contentLang: 'en', translation: 'untranslated' };
  if (guideSourceRevision(guide) !== guide.filipino.source_revision) {
    return { guide, contentLang: 'en', translation: 'stale' };
  }
  return {
    guide: { ...guide, ...guide.filipino.text },
    contentLang: 'fil',
    translation: 'reviewed',
  };
}
