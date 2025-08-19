import { vp, canvas } from '@/shared.js';

export default function drawGrid() {
  const viewport = document.getElementById("viewport");
  const ctx = viewport.getContext("2d");
  
  // Check if grid should be shown
  const saved = localStorage.getItem('showGrid');
  const showGrid = saved ? JSON.parse(saved) : false;
  
  if (!showGrid || canvas.zoom <= 2) {
    return;
  }

  // Set grid style
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.4)';
  ctx.lineWidth = 1;
  ctx.setLineDash([]);

  // Calculate grid spacing based on zoom
  const gridSize = 1; // 1 pixel grid
  const scaledGridSize = gridSize * canvas.zoom;

  // Calculate visible area
  const startX = Math.floor(canvas.x / scaledGridSize) * scaledGridSize;
  const startY = Math.floor(canvas.y / scaledGridSize) * scaledGridSize;
  const endX = startX + (vp.width / canvas.zoom) + scaledGridSize;
  const endY = startY + (vp.height / canvas.zoom) + scaledGridSize;

  // Draw vertical lines
  for (let x = startX; x <= endX; x += scaledGridSize) {
    const screenX = (x - canvas.x) * canvas.zoom;
    ctx.beginPath();
    ctx.moveTo(screenX, 0);
    ctx.lineTo(screenX, vp.height);
    ctx.stroke();
  }

  // Draw horizontal lines
  for (let y = startY; y <= endY; y += scaledGridSize) {
    const screenY = (y - canvas.y) * canvas.zoom;
    ctx.beginPath();
    ctx.moveTo(0, screenY);
    ctx.lineTo(vp.width, screenY);
    ctx.stroke();
  }
}
