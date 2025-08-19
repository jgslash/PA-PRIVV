import { useState, useEffect } from 'react';

const Options = () => {
  const [showGrid, setShowGrid] = useState(() => {
    const saved = localStorage.getItem('showGrid');
    return saved ? JSON.parse(saved) : false;
  });
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  const handleGridToggle = () => {
    const newState = !showGrid;
    setShowGrid(newState);
    localStorage.setItem('showGrid', JSON.stringify(newState));
  };

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (newTheme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  };

  // Ensure theme is applied on mount
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
  }, [theme]);

  return (
    <div>
      <h3>Options</h3>
      <div className="option-item">
        <label className="option-label option-flex-row">
          <span className="option-text">Theme:</span>
          <select value={theme} onChange={handleThemeChange} style={{marginLeft: '1rem'}}>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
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
            />
            <span className={`toggle-slider ${showGrid ? 'active' : ''}`}></span>
          </div>
          <span className="option-text">Turn this on/off to see the grid on the map.</span>
        </label>
      </div>
    </div>
  );
};

export default Options;
