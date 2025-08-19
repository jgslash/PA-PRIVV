import { useEffect, useState } from 'react';
import UI from '@/ui/ui.jsx';
import Viewport from '@/viewport.jsx';

function App() {
  // Show overlay by default; fade it out on click, then unmount
  const [showOverlay, setShowOverlay] = useState(true);
  const [isFading, setIsFading] = useState(false);
  const [showEgg, setShowEgg] = useState(false);
  const [showDopa, setShowDopa] = useState(false);

  const onStart = () => {
    if (isFading || !showOverlay) return;
    setIsFading(true);
    // Wait for CSS transition to finish before unmounting
    setTimeout(() => setShowOverlay(false), 900);
  };

  useEffect(() => {
    if (!showEgg) return;
    const t = setTimeout(() => setShowEgg(false), 2200);
    return () => clearTimeout(t);
  }, [showEgg]);

  useEffect(() => {
    if (!showDopa) return;
    const t = setTimeout(() => setShowDopa(false), 1600);
    return () => clearTimeout(t);
  }, [showDopa]);

  const playDopamineSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      // Envelope settings
      const now = ctx.currentTime;
      const attack = 0.005;
      const decay = 0.2;
      const release = 0.2;

      // Two slight detuned oscillators for a juicy click-chime
      const freqs = [880, 1320];
      const gainMaster = ctx.createGain();
      gainMaster.gain.value = 0.0;
      gainMaster.connect(ctx.destination);

      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        // tiny detune for richness
        osc.detune.setValueAtTime(i === 0 ? -5 : 7, now);
        // Envelope
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.7, now + attack);
        gain.gain.exponentialRampToValueAtTime(0.001, now + attack + decay);
        // Routing
        osc.connect(gain);
        gain.connect(gainMaster);
        osc.start(now);
        osc.stop(now + attack + decay + release);
      });

      // Master slight fade to avoid clicks
      gainMaster.gain.setValueAtTime(1.0, now);
      gainMaster.gain.exponentialRampToValueAtTime(0.001, now + attack + decay + release);

      // Auto-close the context shortly after
      setTimeout(() => ctx.close().catch(() => {}), (attack + decay + release) * 1000 + 50);
    } catch (e) {
      // noop if audio fails
    }
  };

  return (
    <div className="App">
      {/* Game renders underneath; overlay sits on top until dismissed */}
      <UI />
      <Viewport />

      {showOverlay && (
        <div
          className={`start-overlay${isFading ? ' fade-out' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label="Start screen"
        >
          <div className="start-card">
            <div className="start-header">
              <img
                className="start-logo"
                src="/logo192.png"
                alt="PixelArea logo"
                role="button"
                aria-label="Spin the globe"
                tabIndex={0}
                onClick={() => { playDopamineSound(); setShowDopa(true); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { playDopamineSound(); setShowDopa(true); } }}
              />
              <h1 className="start-title">Welcome to the world of PixelArea!</h1>
            </div>
            <div className="start-title-underline" />
            <p className="start-desc">
              Hello, guest! Let’s get you started on our journey. PixelArea is an original pixel game designed for
              collaborative creativity. Build something new and exciting, together. Above all, it’s fun, fair, and
              secure. Inspired by r/place, this shared canvas invites you to claim a spot, coordinate with others,
              and defend your art or faction. Take a breath, pick your color, and make your mark.
            </p>
            <div className="start-punch">This... This is YOUR PixelArea. Make sure its well defended!</div>
            <button className="start-btn" onClick={onStart}>
              Start Placing Pixels!
            </button>
            {/* Hidden clickable space for easter egg */}
            <div
              className="egg-tap-zone"
              role="button"
              aria-label="Hidden fun fact"
              tabIndex={0}
              onClick={() => setShowEgg(true)}
              onKeyDown={(e) => (e.key === 'Enter' ? setShowEgg(true) : null)}
            />
            <a
              className="discord-btn"
              href="https://discord.gg/7bKBwfwVZ9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Join our Discord"
            >
              <svg className="discord-icon" width="22" height="22" viewBox="0 0 245 240" aria-hidden="true">
                <path fill="currentColor" d="M104.4 104.9c-5.7 0-10.2 5-10.2 11.1 0 6.1 4.6 11.1 10.2 11.1 5.7 0 10.2-5 10.2-11.1.1-6.1-4.5-11.1-10.2-11.1zm36.2 0c-5.7 0-10.2 5-10.2 11.1 0 6.1 4.6 11.1 10.2 11.1 5.7 0 10.2-5 10.2-11.1 0-6.1-4.5-11.1-10.2-11.1z"/>
                <path fill="currentColor" d="M222.5 0H22.5C10.1 0 0 10.1 0 22.5v195c0 12.4 10.1 22.5 22.5 22.5h170.1l-7.9-27.4 19 17.6 18 16.6 32.2 28.2V22.5C254.9 10.1 244.8 0 232.4 0h-9.9zM163.8 162s-4.6-5.5-8.5-10.4c16.9-4.8 23.3-15.4 23.3-15.4-5.3 3.4-10.4 5.8-15 7.5-6.5 2.7-12.8 4.5-18.9 5.5-12.5 2.3-24 1.7-33.8-.1-7.4-1.4-13.7-3.5-18.9-5.5-2.9-1.1-6.1-2.4-9.3-4.1-.4-.2-.9-.4-1.3-.6-.3-.2-.5-.3-.6-.4-.3-.2-.5-.3-.5-.3s6.2 10.3 22.7 15.3c-3.9 4.9-8.6 10.7-8.6 10.7-28.4-.9-39.2-19.6-39.2-19.6 0-41.6 18.7-75.4 18.7-75.4 18.7-14 36.5-13.6 36.5-13.6l1.3 1.6c-23.5 6.8-34.3 17.1-34.3 17.1s2.9-1.6 7.7-3.8c14-6.2 25.1-7.9 29.6-8.3.8-.1 1.5-.2 2.3-.2 8.2-1.1 17.4-1.4 27.1-.3 12.7 1.5 26.4 5.3 40.3 13.1 0 0-10.3-9.8-32.5-16.6l1.8-2s17.8-.4 36.5 13.6c0 0 18.7 33.8 18.7 75.4 0-.1-10.9 18.6-39.3 19.5z"/>
              </svg>
              <span>Join our Discord</span>
            </a>
          </div>
        </div>
      )}
      {showEgg && (
        <div className="egg-toast" role="status" aria-live="polite">
          Did you know... The world is round?!
        </div>
      )}
      {showDopa && (
        <div className="egg-toast" role="status" aria-live="polite">
          Here is your daily dopamine boost lol
        </div>
      )}
    </div>
  );
}

export default App;