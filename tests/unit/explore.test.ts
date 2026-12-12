import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parse } from 'yaml';
import { lgu } from '../../src/config/lgu';
import { paloBoundaryView, validateBoundaries } from '../../src/lib/barangay-boundaries';
import { barangayCensus } from '../../src/lib/barangay-census';
import { locationDirectory, locationDirectionsUrl } from '../../src/lib/location-directory';
import { barangaySchema } from '../../src/lib/schemas/barangay';
import { locationSchema } from '../../src/lib/schemas/location';

const record = {
  id: 'building',
  name: 'Municipal Building',
  category: 'municipal-service',
  address: '1 Test Street',
  source: 'https://records.example.test/location',
  source_level: 1,
  retrieved: '2026-11-01',
  verified_by: 'Zyxavy',
  last_verified: '2026-11-01',
  status: 'verified',
};
const pin = {
  latitude: 11.18,
  longitude: 125.01,
  source: 'https://records.example.test/pin',
  status: 'confirmed',
};
const place = locationSchema.parse({ ...record, pin });
const rawBarangays: unknown[] = parse(readFileSync('src/content/barangays.yaml', 'utf8'));
const barangays = rawBarangays.map((row) => barangaySchema.parse(row));
const boundaryIds = new Set(barangays.map(({ id }) => id));

describe('verified locations', () => {
  it('cannot publish duplicate IDs or point offices to missing records', () => {
    expect(() => locationDirectory([place, place], [])).toThrow('Duplicate location ID');
    expect(() => locationDirectory([place], [{ id: 'office', location_id: 'missing' }])).toThrow(
      'missing location',
    );
    expect(() => locationDirectory([place], [{ id: 'permit', destination_id: 'missing' }])).toThrow(
      'missing location',
    );
  });

  it('requires valid coordinates in pairs and an address or directions', () => {
    for (const badPin of [
      { latitude: pin.latitude, source: pin.source, status: pin.status },
      { ...pin, latitude: -91 },
      { ...pin, longitude: 181 },
    ]) {
      expect(locationSchema.safeParse({ ...record, pin: badPin }).success).toBe(false);
    }
    expect(locationSchema.safeParse({ ...record, address: null }).success).toBe(false);
  });

  it('lists text-only locations and suppresses pins waiting for review or outside the service area', () => {
    const records = [
      locationSchema.parse(record),
      locationSchema.parse({ ...record, id: 'in-review', pin: { ...pin, status: 'needs_review' } }),
      locationSchema.parse({ ...record, id: 'outside', pin: { ...pin, latitude: 15 } }),
    ];
    const directory = locationDirectory(records, [], paloBoundaryView);
    expect(directory.locations).toHaveLength(3);
    expect(directory.locations.map(locationDirectionsUrl)).toEqual([
      undefined,
      undefined,
      undefined,
    ]);
  });

  it('keeps eligible pins and excludes unverified or withdrawn places', () => {
    const withdrawn = locationSchema.parse({
      ...record,
      id: 'withdrawn',
      pin,
      status: 'withdrawn',
    });
    const unverified = locationSchema.parse({
      ...record,
      id: 'unverified',
      pin,
      status: 'needs_confirmation',
    });
    const directory = locationDirectory(
      [place, withdrawn, unverified],
      [{ id: 'office', location_id: 'withdrawn' }],
    );
    expect(directory.locations.map((location) => location.id)).toEqual(['building']);
    expect(directory.get('withdrawn')).toBeUndefined();
    expect(locationDirectionsUrl(directory.locations[0]!)).toContain('11.18%2C125.01');
  });

  it('shares the building and directs a transaction to its own verified counter, if present', () => {
    const counter = locationSchema.parse({ ...record, id: 'counter', name: 'Another Counter' });
    const offices = [
      { id: 'office-one', name: 'Office One', location_id: 'building' },
      { id: 'office-two', name: 'Office Two', location_id: 'building' },
    ];
    const directory = locationDirectory([place, counter], offices);
    const walkIn = (location: string) => ({
      type: 'walk-in' as const,
      location,
      url: null,
      supports: null,
      account_required: null,
      last_tested: null,
    });
    for (const office of offices) {
      const service = { office: office.name, application_channels: [walkIn(office.name)] };
      expect(directory.destinationFor(service, office)?.id).toBe('building');
      expect(directory.destinationFor({ ...service, destination_id: 'counter' }, office)?.id).toBe(
        'counter',
      );
      expect(
        directory.destinationFor(
          { ...service, application_channels: [walkIn('Unidentified Counter')] },
          office,
        ),
      ).toBeUndefined();
      expect(directory.destinationFor(service, { ...office, location_id: null })).toBeUndefined();
      expect(directory.destinationFor(service, null)).toBeUndefined();
    }
  });
});

describe('Palo barangay data', () => {
  it('joins all 33 unique census records and reconciles to the census total', () => {
    expect(boundaryIds.size).toBe(33);
    expect(barangayCensus(barangays, lgu.census)).toEqual({
      total: 80291,
      reconciliation: 'matches',
    });
    const published = JSON.parse(readFileSync('public/geo/palo-barangays.geojson', 'utf8'));
    const validated = validateBoundaries(published, boundaryIds);
    expect(new Set(validated.features.map(({ properties }) => properties.id))).toEqual(boundaryIds);
  });

  it('keeps a missing population out of the total and flags discrepancies', () => {
    const [first, ...rest] = barangays;
    expect(
      barangayCensus([{ ...first!, population: null, census_year: null }, ...rest], lgu.census),
    ).toEqual({ total: null, reconciliation: 'incomplete' });
    expect(barangayCensus(barangays, { ...lgu.census, population: 80000 })).toEqual({
      total: 80291,
      reconciliation: 'mismatch',
    });
  });

  it('rejects duplicate polygons and reversed coordinate order', () => {
    const valid = {
      type: 'Polygon',
      coordinates: [
        [
          [125, 11.1],
          [125.02, 11.1],
          [125.02, 11.2],
          [125, 11.1],
        ],
      ],
    };
    const feature = { type: 'Feature', properties: { id: 'first' }, geometry: valid };
    const shape = { type: 'FeatureCollection', features: [feature] };
    expect(validateBoundaries(shape, new Set(['first'])).features).toHaveLength(1);
    expect(() =>
      validateBoundaries({ ...shape, features: [feature, feature] }, new Set(['first', 'second'])),
    ).toThrow('Invalid Palo barangay boundaries');
    const geometry = {
      ...valid,
      coordinates: [
        [
          [11.1, 125],
          [11.1, 125.02],
          [11.2, 125.02],
          [11.1, 125],
        ],
      ],
    };
    expect(() =>
      validateBoundaries({ ...shape, features: [{ ...feature, geometry }] }, new Set(['first'])),
    ).toThrow('Invalid Palo barangay boundaries');
  });
});
