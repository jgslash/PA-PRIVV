import Chunk from '@/assets/game/chunk.png';
import unloadChunks from './chunk-unloader.js';
var chunkServer = 'http://localhost:3000/chunks';
import socket from '@/socket/socket.js';
import { chunkDefaultSize, canvasData } from '../config/canvases.js';
export var chunk = {};

var blockChunkLoad = false; //In case of an error stop the chunk loader

function createImage(src) {
  let img = new Image();
  img.src = src;

  return img;
}

const ChunkPlaceHolder = createImage(Chunk);

function receivePixels(chunkId, canvasId, layer) {
  socket.on(chunkId, (data) => {
    const { x, y, color } = data;

    let img = document.createElement("canvas");
    img.width = chunkDefaultSize;
    img.height = chunkDefaultSize;
    let ctx = img.getContext("2d");
    ctx.drawImage(chunk[canvasId][layer][chunkId], 0, 0, chunkDefaultSize, chunkDefaultSize);

    var imageData = ctx.getImageData(0, 0, chunkDefaultSize, chunkDefaultSize);
    var data = imageData.data;

    data[((chunkDefaultSize * y) + x) * 4] = color[0]; //R
    data[((chunkDefaultSize * y) + x) * 4 + 1] = color[1]; //G
    data[((chunkDefaultSize * y) + x) * 4 + 2] = color[2]; //B

    ctx.putImageData(imageData, 0, 0);
    chunk[canvasId][layer][chunkId].src = img.toDataURL();
  });
}

export default function loadChunk(canvasId, layer, x, y) {
  if (blockChunkLoad) {
    return ChunkPlaceHolder;
  }

  let chunkSrc = `${chunkServer}/${canvasId}/${layer}/${x}/${y}.png`;

  if (!chunk[canvasId]) {
    chunk[canvasId] = {};
  }
  if (!chunk[canvasId][layer]) {
    chunk[canvasId][layer] = {};
  }

  let chunkId = `${x}-${y}`;

  if (!chunk[canvasId][layer][chunkId]) {
    const chunkLoad = new Image();

    chunk[canvasId][layer][chunkId] = "loading";

    chunkLoad.onerror = () => {
      chunk[canvasId][layer][chunkId] = "error";
      blockChunkLoad = true; //Since errors aren't normal it will stop the chunk loader
    };
    chunkLoad.addEventListener("load", function loaded() {
      chunk[canvasId][layer][chunkId] = chunkLoad;
      if (layer == canvasData[canvasId].layers) {
        receivePixels(chunkId, canvasId, layer);
      }
      chunkLoad.removeEventListener("load", loaded);
    });

    chunkLoad.src = chunkSrc;
    unloadChunks();
  }

  if (chunk[canvasId][layer][chunkId] != "error" && chunk[canvasId][layer][chunkId] != "loading") {
    if (chunk[canvasId][layer][chunkId].complete) {
      return chunk[canvasId][layer][chunkId];
    }
  }

  return ChunkPlaceHolder;
}