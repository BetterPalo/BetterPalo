import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { paloBoundaryView, validateBoundaries } from './barangay-boundaries';

function setHash(element: HTMLElement) {
  if (window.location.hash !== `#${element.id}`) history.pushState(null, '', `#${element.id}`);
  window.dispatchEvent(new Event('locator:select'));
}

function selectDestination(element: HTMLElement) {
  setHash(element);
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: 'nearest' });
}

export function createLocatorMap(root: HTMLElement, canvas: HTMLElement) {
  const map = leaflet.map(canvas, {
    scrollWheelZoom: false,
    touchZoom: false,
    tapHold: false,
    dragging: window.matchMedia('(pointer: fine)').matches,
  });
  const locations = [...root.querySelectorAll<HTMLElement>('[data-latitude][data-longitude]')];
  const markers = locations.map((location) => {
    const title = location.dataset.name ?? '';
    const marker = leaflet.marker(
      [Number(location.dataset.latitude), Number(location.dataset.longitude)],
      {
        title,
        alt: title,
        icon: leaflet.divIcon({
          className: 'locator-pin',
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        }),
      },
    );
    const label = document.createElement('span');
    label.textContent = title;
    marker.bindTooltip(label);
    marker.on('click', () => selectDestination(location));
    return { location, marker };
  });
  if (markers.length > 0) {
    map.fitBounds(leaflet.latLngBounds(markers.map(({ marker }) => marker.getLatLng())), {
      maxZoom: 15,
    });
  } else {
    map.fitBounds(paloBoundaryView);
  }
  const tiles = leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
    referrerPolicy: 'strict-origin-when-cross-origin',
  });
  const tileError = root.querySelector<HTMLElement>('[data-map-tile-error]');
  if (tileError)
    tiles.on('tileerror', () => {
      tileError.hidden = false;
    });
  tiles.addTo(map);
  const updateMarkers = () => {
    for (const { location, marker } of markers) {
      if (location.hidden) marker.removeFrom(map);
      else if (!map.hasLayer(marker)) marker.addTo(map);
    }
  };
  updateMarkers();

  const rows = new Map(
    [...root.querySelectorAll<HTMLElement>('[data-barangay-id]')].map((row) => [
      row.dataset.barangayId!,
      row,
    ]),
  );
  const toggle = root.querySelector<HTMLInputElement>('[data-boundary-toggle] input');
  const boundaryError = root.querySelector<HTMLElement>('[data-map-boundary-error]');
  let boundaries: leaflet.GeoJSON | undefined;
  let loadingBoundaries = false;
  const highlighted = new Map<string, leaflet.Polygon>();
  const buttons = new Map<string, HTMLButtonElement>();
  const showSelectButtons = (show: boolean) => {
    for (const button of buttons.values()) button.hidden = !show;
  };
  const style = { color: '#0038a8', weight: 2, fillOpacity: 0.18 };
  const highlight = () => {
    for (const [id, layer] of highlighted) {
      const selected = window.location.hash === `#barangay-${id}`;
      layer.setStyle(selected ? { ...style, weight: 3, fillOpacity: 0.5 } : style);
      buttons.get(id)?.setAttribute('aria-pressed', String(selected));
    }
  };

  if (toggle && boundaryError) {
    toggle.addEventListener('change', async () => {
      if (!toggle.checked) {
        boundaries?.removeFrom(map);
        showSelectButtons(false);
        return;
      }
      boundaryError.hidden = true;
      if (!boundaries && !loadingBoundaries) {
        loadingBoundaries = true;
        try {
          const response = await fetch('/geo/palo-barangays.geojson');
          if (!response.ok) throw new Error('Boundary download failed.');
          const data = validateBoundaries(await response.json(), new Set(rows.keys()));
          boundaries = leaflet.geoJSON(data, {
            style,
            onEachFeature(feature, layer: leaflet.Polygon) {
              const row = rows.get(feature.properties.id)!;
              const label = document.createElement('span');
              label.textContent = row.dataset.barangayLabel ?? '';
              layer.bindTooltip(label);
              layer.on('click', () => selectDestination(row));
              layer.on('add', () => {
                const path = layer.getElement();
                if (!path) return;
                path.setAttribute('tabindex', '0');
                path.setAttribute('role', 'link');
                path.setAttribute('aria-label', label.textContent);
                path.addEventListener('keydown', (event) => {
                  if (event instanceof KeyboardEvent && ['Enter', ' '].includes(event.key)) {
                    event.preventDefault();
                    selectDestination(row);
                  }
                });
              });
              highlighted.set(feature.properties.id, layer);
              const button = row.querySelector<HTMLButtonElement>('[data-boundary-select]');
              if (button) {
                buttons.set(feature.properties.id, button);
                button.addEventListener('click', () => {
                  setHash(row);
                  map.panTo(layer.getBounds().getCenter(), { animate: false });
                  canvas.focus();
                });
              }
            },
          });
          boundaries.getAttribution = () =>
            '<a href="https://data.humdata.org/dataset/cod-ab-phl">NAMRIA and PSA via OCHA</a> · CC BY 3.0 IGO';
        } catch {
          toggle.checked = false;
          boundaryError.hidden = false;
        } finally {
          loadingBoundaries = false;
        }
      }
      if (toggle.checked && boundaries) {
        boundaries.addTo(map);
        map.fitBounds(boundaries.getBounds());
        showSelectButtons(!canvas.hidden);
        highlight();
      }
    });
    window.addEventListener('hashchange', highlight);
    window.addEventListener('locator:select', highlight);
  }

  return {
    show() {
      map.invalidateSize({ pan: false });
      if (!map.hasLayer(tiles)) tiles.addTo(map);
      showSelectButtons(Boolean(toggle?.checked && boundaries));
    },
    hide() {
      tiles.removeFrom(map);
      showSelectButtons(false);
    },
    updateMarkers,
  };
}
