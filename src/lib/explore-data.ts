import { getCollection } from 'astro:content';
import { lgu } from '../config/lgu';
import { paloBoundaryView } from './barangay-boundaries';
import { listServiceDirectory } from './data';
import { locationDirectory } from './location-directory';

export async function listExplore() {
  const [locations, offices, guides, directory] = await Promise.all([
    getCollection('locations'),
    getCollection('offices'),
    getCollection('services'),
    listServiceDirectory(),
  ]);
  const locator = locationDirectory(
    locations.map(({ data }) => data),
    [
      ...offices.map(({ data }) => data),
      ...guides.map(({ data }) => data),
      ...directory.offices.map(({ office }) => office),
      ...directory.services,
    ],
    lgu.name === 'Palo' && lgu.province === 'Leyte' ? paloBoundaryView : undefined,
  );
  const guideLocation = (service: (typeof directory.services)[number]) =>
    locator.destinationFor(service, directory.officeFor(service));
  return {
    directory,
    locator,
    guideLocation,
    destinations: locator.locations.map((location) => ({
      location,
      offices: directory.offices
        .map(({ office }) => office)
        .filter((office) => office.location_id === location.id),
      guides: directory.services.filter((service) => guideLocation(service)?.id === location.id),
    })),
  };
}

export async function officeStaticPaths() {
  const { directory } = await listExplore();
  return directory.offices.map(({ office }) => ({
    params: { id: office.id },
    props: { id: office.id },
  }));
}
