import { canvas, coords } from '@/shared.js';
import { chunkDefaultSize } from '@/config/canvases.js';
import UpdateCoords from '../ui/infoboxes/update-coords';

var expZoom = 1;
const maxZoom = 128;
const minZoom = parseFloat((chunkDefaultSize / canvas.data.size).toFixed(3));
var beforeZoom = 0;

export default function zoom(z) {
  beforeZoom = canvas.zoom;

  expZoom = Math.exp(Math.log(expZoom) - z); //exponential zoom
  expZoom = Math.min(expZoom, maxZoom);
  expZoom = Math.max(expZoom, minZoom);

  canvas.zoom = expZoom;

  let zoomChange = canvas.zoom - beforeZoom;

  canvas.x -= coords.pmx * zoomChange;
  canvas.y -= coords.pmy * zoomChange;

  UpdateCoords();
}