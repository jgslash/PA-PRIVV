import { useState, useEffect, useCallback } from 'react';
import soundManager from '../../../utils/sound.js';

const Options = () => {
  // Safely get initial theme from localStorage
  const getInitialTheme = useCallback(() => {
    try {
      return localStorage.getItem('theme') || 'light';
    } catch (e) {
      console.error('Error accessing localStorage:', e);
      return 'light';
    }
  }, []);

  // Safely get initial sound state from localStorage (default: true)
  const getInitialSoundState = useCallback(() => {
    try {
      const saved = localStorage.getItem('soundEnabled');
      return saved ? JSON.parse(saved) : true;
    } catch (e) {
      console.error('Error parsing sound state:', e);
      return true;
    }
  }, []);

  // Safely get initial grid state from localStorage
  const getInitialGridState = useCallback(() => {
    try {
      const saved = localStorage.getItem('showGrid');
      return saved ? JSON.parse(saved) : false;
    } catch (e) {
      console.error('Error parsing grid state:', e);
      return false;
    }
  }, []);

  const [showGrid, setShowGrid] = useState(getInitialGridState);
  const [theme, setTheme] = useState(getInitialTheme);
  const [isMounted, setIsMounted] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(getInitialSoundState);

  // Apply theme and grid state to the DOM
  useEffect(() => {
    if (!isMounted) {
      setIsMounted(true);
      return;
    }

    // Apply theme
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }

    // Apply grid state
    const canvasContainer = document.querySelector('.canvas-container');
    if (canvasContainer) {
      if (showGrid) {
        canvasContainer.classList.add('show-grid');
      } else {
        canvasContainer.classList.remove('show-grid');
      }
    }

    // Save to localStorage
    try {
      localStorage.setItem('theme', theme);
      localStorage.setItem('showGrid', JSON.stringify(showGrid));
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
    // Apply sound state
    if (soundEnabled) {
      soundManager.enable();
    } else {
      soundManager.disable();
    }

    // Save to localStorage
    try {
      localStorage.setItem('theme', theme);
      localStorage.setItem('showGrid', JSON.stringify(showGrid));
      localStorage.setItem('soundEnabled', JSON.stringify(soundEnabled));
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  }, [theme, showGrid, soundEnabled, isMounted]);

  const handleGridToggle = useCallback(() => {
    setShowGrid(prev => !prev);
  }, []);

  const handleThemeChange = useCallback((e) => {
    setTheme(e.target.value);
  }, []);

  const handleSoundChange = useCallback((e) => {
    const val = e.target.value === 'on';
    setSoundEnabled(val);
  }, []);

  if (!isMounted) {
    return <div>Loading settings...</div>;
  }

  return (
    <div className="options-container">
      <h3>Display Settings</h3>
      
      <div className="option-item">
        <label className="option-label option-flex-row">
          <span className="option-text">Theme:</span>
          <select 
            value={theme} 
            onChange={handleThemeChange} 
            className="theme-select"
            aria-label="Select theme"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </label>
      </div>

      <div className="option-item">
        <label className="option-label option-flex-row">
          <span className="option-text">Sound effects:</span>
          <select
            value={soundEnabled ? 'on' : 'off'}
            onChange={handleSoundChange}
            className="theme-select"
            aria-label="Toggle sound effects"
          >
            <option value="on">On</option>
            <option value="off">Off</option>
          </select>
        </label>
      </div>

      <div className="option-item">
        <label className="option-label option-flex-row">
          <div className={`toggle-switch ${showGrid ? 'active' : ''}`}>
            <input
              type="checkbox"
              checked={showGrid}
              onChange={handleGridToggle}
              className="toggle-input"
              aria-label="Toggle grid visibility"
            />
            <span className={`toggle-slider ${showGrid ? 'active' : ''}`}></span>
          </div>
          <span className="option-text">Show grid on canvas</span>
        </label>
      </div>

      <style jsx>{`
        .options-container {
          padding: 1rem;
        }
        .theme-select {
          margin-left: 1rem;
          padding: 0.25rem 0.5rem;
          border-radius: 4px;
          border: 1px solid var(--light-blue);
          background-color: var(--bg-color);
          color: var(--text-main) !important; /* Force text color */
          cursor: pointer;
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
          padding-right: 1.5rem; /* Space for dropdown arrow */
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%23fff' viewBox='0 0 24 24'%3E%3Cpath d='M7 10l5 5 5-5z'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          background-size: 12px;
        }
        /* Ensure dropdown options are visible in dark theme */
        .theme-select option {
          background-color: var(--bg-color);
          color: var(--text-main);
        }
        .theme-select:focus {
          outline: 2px solid var(--orange);
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
};

export default Options;
