import { Users } from "lucide-react";
import socket from '../../socket/socket.js';

const PlayerCount = () => {
  return (
    <div className="info-box ui-button"><Users /><p>0</p></div>
  )
}

export default PlayerCount;