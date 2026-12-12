import { offlineGuideMode } from '../lib/offline-guides';
import worker from '../workers/guide-worker.js?raw';
import removal from '../workers/remove-guide-worker.js?raw';

export const GET = () =>
  new Response(offlineGuideMode === 'remove' ? removal : worker, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
