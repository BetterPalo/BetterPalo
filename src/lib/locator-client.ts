import type { createLocatorMap } from './locator-map';

for (const root of document.querySelectorAll<HTMLElement>('[data-locator]')) {
  const controls = root.querySelector<HTMLElement>('[data-map-controls]');
  const canvas = controls?.querySelector<HTMLElement>('[data-map-canvas]');
  const preview = controls?.querySelector<HTMLElement>('[data-map-preview]');
  const privacy = controls?.querySelector<HTMLElement>('[data-map-privacy]');
  const start = controls?.querySelector<HTMLButtonElement>('[data-map-start]');
  const hide = controls?.querySelector<HTMLButtonElement>('[data-map-hide]');
  const help = controls?.querySelector<HTMLElement>('[data-map-help]');
  const skip = controls?.querySelector<HTMLElement>('[data-map-skip]');
  const error = controls?.querySelector<HTMLElement>('[data-map-load-error]');
  const boundaryToggle = controls?.querySelector<HTMLElement>('[data-boundary-toggle]');
  let map: ReturnType<typeof createLocatorMap> | undefined;

  if (canvas && start && hide && help && error) {
    start.hidden = false;
    if (privacy) privacy.hidden = false;
    start.addEventListener('click', async () => {
      start.disabled = true;
      error.hidden = true;
      try {
        const loaded = map ? undefined : await import('./locator-map');
        canvas.hidden = false;
        if (preview) preview.hidden = true;
        map ??= loaded?.createLocatorMap(root, canvas);
        map?.show();
        hide.hidden = false;
        start.hidden = true;
        help.hidden = false;
        start.setAttribute('aria-expanded', 'true');
        if (skip) skip.hidden = false;
        if (boundaryToggle) boundaryToggle.hidden = false;
        canvas.focus();
      } catch {
        error.hidden = false;
        canvas.hidden = true;
        if (preview) preview.hidden = false;
      } finally {
        start.disabled = false;
      }
    });
    hide.addEventListener('click', () => {
      map?.hide();
      hide.hidden = true;
      help.hidden = true;
      canvas.hidden = true;
      if (preview) preview.hidden = false;
      start.hidden = false;
      start.setAttribute('aria-expanded', 'false');
      if (skip) skip.hidden = true;
      if (boundaryToggle) boundaryToggle.hidden = true;
      start.focus();
    });
  }

  const filters = root.querySelector<HTMLFormElement>('[data-locator-filters]');
  const search = filters?.querySelector<HTMLInputElement>('input[type="search"]');
  const category = filters?.querySelector<HTMLSelectElement>('select');
  const total = root.querySelector<HTMLElement>('[data-location-count]');
  const empty = root.querySelector<HTMLElement>('[data-location-empty]');
  const locations = [...root.querySelectorAll<HTMLElement>('[data-location]')];
  if (filters && search && category && total && empty) {
    filters.hidden = false;
    const update = () => {
      const query = search.value.trim().toLocaleLowerCase();
      const selected = category.value;
      for (const location of locations) {
        const name = location.dataset.name?.toLocaleLowerCase() ?? '';
        location.hidden =
          !name.includes(query) || (selected !== '' && location.dataset.category !== selected);
      }
      const count = locations.filter((location) => !location.hidden).length;
      total.textContent = String(count);
      empty.hidden = count !== 0;
      map?.updateMarkers();
    };
    filters.addEventListener('submit', (event) => event.preventDefault());
    filters.addEventListener('input', update);
    filters.addEventListener('reset', (event) => {
      event.preventDefault();
      search.value = '';
      category.value = '';
      update();
    });
    for (const event of ['pageshow', 'hashchange', 'popstate']) {
      window.addEventListener(event, () => {
        const target = locations.find((location) => `#${location.id}` === window.location.hash);
        if (target?.hidden) {
          search.value = '';
          category.value = '';
        }
        update();
      });
    }
    update();
  }
}
