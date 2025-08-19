class SoundManager {
  constructor() {
    this.enabled = true;
    this.volume = 0.3;
    this.audioContext = null;
    this.init();
  }

  // Gentle tone for pixel placement
  playPixelPlaceSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(340, this.audioContext.currentTime + 0.07);

    gainNode.gain.setValueAtTime(0.0001, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.16, this.audioContext.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, this.audioContext.currentTime + 0.22);

    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.24);
  }

  // Gentle, calming tone for color selection
  playColorSelectSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);

    // Soft sine blip, very low volume
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(320, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(360, this.audioContext.currentTime + 0.06);

    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    // Quieter than other UI sounds
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.18, this.audioContext.currentTime + 0.04);
    gainNode.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.14);

    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.16);
  }

  init() {
    this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  playMenuOpenSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(600, this.audioContext.currentTime + 0.15);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, this.audioContext.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.25);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.25);
  }

  playMenuCloseSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(600, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(300, this.audioContext.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, this.audioContext.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.25);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.25);
  }

  playButtonClickSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(500, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, this.audioContext.currentTime + 0.08);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, this.audioContext.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.15);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.15);
  }

  playPaletteToggleSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(350, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(450, this.audioContext.currentTime + 0.12);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.3, this.audioContext.currentTime + 0.08);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.18);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.18);
  }

  playNotificationSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime);
    oscillator.frequency.setValueAtTime(500, this.audioContext.currentTime + 0.15);
    oscillator.frequency.setValueAtTime(400, this.audioContext.currentTime + 0.3);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.4, this.audioContext.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.35);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.35);
  }

  playChatToggleSound() {
    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.frequency.setValueAtTime(300, this.audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(500, this.audioContext.currentTime + 0.2);
    
    gainNode.gain.setValueAtTime(0, this.audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.35, this.audioContext.currentTime + 0.12);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
    
    oscillator.start();
    oscillator.stop(this.audioContext.currentTime + 0.3);
  }

  play(soundName) {
    if (!this.enabled) return;
    
    try {
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }
      
      switch (soundName) {
        case 'menuOpen':
          this.playMenuOpenSound();
          break;
        case 'menuClose':
          this.playMenuCloseSound();
          break;
        case 'buttonClick':
          this.playButtonClickSound();
          break;
        case 'paletteToggle':
          this.playPaletteToggleSound();
          break;
        case 'notification':
          this.playNotificationSound();
          break;
        case 'chatToggle':
          this.playChatToggleSound();
          break;
        case 'pixelPlace':
          this.playPixelPlaceSound();
          break;
        case 'colorSelect':
          this.playColorSelectSound();
          break;
        default:
          console.warn('Unknown sound:', soundName);
      }
    } catch (error) {
      console.warn('Sound playback failed:', error);
    }
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  toggle() {
    this.enabled = !this.enabled;
  }

  enable() {
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
  }
}

const soundManager = new SoundManager();
export default soundManager;
