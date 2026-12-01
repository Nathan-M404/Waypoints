import {
  Map as MapLibreMap,
  NavigationControl,
  ScaleControl,
  type LngLatBoundsLike,
  type StyleSpecification,
} from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export const PERTH: [number, number] = [115.86, -31.95];

// Rough box around Western Australia: [west, south], [east, north]
export const WA_BOUNDS: LngLatBoundsLike = [
  [110, -37],
  [131, -12],
];

const baseStyle: StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      maxzoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
};

export function createMap(container: string | HTMLElement): MapLibreMap {
  const map = new MapLibreMap({
    container,
    style: baseStyle,
    center: PERTH,
    zoom: 10,
    minZoom: 4,
    maxBounds: WA_BOUNDS,
  });

  map.addControl(new NavigationControl(), 'top-right');
  map.addControl(new ScaleControl(), 'bottom-left');

  return map;
}
