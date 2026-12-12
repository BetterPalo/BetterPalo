import { isPublished, type PublishedRecord } from './publishing';
import type { LocationData } from './schemas/location';
import type { OfficeData } from './schemas/office';
import type { ServiceData } from './schemas/service';

export type Location = PublishedRecord<LocationData>;
type PlaceReference = { id: string; location_id?: string | null; destination_id?: string | null };
type GuideDestination = Pick<ServiceData, 'office' | 'application_channels'> &
  Pick<PlaceReference, 'destination_id'>;

export type LocationExtent = [[number, number], [number, number]];

export function locationDirectory(
  records: LocationData[],
  references: PlaceReference[],
  extent?: LocationExtent,
) {
  const seen = new Set<string>();
  for (const location of records) {
    if (seen.has(location.id)) throw new Error(`Duplicate location ID "${location.id}".`);
    seen.add(location.id);
  }
  for (const { id, location_id, destination_id } of references) {
    const target = location_id ?? destination_id;
    if (target && !seen.has(target))
      throw new Error(`"${id}" refers to missing location "${target}".`);
  }

  const locations = records
    .filter(isPublished)
    .map((location) => {
      const { pin } = location;
      if (pin?.status === 'confirmed') {
        if (!extent) return location;
        const [[south, west], [north, east]] = extent;
        if (
          pin.latitude >= south &&
          pin.latitude <= north &&
          pin.longitude >= west &&
          pin.longitude <= east
        )
          return location;
      }
      return { ...location, pin: null };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
  const byId = new Map(locations.map((location) => [location.id, location]));
  const get = (id: string | null | undefined) => (id ? byId.get(id) : undefined);

  return {
    locations,
    get,
    destinationFor(
      service: GuideDestination,
      office: Pick<OfficeData, 'name' | 'location_id'> | null,
    ) {
      if (service.destination_id) return get(service.destination_id);
      const walkIn = service.application_channels.filter((channel) => channel.type === 'walk-in');
      if (
        office &&
        walkIn.length > 0 &&
        walkIn.every((channel) => channel.location === office.name)
      ) {
        return get(office.location_id);
      }
    },
  };
}

export function locationDirectionsUrl(location: Location): string | undefined {
  if (!location.pin) return;
  const { latitude, longitude } = location.pin;
  return `https://www.openstreetmap.org/directions?to=${latitude}%2C${longitude}`;
}
