import type { Map as MapLibreMap } from 'maplibre-gl';
import type { FeatureCollection } from 'geojson';

export interface LayerModule {
  id: string;
  name: string;
  defaultVisible: boolean;
  // MapLibre layer ids this module adds, used by the toggle panel
  layerIds: string[];
  // Fetch the data and return it as GeoJSON
  load(): Promise<FeatureCollection>;
  // Add the source and layers to the map
  render(map: MapLibreMap, data: FeatureCollection): void;
}
