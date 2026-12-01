import './style.css';
import { createMap } from './map/createMap';
import { addLocateControl } from './map/geolocate';
import { addAllLayers } from './layers/registry';
import { mountLayerPanel } from './ui/layerPanel';

const map = createMap('map');
addLocateControl(map);

map.on('load', async () => {
  try {
    await addAllLayers(map);
  } catch (err) {
    console.error('Failed to load layers', err);
  }
  mountLayerPanel(map);
});
