import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/* ─────────────────────────────────────────────────────────────
   Painful scroll interceptor
   Each wheel event is throttled to one per 600 ms and moves
   only 20 px. The page crawls no matter how fast you scroll.
───────────────────────────────────────────────────────────── */
const TINY_STEP   = 20;   // px per allowed scroll event
const THROTTLE_MS = 300git a;  // ms lockout after each step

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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
