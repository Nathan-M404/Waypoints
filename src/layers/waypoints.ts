import type { FeatureCollection } from 'geojson';
import type { LayerModule } from './types';
import sampleUrl from '../data/sample-waypoints.geojson?url';

const SOURCE_ID = 'waypoints';
const CIRCLE_LAYER_ID = 'waypoints-circles';

export const waypointsLayer: LayerModule = {
  id: 'waypoints',
  name: 'Waypoints',
  defaultVisible: true,
  layerIds: [CIRCLE_LAYER_ID],

  // Phase 3 replaces this with a call to the real API
  async load() {
    const res = await fetch(sampleUrl);
    if (!res.ok) throw new Error(`Failed to load waypoints: ${res.status}`);
    return (await res.json()) as FeatureCollection;
  },

  render(map, data) {
    map.addSource(SOURCE_ID, { type: 'geojson', data });
    map.addLayer({
      id: CIRCLE_LAYER_ID,
      type: 'circle',
      source: SOURCE_ID,
      paint: {
        'circle-radius': 8,
        'circle-color': '#d9480f',
        'circle-stroke-width': 2,
        'circle-stroke-color': '#ffffff',
      },
    });
  },
};
