const start = { x: null, y: null };
var mouseHover;
var mouseDown;
var release;
var dragStart;

var onMouseMove;

function handleMouseDown(event) {
  dragStart.x = event.clientX;
  dragStart.y = event.clientY;

  mouseDown = true;
}

function handleMouseUp(event) {
  mouseDown = false;

  if (release == true) {
    release = false;
  }
}

var dragGrip = null;
var dragBox = null;

function dragBoxBounding() {
  const dragGripRect = dragGrip.getBoundingClientRect();
  const dragBoxRect = dragBox.getBoundingClientRect();

  const dragGripOffset = {
    x: dragGripRect.y - dragBoxRect.y,
    y: dragGripRect.x - dragBoxRect.x,
  };

  dragBox.style.top = Math.max(parseFloat(dragBox.style.top), 0) + "px";
  dragBox.style.top =
    Math.min(
      parseFloat(dragBox.style.top),
      window.innerHeight - parseFloat(dragGrip.offsetHeight) - dragGripOffset.y,
    ) + "px";

  dragBox.style.left = Math.max(parseFloat(dragBox.style.left), 0) + "px";
  dragBox.style.left =
    Math.min(
      parseFloat(dragBox.style.left),
      window.innerWidth - parseFloat(dragGrip.offsetWidth) - dragGripOffset.x,
    ) + "px";
}

function handleMouseMove(event) {
  if (!dragGrip) {
    window.removeEventListener("mouseup", handleMouseUp);
    window.removeEventListener("mousemove", handleMouseMove);

    window.removeEventListener("resize", dragBoxBounding);
    return;
  }

  if ((mouseDown && mouseHover) || release) {
    release = true;

    dragBox.style.left =
      parseFloat(dragBox.style.left) + (event.clientX - dragStart.x) + "px";
    dragBox.style.top =
      parseFloat(dragBox.style.top) + (event.clientY - dragStart.y) + "px";

    dragBoxBounding();

    dragStart.x = event.clientX;
    dragStart.y = event.clientY;
  }
}

function handleMouseEnter(event) {
  mouseHover = true;
}

function handleMouseLeave(event) {
  mouseHover = false;
}

export default function drag(grip, box) {
  start.x = 0;
  start.y = 0;
  mouseHover = false;
  mouseDown = false;
  release = false;
  dragStart = { x: null, y: null };

  onMouseMove = null;

  dragGrip = document.getElementById(grip);
  dragBox = document.getElementById(box);

  dragBox.style.position = "fixed";
  dragBox.style.top = "100px";
  dragBox.style.left = "100px";

  onMouseMove = (event) => handleMouseMove(event, dragGrip, dragBox);

  dragGrip.addEventListener("mousedown", handleMouseDown);
  window.addEventListener("mouseup", handleMouseUp);
  window.addEventListener("mousemove", handleMouseMove);
  dragGrip.addEventListener("mouseenter", handleMouseEnter);
  dragGrip.addEventListener("mouseleave", handleMouseLeave);

  window.addEventListener("resize", dragBoxBounding);
}