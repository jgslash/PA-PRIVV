import { useState } from 'react';
import soundManager from '../../utils/sound.js';

const Pencil = () => {
  const [isOpen, setIsOpen] = useState(false);

  const togglePencil = () => {
    soundManager.play('buttonClick');
    setIsOpen((v) => !v);
  };

  return (
    <div id="pencil">
      <button
        className={`palette-toggle-btn ${isOpen ? 'open' : 'closed'} pencil-btn`}
        onClick={togglePencil}
        title="Toggle Pencil Tool"
        aria-pressed={isOpen}
      >
        {isOpen ? (
          // Pencil-line SVG for open state (matches active)
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 21h8"/>
            <path d="m15 5 4 4"/>
            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
          </svg>
        ) : (
          // Regular pencil SVG for closed state
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>
            <path d="m15 5 4 4"/>
          </svg>
        )}
      </button>
    </div>
  );
};

export default Pencil;
