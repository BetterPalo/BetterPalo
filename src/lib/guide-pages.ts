import type { Lang } from '../i18n/locales';
import { listServiceDirectory, type Service } from './data';
import { publishesGuide } from './routes';

export interface GuidePageProps {
  service: Service;
  officePhone: string | null;
}

export async function guideStaticPaths(lang: Lang) {
  const directory = await listServiceDirectory();
  return directory.services
    .filter((service) => publishesGuide(lang, service))
    .map((service) => ({
      params: { id: service.id },
      props: { service, officePhone: directory.officeFor(service)?.phone ?? null },
    }));
}
