import { canvas } from '@/shared.js';

export default function UpdateCoords() {
  document.getElementById("coords").innerText = `(${Math.floor(canvas.x/canvas.zoom)}; ${Math.floor(canvas.y/canvas.zoom)}; ${(canvas.zoom).toFixed(3)})`;
}