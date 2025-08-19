import { chunkDefaultSize } from '@/config/canvases.js';

export default function calculateLayer(chunkSize, canvas) {
  let totalLayers = Math.log2(canvas.data.size) - Math.log2(chunkDefaultSize);

  let i = 0;
  let x = chunkDefaultSize;

  while (chunkSize < x && 0 < chunkSize && i < totalLayers) {
    x /= 2;
    i++;
  }

  let layerChunkSize = Math.pow(2, i + Math.log2(chunkDefaultSize));
  let layerId = totalLayers - i;

  return { chunkSize: layerChunkSize, id: layerId };
}