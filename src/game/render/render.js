import { vp, canvas } from '@/shared.js';
import drawChunks from './draw-chunks.js';
import drawPointer from './draw-pointer.js';
import drawGrid from './draw-grid.js';
import calculateCoords from '@/utils/coords-calc.js';

export default function render() {
  const viewport = document.getElementById("viewport");
  const ctx = viewport.getContext("2d");

  ctx.imageSmoothingEnabled = false;

  console.log("Render started");

  function renderFrame() {
    ctx.clearRect(0, 0, vp.width, vp.height);

    calculateCoords();
    drawChunks();
    drawGrid();
    if (canvas.zoom >= 0.01) {
      drawPointer();
    }

    requestAnimationFrame(renderFrame);
  }

  requestAnimationFrame(renderFrame);
}