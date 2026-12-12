import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const source = process.argv[2];
if (!source) throw new Error('Pass the path to phl_admin4.geojson from COD-AB v01.');
const census = parse(await readFile('src/content/barangays.yaml', 'utf8'));
const expected = new Set(census.filter((row) => row.status === 'verified').map((row) => row.id));
const collection = JSON.parse(await readFile(source, 'utf8'));
const features = [];
for (const { properties, geometry } of collection.features) {
  if (properties.adm3_name !== 'Palo' || properties.adm2_name !== 'Leyte') continue;
  const id = properties.adm4_name
    .replace(/ \((Pob\.|Cogon San Joaquin)\)$/, '')
    .toLowerCase()
    .replaceAll(' ', '-');
  assert(expected.delete(id), 'Unexpected or duplicate barangay ' + id);
  assert.equal(geometry.type, 'MultiPolygon');
  assert(geometry.coordinates.length);
  for (const polygon of geometry.coordinates) {
    assert(polygon.length);
    for (const ring of polygon) {
      assert(ring.length >= 4);
      assert.deepEqual(ring.at(0), ring.at(-1));
      for (const point of ring) {
        const [longitude, latitude] = point;
        assert(longitude > 124.8 && longitude < 125.2 && latitude > 11 && latitude < 11.4);
        point[0] = Number(longitude.toFixed(7));
        point[1] = Number(latitude.toFixed(7));
      }
    }
  }
  features.push({ type: 'Feature', properties: { id, sourceId: properties.adm4_srcid }, geometry });
}
assert.equal(expected.size, 0, 'Missing barangays: ' + [...expected].join(', '));
assert.equal(features.length, 33);
const data = {
  type: 'FeatureCollection',
  attribution:
    'NAMRIA and PSA via OCHA Philippines, COD-AB v01 (2018). Palo extract, rounded coordinates.',
  source: 'https://data.humdata.org/dataset/cod-ab-phl',
  license: 'https://creativecommons.org/licenses/by/3.0/igo/',
  features,
};
await mkdir('public/geo', { recursive: true });
await writeFile('public/geo/palo-barangays.geojson', JSON.stringify(data) + '\n');

const rings = features.flatMap((feature) => feature.geometry.coordinates.flat());
const points = rings.flat();
const west = Math.min(...points.map(([x]) => x));
const north = Math.max(...points.map(([, y]) => y));
const scale = 600 / (north - Math.min(...points.map(([, y]) => y)));
const project = ([x, y]) => [
  Math.round((x - west) * scale * Math.cos((north * Math.PI) / 180)),
  Math.round((north - y) * scale),
];
const width = Math.max(...points.map((point) => project(point)[0]));
const paths = rings.map((ring) => 'M' + ring.map(project).join(' ') + 'Z').join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -24 ${width + 48} 648">
<title>Palo, Leyte</title>
<desc>${data.attribution} ${data.source} · ${data.license}</desc>
<path d="${paths}" fill="#215bb4" stroke="#b9d8ff" stroke-linejoin="round" stroke-width="2" fill-rule="evenodd"/>
</svg>\n`;
await writeFile('public/geo/palo-preview.svg', svg);
