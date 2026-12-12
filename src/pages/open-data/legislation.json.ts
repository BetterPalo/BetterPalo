import type { APIRoute } from 'astro';
import { publicLegislationDataset } from '../../lib/civic-data';

export const GET: APIRoute = async () => Response.json(await publicLegislationDataset());
