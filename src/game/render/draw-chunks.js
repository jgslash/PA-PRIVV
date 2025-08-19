import { vp, canvas, start, repeat } from '@/shared.js';
import loadChunk from '@/utils/chunk-loader.js';
import layerCalculation from '@/utils/layer-calc.js';
import chunkCalculation from '@/utils/chunk-calc.js';
import { chunkDefaultSize } from '@/config/canvases.js';

function drawChunk(ctx, ix, iy, layer, x, y) {
  ctx.drawImage(
    loadChunk(0, layer, x, y),
    ix * chunkDefaultSize,
    iy * chunkDefaultSize,
    chunkDefaultSize,
    chunkDefaultSize,
  );
}

export default function drawChunks() {
  const viewport = document.getElementById("viewport");
  const ctx = viewport.getContext("2d");
  
  ctx.clearRect(0, 0, vp.width, vp.height);
  
  const offscreenCanvas = document.createElement("canvas");
  const offscreenCtx = offscreenCanvas.getContext("2d");
  
  let layerCalc = layerCalculation(chunkDefaultSize * canvas.zoom, canvas); //Some layer based calculations
  let chunkCalc = chunkCalculation(layerCalc.chunkSize);
  
  let chunkSize = chunkCalc.chunkSize;

  offscreenCanvas.width = chunkDefaultSize * repeat.x;
  offscreenCanvas.height = chunkDefaultSize * repeat.y;

  if (repeat.x != 0 && repeat.y != 0) {
    let ix;
    let iy = 0;
    for (let y = 0; y < repeat.y; y++) {
      ix = 0;
      for (let x = 0; x < repeat.x; x++) {
        drawChunk(
          offscreenCtx,
          ix,
          iy,
          layerCalc.id,
          start.x + ix,
          start.y + iy,
        );
        ix++;
      }
      iy++;
    }

    ctx.drawImage(
      offscreenCanvas,
      start.x * chunkSize + canvas.x,
      start.y * chunkSize + canvas.y,
      chunkSize * repeat.x,
      chunkSize * repeat.y,
    );
  }
}