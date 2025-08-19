import socket from './socket';
import { canvas, coords, mouse, selectedColor } from '@/shared.js';
import soundManager from '../utils/sound.js';

// --- Lightweight cached auth check ---
let cachedSignedIn = undefined;
async function isSignedIn() {
  if (cachedSignedIn !== undefined) return cachedSignedIn;
  try {
    const res = await fetch('/api/user/me', { credentials: 'include' });
    cachedSignedIn = res.ok;
    return cachedSignedIn;
  } catch (_) {
    cachedSignedIn = false;
    return false;
  }
}

// --- One-time style injector for popup/effects ---
let stylesInjected = false;
let authPopupOpen = false;
function ensureStyles() {
  if (stylesInjected) return;
  const style = document.createElement('style');
  style.textContent = `
    .auth-popup-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.35); display: flex; align-items: center; justify-content: center; z-index: 10000; }
    .auth-popup { background: #fff; color: #111; padding: 16px 20px; border-radius: 10px; box-shadow: 0 10px 30px rgba(0,0,0,0.2); font-family: system-ui, sans-serif; max-width: 320px; text-align: center; }
    .auth-popup .btn-row { display: flex; gap: 8px; justify-content: center; margin-top: 12px; flex-wrap: wrap; }
    .auth-popup button { padding: 8px 12px; border-radius: 8px; border: 1px solid #ddd; background: #f7f7f7; cursor: pointer; }
    .auth-popup button.redirect { background: #4f46e5; color: #fff; border-color: #4f46e5; }
    .place-ripple { position: fixed; width: 8px; height: 8px; border-radius: 9999px; pointer-events: none; background: rgba(255,255,255,0.9); box-shadow: 0 0 0 2px rgba(255,255,255,0.9), 0 0 12px rgba(0,0,0,0.2); transform: translate(-50%, -50%) scale(1); opacity: 1; animation: rippleOut 420ms ease-out forwards; z-index: 9999; }
    @keyframes rippleOut { to { opacity: 0; transform: translate(-50%, -50%) scale(2.2); } }
  `;
  document.head.appendChild(style);
  stylesInjected = true;
}

// --- Popup for unsigned users ---
function showAuthRequiredPopup() {
  ensureStyles();
  if (authPopupOpen || document.getElementById('auth-popup-backdrop')) return;
  authPopupOpen = true;
  const backdrop = document.createElement('div');
  backdrop.id = 'auth-popup-backdrop';
  backdrop.className = 'auth-popup-backdrop';
  const modal = document.createElement('div');
  modal.className = 'auth-popup';
  modal.innerHTML = `
    <div style="margin-bottom:8px;">Sorry! You need an account to be able to place! Please click the "redirect" button to go to the account section!</div>
    <div class="btn-row">
      <button type="button" class="ok">OK</button>
      <button type="button" class="redirect">Redirect</button>
    </div>
  `;
  const okBtn = modal.querySelector('button.ok');
  const redirectBtn = modal.querySelector('button.redirect');
  const close = () => { authPopupOpen = false; backdrop.remove(); };
  okBtn.addEventListener('click', close);
  redirectBtn.addEventListener('click', () => {
    try {
      // Open Settings -> Account and switch to Sign-Up tab
      window.openSettingsTo?.('Account', 'Sign-Up');
    } catch (_) { /* ignore */ }
    close();
  });
  backdrop.addEventListener('click', (e) => { if (e.target === backdrop) close(); });
  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);
}


// --- Ripple animation near mouse position ---
function spawnPlaceEffect(px, py) {
  ensureStyles();
  const dot = document.createElement('div');
  dot.className = 'place-ripple';
  dot.style.left = `${px}px`;
  dot.style.top = `${py}px`;
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 500);
}

export default async function pixelPlacer() {
  const color = selectedColor.value || [255, 0, 0];
  // If a modal is already open, ignore repeated clicks (prevents stacking)
  if (authPopupOpen) return;

  // Feedback always: gentle sound (respects global toggle) + ripple at cursor
  soundManager.play('pixelPlace');
  spawnPlaceEffect(mouse.x, mouse.y);

  // Gate: require signed-in session (after feedback)
  if (!(await isSignedIn())) {
    showAuthRequiredPopup();
    return;
  }

  if (process.env.NODE_ENV === 'development') {
    console.log('[client] emitting place', { canvas: canvas.selected, x: coords.mx, y: coords.my, color });
  }
  socket.emit('place', { canvas: canvas.selected, x: coords.mx, y: coords.my, color });
}