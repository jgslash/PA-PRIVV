import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Grip, X } from 'lucide-react';
import drag from './drag.js';
import soundManager from '../../utils/sound.js';
import Account from './sections/account/account.jsx';
import Rules from './sections/rules.jsx';
import Credits from './sections/credits.jsx';
import Options from './sections/options.jsx';

const sections = [
  "ModTools",
  "Account",
  "Rankings",
  "Rules",
  "Credits",
  "Options",
  "Overlay",
];

const sectionElements = [
  null, 
  <Account />, 
  null, 
  <Rules />, 
  <Credits />, 
  <Options />,
  null
];

function Section({ name }) {
  return sectionElements[sections.indexOf(name)];
}

const SettingsMenu = () => {
  const [activeSection, setActiveSection] = useState("ModTools");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      drag("menu-drag-grip", "menu");
    }
  }, [isOpen]);

  useEffect(() => {
    window.openSettingsTo = (section, subsection) => {
      try {
        setIsOpen(true);
        if (sections.includes(section)) {
          setActiveSection(section);
        }
        if (section === 'Account' && subsection) {
          window.dispatchEvent(new CustomEvent('open-account-subsection', { detail: { subsection } }));
        }
      } catch (_) { /* no-op */ }
    };
    return () => {
      if (window.openSettingsTo) delete window.openSettingsTo;
    };
  }, []);

  // Global 'M' key to toggle sound effects with toast
  useEffect(() => {
    const showToast = (text) => {
      try {
        const id = 'pixel-sfx-toast';
        let el = document.getElementById(id);
        if (el) el.remove();
        el = document.createElement('div');
        el.id = id;
        el.textContent = text;
        el.setAttribute('role', 'status');
        el.style.position = 'fixed';
        el.style.top = '12px';
        el.style.left = '50%';
        el.style.transform = 'translateX(-50%)';
        el.style.padding = '6px 10px';
        el.style.background = '#ffffff';
        el.style.color = '#000000';
        el.style.border = '1px solid #000000';
        el.style.borderRadius = '6px';
        el.style.boxShadow = '0 2px 6px rgba(0,0,0,0.15)';
        el.style.fontSize = '12px';
        el.style.zIndex = '99999';
        el.style.opacity = '1';
        el.style.transition = 'opacity 500ms ease';
        document.body.appendChild(el);
        // Fade out near the end
        setTimeout(() => {
          el.style.opacity = '0';
        }, 4500);
        // Remove after fade
        setTimeout(() => {
          el.remove();
        }, 5000);
      } catch (_) { /* no-op */ }
    };

    const onKeyDown = (e) => {
      if (e.key?.toLowerCase() === 'm' && !e.altKey && !e.ctrlKey && !e.metaKey) {
        // Toggle sound enabled state
        const currentlyEnabled = !!soundManager.enabled;
        const next = !currentlyEnabled;
        if (next) {
          soundManager.enable();
          try { localStorage.setItem('soundEnabled', 'true'); } catch (_) {}
          showToast('Pixel Sound Effect Turned On');
        } else {
          soundManager.disable();
          try { localStorage.setItem('soundEnabled', 'false'); } catch (_) {}
          showToast('Pixel Sound Effect Turned Off');
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenMenu = () => {
    if (!isOpen) {
      soundManager.play('menuOpen');
      setIsOpen(true);
    }
  };

  const handleCloseMenu = () => {
    soundManager.play('menuClose');
    setIsOpen(false);
  };

  const handleSectionChange = (section) => {
    soundManager.play('buttonClick');
    setActiveSection(section);
  };

  return (
    <div className="settings-menu">
      <button className="ui-button settings-menu-btn" onClick={handleOpenMenu}>
        <Settings size={28} color="currentColor" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="menu"
            className="settings-menu-content"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
          >
            <button id="menu-drag-grip" className="icon-btn grip-btn">
              <Grip size={24} />
            </button>
            <button
              className="icon-btn close-btn"
              onClick={handleCloseMenu}
            >
              <X size={24} />
            </button>
            <div className="menu-header">
              <style jsx>{`
                @keyframes spin {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                .menu-icon {
                  display: inline-flex;
                  align-items: center;
                  margin-right: 8px;
                }
                .menu-text {
                  margin-left: 8px;
                }
                .menu-icon svg { width: 20px; height: 20px; display: block; }
              `}</style>
              <h2>
                <span className="menu-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings-icon lucide-settings">
                    <path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                </span>
                <span className="menu-text">Menu</span>
              </h2>
            </div>
            <div className="menu-body">
              <nav className="menu-nav">
                {sections.map((section) => (
                  <button
                    key={section}
                    className={`menu-nav-btn ${
                      activeSection === section ? "active" : null
                    }`}
                    onClick={() => handleSectionChange(section)}
                  >
                    {section}
                  </button>
                ))}
              </nav>
              <motion.div
                key={activeSection}
                className="menu-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Section name={activeSection} />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SettingsMenu;