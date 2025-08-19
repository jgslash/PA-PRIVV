import SettingsMenu from './menu/menu.jsx';
import InfoBoxes from './infoboxes/info-boxes.jsx';
import Chatroom from './chatroom.jsx';
import Palette from './palette/palette.jsx';
import Pencil from './pencil/pencil.jsx';
import './styles/ui.css';
import './styles/menu.css';
import './styles/account.css';
import './styles/chatroom.css';
import './styles/palette.css';
import './styles/pencil.css';
import './styles/spinner.css';
import './styles/switch.css';
import './styles/switch.css';
import './flags/sprite.css';

export default function ui() {
  return (
    <div id="ui">
      <SettingsMenu />
      <InfoBoxes />
      <Chatroom />
      <Pencil />
      <Palette />
    </div>
  );
}