import { vp, canvas } from '@/shared.js';
import UpdateCoords from '../ui/infoboxes/update-coords.js';

export default function move(x, y) {
  canvas.x += x;
  canvas.y += y;

  let offset = 300;

  canvas.x = Math.max(canvas.x, -(canvas.data.size * canvas.zoom) + offset);
  canvas.x = Math.min(canvas.x, vp.width - offset);
  canvas.y = Math.max(canvas.y, -(canvas.data.size * canvas.zoom) + offset);
  canvas.y = Math.min(canvas.y, vp.height - offset);

  UpdateCoords();
}