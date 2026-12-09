import type { ServiceData } from './schemas/service';
import type { TourismSpotData } from './schemas/tourism';

// These are also the required fields checked by the content schemas.
export const verificationFields = ['source', 'retrieved', 'verified_by', 'last_verified'] as const;
export const guideVerificationFields = [...verificationFields, 'edition', 'office'] as const;
export const directoryVerificationFields = [...verificationFields, 'source_level'] as const;

type Verified<T, Key extends keyof T> = T & {
  [K in Key]-?: NonNullable<T[K]>;
} & { status: 'verified' };

export type PublishedGuide = Verified<ServiceData, (typeof guideVerificationFields)[number]>;

type DirectoryRecord = Record<(typeof directoryVerificationFields)[number], unknown> & {
  status: string;
  source_level: number | null;
};
export type PublishedRecord<T extends DirectoryRecord> = Verified<
  T,
  (typeof directoryVerificationFields)[number]
>;

export function isPublishable(service: ServiceData): service is PublishedGuide {
  return (
    service.status === 'verified' && guideVerificationFields.every((key) => service[key] !== null)
  );
}

export function directoryVerificationIssues(item: DirectoryRecord) {
  const missing = directoryVerificationFields.filter((key) => item[key] == null);
  const level = item.source_level;
  const invalidLevel = level != null && !(Number.isInteger(level) && level >= 1 && level <= 3);
  return { missing, invalidLevel };
}

export function isPublished<T extends DirectoryRecord>(item: T): item is PublishedRecord<T> {
  if (item.status !== 'verified') return false;
  const { missing, invalidLevel } = directoryVerificationIssues(item);
  return missing.length === 0 && !invalidLevel;
}

export function isVerifiedSpot(
  spot: TourismSpotData,
): spot is Verified<TourismSpotData, (typeof verificationFields)[number]> {
  return spot.status === 'verified' && verificationFields.every((key) => spot[key] !== null);
}
