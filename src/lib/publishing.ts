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

export function isPublished<T extends DirectoryRecord>(item: T): item is PublishedRecord<T> {
  return (
    item.status === 'verified' &&
    item.source_level !== null &&
    item.source_level <= 3 &&
    directoryVerificationFields.every((key) => item[key] !== null)
  );
}

export function isVerifiedSpot(
  spot: TourismSpotData,
): spot is Verified<TourismSpotData, (typeof verificationFields)[number]> {
  return spot.status === 'verified' && verificationFields.every((key) => spot[key] !== null);
}
