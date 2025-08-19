import { useState } from 'react';
import palette from '@/config/palettes.js';
import { canvas } from '@/shared.js';
import soundManager from '../../utils/sound.js';
import ColorPicker from './ColorPicker.jsx';

const Palette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const togglePalette = () => {
    soundManager.play('paletteToggle');
    if (isOpen) {
      setIsClosing(true);
      setTimeout(() => {
        setIsOpen(false);
        setIsClosing(false);
      }, 300);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      <div id="palette">
        {(isOpen || isClosing) && (
          <div id="plt-box" className={isClosing ? 'closing' : ''}>
            <ColorPicker colors={palette[canvas.selected]} colorsPerRow={4} />
          </div>
        )}
        <button 
          className={`palette-toggle-btn ${isOpen ? 'open' : 'closed'}`}
          onClick={togglePalette}
          title="Toggle Palette"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/>
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/>
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/>
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/>
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>
          </svg>
        </button>
      </div>
    </>
  )
}

export default Palette;