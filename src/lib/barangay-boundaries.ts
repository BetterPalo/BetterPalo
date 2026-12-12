type Position = [number, number];
type Polygon = Position[][];
type Geometry =
  | { type: 'Polygon'; coordinates: Polygon }
  | {
      type: 'MultiPolygon';
      coordinates: Polygon[];
    };

export const paloBoundaryView: LocationExtent = [
  [11.1, 124.91],
  [11.23, 125.04],
];

export function validateBoundaries(data: unknown, expectedIds: Set<string>) {
  const invalid = () => new Error('Invalid Palo barangay boundaries.');
  if (!isObject(data) || data.type !== 'FeatureCollection' || !Array.isArray(data.features))
    throw invalid();
  if (data.features.length !== expectedIds.size) throw invalid();
  const seen = new Set<string>();
  const features = data.features.map((feature: unknown) => {
    if (!isObject(feature) || feature.type !== 'Feature' || !isObject(feature.properties))
      throw invalid();
    const id = feature.properties.id;
    if (typeof id !== 'string' || seen.has(id) || !expectedIds.has(id)) throw invalid();
    if (!isGeometry(feature.geometry)) throw invalid();
    seen.add(id);
    return { type: 'Feature' as const, properties: { id }, geometry: feature.geometry };
  });
  return { type: 'FeatureCollection' as const, features };
}

function isObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function isGeometry(value: unknown): value is Geometry {
  if (!isObject(value)) return false;
  if (value.type === 'Polygon') return isPolygon(value.coordinates);
  return (
    value.type === 'MultiPolygon' &&
    Array.isArray(value.coordinates) &&
    value.coordinates.length > 0 &&
    value.coordinates.every(isPolygon)
  );
}

function isPolygon(value: unknown): value is Polygon {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((ring: unknown) => {
      if (!Array.isArray(ring) || ring.length < 4 || !ring.every(isPosition)) return false;
      const first = ring[0];
      const last = ring[ring.length - 1];
      return first?.[0] === last?.[0] && first?.[1] === last?.[1];
    })
  );
}

function isPosition(value: unknown): value is Position {
  if (!Array.isArray(value) || value.length !== 2 || !value.every(Number.isFinite)) return false;
  const [longitude, latitude] = value as Position;
  const [[south, west], [north, east]] = paloBoundaryView;
  return longitude >= west && longitude <= east && latitude >= south && latitude <= north;
}
import type { LocationExtent } from './location-directory';
