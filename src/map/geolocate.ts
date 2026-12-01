import { GeolocateControl, type Map as MapLibreMap } from 'maplibre-gl';

export function addLocateControl(map: MapLibreMap): void {
  map.addControl(
    new GeolocateControl({
      positionOptions: { enableHighAccuracy: true },
      trackUserLocation: true,
      showUserLocation: true,
    }),
    'top-right',
  );
}
