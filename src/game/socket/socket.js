import { io } from 'socket.io-client';

// Determine Socket.IO server URL
const isProd = process.env.NODE_ENV === 'production';
const wsProtocol = (isProd || window.location.protocol === 'https:') ? 'wss' : 'ws';
const devPort = 3000; // backend dev server
const port = (import.meta?.env?.VITE_SOCKET_PORT) || (isProd ? window.location.port : devPort);
const socketUrl = `${wsProtocol}://${window.location.hostname}:${port}`;

const socket = io(socketUrl, {
  transports: ['websocket'],
  withCredentials: true,
  reconnection: true,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
  reconnectionAttempts: 5,
});

socket.on('connect', () => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Connected to the socket!', socket.id, '->', socketUrl);
  }
});

socket.on("disconnect", () => {
  if (process.env.NODE_ENV === "development") {
    console.log("Disconnected from the socket.");
  }
});

export function reconnectSocket() {
  socket.disconnect();
  socket.connect();
}

export default socket;