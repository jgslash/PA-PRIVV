import { vp, canvas, start, end, repeat } from '@/shared.js';

export default function chunkCalc(layerChunkSize) {
  let chunkSize = layerChunkSize * canvas.zoom;
  let canvasSize = canvas.data.size;
  let canvasChunkSize = canvasSize / layerChunkSize;

  start.x = Math.max(Math.floor(-canvas.x / chunkSize), 0);
  start.y = Math.max(Math.floor(-canvas.y / chunkSize), 0);

  end.x = Math.min(Math.ceil((vp.width - canvas.x) / chunkSize), canvasChunkSize);
  end.y = Math.min(Math.ceil((vp.height - canvas.y) / chunkSize), canvasChunkSize);

  repeat.x = end.x - start.x;
  repeat.y = end.y - start.y;

  return { chunkSize: chunkSize };
}