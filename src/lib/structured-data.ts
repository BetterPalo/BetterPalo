import type { LguConfig } from './lgu';
import type { ServiceData } from './schemas/service';

type Json = string | number | boolean | Json[] | { [key: string]: Json };

/**
 * schema.org GovernmentService for one guide (#92). Only fields the guide already
 * publishes go in, and a null field is left out rather than guessed. HowTo is not
 * used: Google dropped HowTo rich results in 2023.
 */
export function guideJsonLd(
  service: Pick<
    ServiceData,
    'name' | 'description' | 'office' | 'category' | 'application_channels'
  >,
  pageUrl: string,
  lgu: Pick<LguConfig, 'name' | 'province' | 'type'>,
): Record<string, Json> {
  const area = { '@type': 'AdministrativeArea', name: `${lgu.name}, ${lgu.province}` };
  const government = {
    '@type': 'GovernmentOrganization',
    name: `${lgu.type === 'city' ? 'City' : 'Municipality'} of ${lgu.name}`,
  };
  const channels = service.application_channels.flatMap((c): Json[] => {
    if (c.type === 'online' && c.url) return [{ '@type': 'ServiceChannel', serviceUrl: c.url }];
    if (c.type === 'walk-in' && c.location)
      return [
        { '@type': 'ServiceChannel', serviceLocation: { '@type': 'Place', name: c.location } },
      ];
    return [];
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'GovernmentService',
    name: service.name,
    description: service.description,
    serviceType: service.category,
    url: pageUrl,
    areaServed: area,
    provider: service.office
      ? { '@type': 'GovernmentOrganization', name: service.office, parentOrganization: government }
      : government,
    ...(channels.length > 0 ? { availableChannel: channels } : {}),
  };
}

/** JSON for a <script> tag: `<` is escaped so the data cannot close the tag. */
export function jsonForScript(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
