import { defineCollection } from 'astro:content';
import { file, glob, type Loader } from 'astro/loaders';
import type { z } from 'astro/zod';
import { barangaySchema } from './lib/schemas/barangay';
import { civicRecordSchema } from './lib/schemas/civic-record';
import { legislationSchema } from './lib/schemas/legislation';
import { locationSchema } from './lib/schemas/location';
import { officeSchema } from './lib/schemas/office';
import { officialSchema } from './lib/schemas/official';
import { profileSchema } from './lib/schemas/profile';
import { checkRecordReviewer, reviewerRosterKey } from './lib/schemas/record-review';
import { resourceSchema } from './lib/schemas/resource';
import { serviceSchema } from './lib/schemas/service';
import { tourismSpotSchema } from './lib/schemas/tourism';
import { SAMPLE_CONTENT_ENABLED } from './lib/sample-content';

const services = defineCollection({
  // Files starting with "_" (like _template.yaml) are not loaded.
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/services' }),
  schema: serviceSchema,
});

const tourismFiles = glob({ pattern: '**/[^_]*.yaml', base: './src/content/tourism' });
const tourism = defineCollection({
  loader: {
    name: 'reviewed-tourism',
    load: (context) =>
      tourismFiles.load({
        ...context,
        // Revalidate cached YAML when reviewer eligibility changes.
        generateDigest: (data) => context.generateDigest({ reviewerRosterKey, data }),
      }),
  },
  schema: tourismSpotSchema.superRefine(checkRecordReviewer),
});

// Fictional sample guides (examples/services/), for testing the template only.
// Off by default. When off, the loader clears the store so a guide from an
// earlier sample build can never stay cached into a production build.
const samples = defineCollection({
  loader: SAMPLE_CONTENT_ENABLED
    ? glob({ pattern: '**/[^_]*.yaml', base: './examples/services' })
    : { name: 'samples-off', load: async ({ store }) => store.clear() },
  schema: serviceSchema,
});

function datasetFile(name: string, dir: 'src/content' | 'examples'): Loader {
  const loader = file(`${dir}/${name}.yaml`);
  if (!['legislation', 'locations', 'offices', 'barangays', 'civic-records'].includes(name))
    return loader;

  return {
    ...loader,
    load: (context) =>
      loader.load({
        ...context,
        // Fail before Astro can overwrite a record with the same public ID.
        config: { ...context.config, prerenderConflictBehavior: 'error' },
      }),
  };
}

// One YAML list per dataset (plan D5). The samples work the same way as `samples`.
function list<S extends z.ZodType<{ status: string; verified_by: string | null }>>(
  name: string,
  schema: S,
) {
  return defineCollection({
    loader: datasetFile(name, 'src/content'),
    schema: schema.superRefine(checkRecordReviewer),
  });
}

function sampleList<S extends z.ZodType>(name: string, schema: S) {
  return defineCollection({
    loader: SAMPLE_CONTENT_ENABLED
      ? datasetFile(name, 'examples')
      : { name: 'samples-off', load: async ({ store }) => store.clear() },
    schema,
  });
}

export const collections = {
  services,
  tourism,
  samples,
  offices: list('offices', officeSchema),
  locations: list('locations', locationSchema),
  officials: list('officials', officialSchema),
  barangays: list('barangays', barangaySchema),
  resources: list('resources', resourceSchema),
  legislation: list('legislation', legislationSchema),
  civicRecords: list('civic-records', civicRecordSchema),
  profile: list('profile', profileSchema),
  sampleOffices: sampleList('offices', officeSchema),
  sampleOfficials: sampleList('officials', officialSchema),
  sampleBarangays: sampleList('barangays', barangaySchema),
  sampleResources: sampleList('resources', resourceSchema),
  sampleLegislation: sampleList('legislation', legislationSchema),
};
