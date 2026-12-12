import { readFile } from 'node:fs/promises';
import { validateBoundaries } from './barangay-boundaries';
import { getCollection } from 'astro:content';
import { listBarangays, type Barangay } from './data';
import { lgu } from '../config/lgu';
import { isPublished } from './publishing';

export interface BarangayProfile {
  barangay: Barangay;
  neighbours: Pick<Barangay, 'id' | 'name'>[];
}

export async function barangayPaths() {
  const barangays = await listBarangays();
  const local = (await getCollection('barangays')).map((entry) => entry.data).filter(isPublished);
  const showBoundaries = lgu.name === 'Palo' && lgu.province === 'Leyte' && local.length === 33;
  const features = showBoundaries
    ? validateBoundaries(
        JSON.parse(await readFile('public/geo/palo-barangays.geojson', 'utf8')),
        new Set(local.map((b) => b.id)),
      ).features
    : [];
  const neighbours = new Map(barangays.map((b) => [b.id, new Set<string>()]));
  const edges = new Map<string, string>();
  for (const {
    properties: { id },
    geometry,
  } of features) {
    const rings = geometry.type === 'Polygon' ? geometry.coordinates : geometry.coordinates.flat();
    for (const ring of rings) {
      for (let i = 1; i < ring.length; i++) {
        const edge = [ring[i - 1], ring[i]].sort().join('|');
        const other = edges.get(edge);
        if (other && other !== id) {
          neighbours.get(id)!.add(other);
          neighbours.get(other)!.add(id);
        } else edges.set(edge, id);
      }
    }
  }
  return barangays.map((barangay) => ({
    params: { id: barangay.id },
    props: {
      barangay,
      neighbours: barangays
        .filter((b) => neighbours.get(barangay.id)!.has(b.id))
        .map(({ id, name }) => ({ id, name })),
    },
  }));
}
