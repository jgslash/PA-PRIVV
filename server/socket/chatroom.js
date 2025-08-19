import pool from '../config/db.config.js';
import cookie from 'cookie';
import socket from './socket-server.js';
import axios from '../config/axios.config.js';
import geoip from 'geoip-country';

function parseHeader(header) {
  for (const directive of header.split(",")[0].split(";")) {
    if (directive.startsWith("for=")) {
      return directive.substring(4);
    }
  }
}

export default function chatroom(socket, session) {
  socket.on('sendMsg', async (arg) => {
    /**socket.request.session.reload(function (err) {
      if (err) {
        socket.disconnect()
        console.error(err);
        return;
      }
    });**/

    if (session.user) {
      const { msg } = arg;
      const username = session.user.name;

      socket.emit('receiveMsg', { msg: msg, username: username, country: "BZ" });
    }
  })
}