import type { Lang } from '../i18n/locales';
import { listServiceDirectory, type Service } from './data';
import { publishesGuide } from './routes';

export interface GuidePageProps {
  service: Service;
  officePhone: string | null;
  related: Service[];
}

export async function guideStaticPaths(lang: Lang) {
  const directory = await listServiceDirectory();
  const published = directory.services.filter((service) => publishesGuide(lang, service));
  const byId = new Map(published.map((service) => [service.id, service]));
  return published.map((service) => ({
    params: { id: service.id },
    props: {
      service,
      officePhone: directory.officeFor(service)?.phone ?? null,
      related: service.related.flatMap((id) => byId.get(id) ?? []),
    },
  }));
}
