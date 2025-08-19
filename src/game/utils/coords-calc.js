import { canvas, coords, mouse } from '@/shared.js';
import canvasData from '@/config/canvases.js';

export default function calculateCoords() {
  let x = (mouse.x - canvas.x) / canvas.zoom; //Precise
  let y = (mouse.y - canvas.y) / canvas.zoom;

  coords.pmx = Math.min(canvasData[canvas.selected].size - 1, Math.max(0, x));
  coords.pmy = Math.min(canvasData[canvas.selected].size - 1, Math.max(0, y));

  coords.mx = Math.floor(coords.pmx); //Rounded
  coords.my = Math.floor(coords.pmy);
}