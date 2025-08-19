import { mouse } from '@/shared.js';
import zoom from './zoom.js';
import move from './move.js';
import placePixel from '@/socket/pixel-placer.js';

var start = { x: 0, y: 0 };
var startTime;
var endTime;
var mouseDown = false;
var dragStart = { x: null, y: null };

const dragThreshold = 10;
const clickDelay = 300;

function handleMouseLeave(event) {
  if (mouseDown) {
    mouseDown = false;
  }
}

function calculateDistance(x1, y1, x2, y2) {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

function handleMouseDown(event) {
  mouseDown = true;

  startTime = Date.now();

  start.x = event.clientX;
  start.y = event.clientY;

  dragStart.x = event.clientX;
  dragStart.y = event.clientY;
}

function handleMouseMove(event) {
  //Mouse
  mouse.x = event.clientX;
  mouse.y = event.clientY;

  //Drag
  let dragDist = calculateDistance(
    start.x,
    start.y,
    event.clientX,
    event.clientY,
  );

  if (mouseDown && dragDist >= dragThreshold) {
    move(event.clientX - dragStart.x, event.clientY - dragStart.y);

    dragStart.x = event.clientX;
    dragStart.y = event.clientY;
  }
}

function handleMouseUp(event) {
  mouseDown = false;

  endTime = Date.now();

  let dragDist = calculateDistance(
    start.x,
    start.y,
    event.clientX,
    event.clientY,
  );
  let clickTime = endTime - startTime;

  //Click
  if (clickTime <= clickDelay && dragDist <= dragThreshold) {
    placePixel();
  }
}

function handleWheel(event) {
  zoom(event.deltaY / 1000);
}

export default function listeners() {
  const viewport = document.getElementById("viewport");

  viewport.addEventListener("mouseleave", handleMouseLeave);
  viewport.addEventListener("mousedown", handleMouseDown);
  viewport.addEventListener("mousemove", (event) => handleMouseMove(event));
  viewport.addEventListener("mouseup", handleMouseUp);
  viewport.addEventListener("wheel", (event) => handleWheel(event));
}