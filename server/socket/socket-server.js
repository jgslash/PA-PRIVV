import pixelPlacer from './pixel-placer.js';
import chatroom from './chatroom.js';

const socketServer = (socket) => {
  const session = socket.request.session;

  if (process.env.NODE_ENV === "development") {
    console.log('Player connected');
  }

  pixelPlacer(socket, session);
  chatroom(socket, session);

  socket.on('disconnect', async () => {
    if (process.env.NODE_ENV === "development") {
      console.log('Player disconnected');
    }
  });
};

export default socketServer;