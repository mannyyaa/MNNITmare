import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/* Disable Tab key navigation */
window.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') e.preventDefault();
});


   Each wheel event is throttled to one per 600 ms and moves
   only 20 px. The page crawls no matter how fast you scroll.
───────────────────────────────────────────────────────────── */
const TINY_STEP   = 20;   // px per allowed scroll event
const THROTTLE_MS = 300;  // ms lockout after each step

let lastScrollTime = 0;

window.addEventListener('wheel', (e) => {
  e.preventDefault();
  const now = Date.now();
  if (now - lastScrollTime < THROTTLE_MS) return; // ignore rapid events
  lastScrollTime = now;
  const dir = e.deltaY >= 0 ? 1 : -1;
  window.scrollBy({ top: dir * TINY_STEP, behavior: 'instant' });
}, { passive: false });

// Touch: same throttle
let lastTouchScrollTime = 0;
let touchStartY = null;

window.addEventListener('touchstart', (e) => {
  touchStartY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  e.preventDefault();
  const now = Date.now();
  if (now - lastTouchScrollTime < THROTTLE_MS) return;
  if (touchStartY === null) return;
  const delta = touchStartY - e.touches[0].clientY;
  if (Math.abs(delta) < 8) return;
  lastTouchScrollTime = now;
  touchStartY = e.touches[0].clientY;
  window.scrollBy({ top: (delta > 0 ? 1 : -1) * TINY_STEP, behavior: 'instant' });
}, { passive: false });

window.addEventListener('touchend', () => { touchStartY = null; });

/* ─────────────────────────────────────────────────────────────
   Background flicker
   While the mouse is over the bare page background (outside the
   1180px content column) the background rapidly cycles through
   garish colours. Works by checking cursor X against the content
   container edges, which are the only exposed background area.
───────────────────────────────────────────────────────────── */
const FLICKER_COLORS = [
  '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff',
  '#ff6600', '#9900ff', '#00ff99', '#ff0066', '#66ff00', '#0066ff',
  '#ff99cc', '#ccff00', '#ff3300', '#33ccff', '#cc00ff', '#ffcc00',
  '#00ccff', '#ff0099', '#99ff00', '#ff4400', '#6600ff', '#00ff66',
  '#ffffff', '#ff2222', '#22ff22', '#2222ff', '#ffaa00', '#aa00ff',
];

const bgEl = document.getElementById('bg-flicker');
let flickerInterval = null;
let colorIdx = 0;

const startFlicker = () => {
  if (flickerInterval) return;
  flickerInterval = setInterval(() => {
    colorIdx = (colorIdx + 1) % FLICKER_COLORS.length;
    if (bgEl) bgEl.style.background = FLICKER_COLORS[colorIdx];
  }, 55);
};

const stopFlicker = () => {
  clearInterval(flickerInterval);
  flickerInterval = null;
  if (bgEl) bgEl.style.background = 'transparent';
};

document.addEventListener('mousemove', (e) => {
  const CONTENT_MAX_W = 1180;
  const sidePad = 10;
  const leftEdge  = (window.innerWidth - CONTENT_MAX_W) / 2 - sidePad;
  const rightEdge = (window.innerWidth + CONTENT_MAX_W) / 2 + sidePad;

  // On narrow screens content fills full width — nothing to hover
  if (window.innerWidth <= CONTENT_MAX_W + sidePad * 2) {
    stopFlicker();
    return;
  }

  if (e.clientX < leftEdge || e.clientX > rightEdge) {
    startFlicker();
  } else {
    stopFlicker();
  }
});

document.addEventListener('mouseleave', stopFlicker);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
