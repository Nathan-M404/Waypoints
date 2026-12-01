import type { Map as MapLibreMap } from 'maplibre-gl';
import type { LayerModule } from './types';
import { waypointsLayer } from './waypoints';

// To add a new layer: write a module and add it to this list.
export const layers: LayerModule[] = [waypointsLayer];

export function setLayerVisible(
  map: MapLibreMap,
  layer: LayerModule,
  visible: boolean,
): void {
  for (const id of layer.layerIds) {
    if (map.getLayer(id)) {
      map.setLayoutProperty(id, 'visibility', visible ? 'visible' : 'none');
    }
  }
}

export async function addAllLayers(map: MapLibreMap): Promise<void> {
  for (const layer of layers) {
    try {
      const data = await layer.load();
      layer.render(map, data);
      setLayerVisible(map, layer, layer.defaultVisible);
    } catch (err) {
      console.error(`Layer "${layer.id}" failed to load`, err);
    }
  }
}
