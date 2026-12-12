export const offlineGuideMode = process.env.OFFLINE_GUIDES;
export const registerGuideWorker =
  import.meta.env.PROD && offlineGuideMode !== 'false' && offlineGuideMode !== 'remove';
