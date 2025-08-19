import { canvas, coords, selectedColor } from '@/shared.js';

export default function drawPointer() {
  const viewport = document.getElementById("viewport");
  const ctx = viewport.getContext("2d");

  // Color the preview pixel with the currently selected color
  const [r, g, b] = selectedColor.value || [0, 0, 0];
  ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;

  ctx.fillRect(
    coords.mx * canvas.zoom + canvas.x,
    coords.my * canvas.zoom + canvas.y,
    canvas.zoom,
    canvas.zoom,
  );
}