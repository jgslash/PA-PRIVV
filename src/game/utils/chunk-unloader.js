import { chunk } from './chunk-loader.js';
import { canvasData } from '@/config/canvases.js';
import { canvas, start, end } from '@/shared.js';

export default function chunkUnloader() {
  const firstLayerChunks = chunk[canvas.selected][canvasData[canvas.selected].layers];


  for (let [key, value] of Object.entries(firstLayerChunks)) {
    let x = Number(key.split("-")[0]);
    let y = Number(key.split("-")[1]);

    if (!(canvas.zoom < 1)) {
      if ((x < start.x || y < start.y) || (x > end.x || y > end.y)) {
        delete chunk[canvas.selected][canvasData[canvas.selected].layers][key];
      }
    }
  }
}