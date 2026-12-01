import type { Map as MapLibreMap } from 'maplibre-gl';
import { layers, setLayerVisible } from '../layers/registry';

export function mountLayerPanel(map: MapLibreMap): void {
  const panel = document.createElement('div');
  panel.className = 'layer-panel';

  const heading = document.createElement('h2');
  heading.textContent = 'Layers';
  panel.append(heading);

  for (const layer of layers) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = layer.defaultVisible;
    input.addEventListener('change', () => {
      setLayerVisible(map, layer, input.checked);
    });
    label.append(input, layer.name);
    panel.append(label);
  }

  document.body.append(panel);
}
