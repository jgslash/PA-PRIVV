import CoordsBox from './coords-box.jsx';
import PlayerCount from './player-count.jsx';
import '../styles/info-boxes.css';

const InfoBoxes = () => {
  return (
    <div id="info-boxes">
      <CoordsBox />
      <PlayerCount />
    </div>
  )
}

export default InfoBoxes;