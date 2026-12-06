import { describe, expect, it } from 'vitest';
import { guideJsonLd, jsonForScript } from '../../src/lib/structured-data';

const lgu = { name: 'Sample', province: 'Province', type: 'municipality' as const };
const base = {
  name: 'Cedula',
  description: 'A community tax certificate.',
  category: 'Treasury',
  office: 'Office of the Municipal Treasurer',
  application_channels: [],
};

describe('guideJsonLd', () => {
  it('describes the guide as a GovernmentService of its office', () => {
    const ld = guideJsonLd(base, 'https://example.org/services/cedula/', lgu);
    expect(ld['@type']).toBe('GovernmentService');
    expect(ld.url).toBe('https://example.org/services/cedula/');
    expect(ld.provider).toEqual({
      '@type': 'GovernmentOrganization',
      name: 'Office of the Municipal Treasurer',
      parentOrganization: { '@type': 'GovernmentOrganization', name: 'Municipality of Sample' },
    });
    expect(ld).not.toHaveProperty('availableChannel');
  });

  it('adds only the channels the guide states, and falls back to the LGU without an office', () => {
    const ld = guideJsonLd(
      {
        ...base,
        office: null,
        application_channels: [
          {
            type: 'walk-in',
            location: "Treasurer's Office",
            url: null,
            supports: null,
            account_required: null,
            last_tested: null,
          },
          {
            type: 'online',
            url: null,
            location: null,
            supports: null,
            account_required: null,
            last_tested: null,
          },
        ],
      },
      'https://example.org/x/',
      { ...lgu, type: 'city' },
    );
    expect(ld.provider).toEqual({ '@type': 'GovernmentOrganization', name: 'City of Sample' });
    expect(ld.availableChannel).toEqual([
      {
        '@type': 'ServiceChannel',
        serviceLocation: { '@type': 'Place', name: "Treasurer's Office" },
      },
    ]);
  });
});

describe('jsonForScript', () => {
  it('cannot close the script tag', () => {
    expect(jsonForScript({ a: '</script><b>' })).not.toContain('</');
  });
});
