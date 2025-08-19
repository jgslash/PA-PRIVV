import { reconnectSocket } from '@/socket/socket.js';

const handleLogout = async ({ setIsSigned, setUserData }) => {
  fetch("/api/user/logout", {
    method: "POST",
  })
    .then(async res => {
      if (res.status !== 200) {
        throw new Error("Error logging out.");
      }
    })
    .then(() => {
      setUserData(null);
      setIsSigned(false);
      reconnectSocket();
    })
    .catch(err => {
      if (process.env.NODE_ENV === "development") {
        console.error(err.message);
      }
    });
}

export default handleLogout;