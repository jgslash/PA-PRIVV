import fs from 'fs';
import path from "path";
import { fileURLToPath } from 'url';
import { PNG } from 'pngjs';
import pool from '../config/db.config.js';
import { chunkDefaultSize, canvasData } from '../../src/game/config/canvases.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const chunksPath = path.resolve(__dirname, '../chunks');

async function pixelPlacer(socket, session) {
  socket.on('place', async (arg) => {
    if (process.env.NODE_ENV === 'development') {
      console.log('[socket] place received', {
        x: arg?.x, y: arg?.y, canvas: arg?.canvas,
        hasSession: !!session, hasUser: !!session?.user,
      });
    }
    session.reload((err) => {
      if (err) {
        return socket.disconnect();
      }

      if (!session.user) {
        if (process.env.NODE_ENV === 'development') {
          console.log('[socket] place ignored: no session user');
        }
        return;
      }

      const { canvas, x, y, color } = arg;

      pool.query(`INSERT INTO pixels (id, placed_by) VALUES(?, ?) ON DUPLICATE KEY UPDATE placed_by = ?`,
        [`${x}-${y}`, session.user.name, session.user.name], async (err) => {
          if (err) {
            console.error('[socket] DB insert error for pixel', `${x}-${y}`, err);
            return;
          }
          if (process.env.NODE_ENV === 'development') {
            console.log('[socket] DB upsert ok for', `${x}-${y}`, 'by', session.user.name);
          }
        }
      );

      const cs = chunkDefaultSize;

      socket.emit(`${Math.floor(x / cs)}-${Math.floor(y / cs)}`, { x: x - Math.floor(x / cs) * cs, y: y - Math.floor(y / cs) * cs, color: color });

      const chunkX = Math.floor(x / cs);
      const chunkY = Math.floor(y / cs);

      const chunkCoordX = x - chunkX * cs;
      const chunkCoordY = y - chunkY * cs;

      const chunkPath = path.resolve(chunksPath, `${canvas}/${canvasData[canvas].layers}/${chunkX}/${chunkY}.png`);

      const rs = fs.createReadStream(chunkPath);
      rs.on('error', (e) => {
        console.error('[socket] read chunk error', chunkPath, e.message);
      });
      rs
        .pipe(
          new PNG({
            filterType: 4,
          })
        )
        .on("parsed", function () {
          this.data[((cs * chunkCoordY) + chunkCoordX) * 4] = color[0]; //R
          this.data[((cs * chunkCoordY) + chunkCoordX) * 4 + 1] = color[1]; //G
          this.data[((cs * chunkCoordY) + chunkCoordX) * 4 + 2] = color[2]; //B
          const ws = fs.createWriteStream(chunkPath);
          ws.on('error', (e) => {
            console.error('[socket] write chunk error', chunkPath, e.message);
          });
          ws.on('finish', () => {
            if (process.env.NODE_ENV === 'development') {
              console.log('[socket] chunk updated', { chunkPath, x, y, chunkX, chunkY, chunkCoordX, chunkCoordY });
            }
          });
          this.pack().pipe(ws);
        });
    });
  });
}

export default pixelPlacer;