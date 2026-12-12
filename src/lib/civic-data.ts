import { getCollection } from 'astro:content';
import { legislationExport } from './legislation-export';
import { isPublished } from './publishing';

export async function listCivicRecords() {
  return (await getCollection('civicRecords'))
    .map(({ data }) => data)
    .filter(isPublished)
    .sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
}

export async function publicLegislationDataset() {
  const records = await getCollection('legislation');
  return legislationExport(records.map(({ data }) => data));
}
