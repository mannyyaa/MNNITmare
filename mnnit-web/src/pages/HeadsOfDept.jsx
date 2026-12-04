import React, { useState, useRef, useCallback, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

const HODS = [
  { sno:'1.',  dept:'Applied Mechanics',                   name:'Prof. A. R. Paul' },
  { sno:'2.',  dept:'Biotechnology',                       name:'Prof. Seema Nara' },
  { sno:'3.',  dept:'Chemical Engineering',                name:'Dr. Dipesh Shikchand Patle' },
  { sno:'4.',  dept:'Chemistry',                           name:'Dr. Tamal Ghosh' },
  { sno:'5.',  dept:'Civil Engineering',                   name:'Prof. Laxmi Kant Mishra' },
  { sno:'6.',  dept:'Computer Science & Engineering',      name:'Prof. Mayank Pandey' },
  { sno:'7.',  dept:'Electrical Engineering',              name:'Prof. Nitin Singh' },
  { sno:'8.',  dept:'Electronics & Communication Engineering', name:'Prof. Basant Kumar' },
  { sno:'9.',  dept:'Humanities & Social Sciences',        name:'Prof. Ravindra Tripathi' },
  { sno:'10.', dept:'Mathematics',                         name:'Prof. Pramod Kumar Yadav' },
  { sno:'11.', dept:'Mechanical Engineering',              name:'Prof. Rajeev Srivastava' },
  { sno:'12.', dept:'Physics',                             name:'Prof. Animesh Kumar Ojha' },
  { sno:'13.', dept:'School of Management Studies',        name:'Prof. G. P. Sahu' },
];

/* ── Target swipe parameters ──────────────────────────────────
   The card must travel the full slot (SLOT_W px) in TARGET_MS ± TOLERANCE ms.
   Tolerance is tight to make it hard.                          */
const SLOT_W     = 320;   // px — width of the card reader slot
const CARD_W     = 80;    // px — width of the card
const TARGET_MS  = 1200;  // ms — ideal swipe duration
const TOLERANCE  = 80;    // ms — allowed deviation (±)
const MAX_TRIES_BEFORE_HINT = 4;

const STYLE = `
  @keyframes reader-glow-ok  { 0%,100%{box-shadow:0 0 0 0 #27ae60} 50%{box-shadow:0 0 18px 6px #27ae60} }
  @keyframes reader-glow-bad { 0%,100%{box-shadow:0 0 0 0 #c00}    50%{box-shadow:0 0 18px 6px #c00} }
  @keyframes card-shake { 0%,100%{transform:translateX(var(--cx))} 25%{transform:translateX(calc(var(--cx) - 6px))} 75%{transform:translateX(calc(var(--cx) + 6px))} }
  @keyframes slot-pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
  .card-reader-slot {
    position: relative;
    width: ${SLOT_W}px;
    height: 54px;
    background: repeating-linear-gradient(90deg,#1a1a2e,#1a1a2e 2px,#16213e 2px,#16213e 12px);
    border-radius: 8px;
    border: 3px solid #35b0bd;
    overflow: hidden;
    cursor: ew-resize;
    touch-action: none;
  }
  .card-reader-slot::before {
    content: '';
    position: absolute;
    left: 0; top: 50%;
    width: 100%; height: 2px;
    background: linear-gradient(90deg, transparent, rgba(53,176,189,0.6), transparent);
    transform: translateY(-50%);
    animation: slot-pulse 1.8s infinite;
  }
  .swipe-card {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: ${CARD_W}px;
    height: 42px;
    background: linear-gradient(135deg, #003580, #35b0bd);
    border-radius: 5px;
    border: 1px solid rgba(255,255,255,0.3);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-size: 9px; letter-spacing: 0.08em;
    font-family: 'Courier New', monospace;
    box-shadow: 0 2px 8px rgba(0,0,0,0.5);
    cursor: ew-resize;
    user-select: none;
  }
  .speed-bar-track {
    width: ${SLOT_W}px;
    height: 10px;
    background: #eee;
    border-radius: 5px;
    overflow: hidden;
    margin: 6px 0;
    position: relative;
  }
  .speed-bar-fill {
    height: 100%;
    border-radius: 5px;
    transition: width 0.1s, background 0.2s;
  }
  .target-zone {
    position: absolute;
    top: 0; height: 100%;
    background: rgba(39,174,96,0.35);
    border-left: 2px solid #27ae60;
    border-right: 2px solid #27ae60;
    border-radius: 3px;
  }
`;

if (!document.getElementById('hod-style')) {
  const tag = document.createElement('style');
  tag.id = 'hod-style';
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

/* Convert ms to a speed label */
function speedLabel(ms) {
  if (ms < TARGET_MS - TOLERANCE * 3) return 'WAY too fast';
  if (ms < TARGET_MS - TOLERANCE)     return 'Too fast';
  if (ms > TARGET_MS + TOLERANCE * 3) return 'WAY too slow';
  if (ms > TARGET_MS + TOLERANCE)     return 'Too slow';
  return 'Perfect';
}

function speedColor(ms) {
  if (Math.abs(ms - TARGET_MS) <= TOLERANCE) return '#27ae60';
  if (Math.abs(ms - TARGET_MS) <= TOLERANCE * 2) return '#e67e22';
  return '#c00';
}

/* Map duration to a 0-100 "speed score" for the bar.
   100 = max fast, 0 = stopped, target ≈ 50 */
function durationToBarPct(ms) {
  // Map: 0ms→100, TARGET*4→0
  const pct = 100 - (ms / (TARGET_MS * 4)) * 100;
  return Math.max(0, Math.min(100, pct));
}

const TARGET_PCT     = durationToBarPct(TARGET_MS);
const TOLERANCE_PCT  = durationToBarPct(TARGET_MS - TOLERANCE) - TARGET_PCT; // half-width in %

export default function HeadsOfDept() {
  const [unlocked, setUnlocked]   = useState(false);
  const [cardX, setCardX]         = useState(0);         // 0 = left edge
  const [dragging, setDragging]   = useState(false);
  const [lastResult, setLast]     = useState(null);      // {ms, label, color}
  const [attempts, setAttempts]   = useState(0);
  const [readerState, setReader]  = useState('idle');    // idle | ok | bad
  const [showHint, setShowHint]   = useState(false);

  const startX   = useRef(0);
  const startMs  = useRef(0);
  const slotRef  = useRef(null);

  const maxTravel = SLOT_W - CARD_W;

  /* ── Pointer events ── */
  const onPointerDown = useCallback((e) => {
    e.preventDefault();
    slotRef.current?.setPointerCapture(e.pointerId);
    setDragging(true);
    startX.current  = e.clientX;
    startMs.current = Date.now();
    setCardX(0);
    setLast(null);
    setReader('idle');
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!dragging) return;
    const dx = Math.max(0, Math.min(maxTravel, e.clientX - startX.current));
    setCardX(dx);
  }, [dragging, maxTravel]);

  const onPointerUp = useCallback((e) => {
    if (!dragging) return;
    setDragging(false);
    const dx  = e.clientX - startX.current;
    const ms  = Date.now() - startMs.current;
    const att = attempts + 1;
    setAttempts(att);

    // Must have swiped at least 80% of slot width
    if (dx < maxTravel * 0.8) {
      setLast({ ms: null, label: 'Incomplete swipe — go all the way across!', color: '#c00' });
      setReader('bad');
      setCardX(0);
      return;
    }

    const label = speedLabel(ms);
    const color = speedColor(ms);
    setLast({ ms, label, color });

    if (Math.abs(ms - TARGET_MS) <= TOLERANCE) {
      setReader('ok');
      setTimeout(() => setUnlocked(true), 600);
    } else {
      setReader('bad');
      setTimeout(() => setCardX(0), 400);
    }

    if (att >= MAX_TRIES_BEFORE_HINT) setShowHint(true);
  }, [dragging, attempts, maxTravel]);

  /* cleanup */
  useEffect(() => {
    if (!dragging) return;
    const up = (e) => onPointerUp(e);
    window.addEventListener('pointerup', up);
    return () => window.removeEventListener('pointerup', up);
  }, [dragging, onPointerUp]);

  const barPct   = dragging ? durationToBarPct(Date.now() - startMs.current) : (lastResult?.ms ? durationToBarPct(lastResult.ms) : TARGET_PCT);
  const barColor = lastResult ? lastResult.color : '#35b0bd';

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Head of Departments</h1>
            </div>

            {unlocked ? (
              <div>
                <div style={{ background: '#e8fff0', border: '1px solid #27ae60', borderRadius: 4, padding: '10px 14px', marginBottom: 16, fontSize: 12, color: '#145a32' }}>
                  ✅ Card accepted. Access granted after {attempts} attempt{attempts !== 1 ? 's' : ''}.
                </div>
                <table className="data-table" style={{ width: '100%' }}>
                  <thead><tr><th>S.No.</th><th>Department</th><th>Name</th></tr></thead>
                  <tbody>
                    {HODS.map((h, i) => (
                      <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                        <td style={{ fontWeight: 'bold', color: '#003580' }}>{h.sno}</td>
                        <td>{h.dept}</td>
                        <td>{h.name}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, padding: '24px 0' }}>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 32, marginBottom: 6 }}>💳</div>
                  <div style={{ fontSize: 14, fontWeight: 'bold', color: '#003580', marginBottom: 4 }}>
                    Card Reader Authentication Required
                  </div>
                  <div style={{ fontSize: 11, color: '#888', maxWidth: 360 }}>
                    Swipe your institutional card through the reader at <strong>exactly the right speed</strong> to access this page.
                  </div>
                </div>

                {/* Speed bar with target zone */}
                <div style={{ width: SLOT_W }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#aaa', marginBottom: 2 }}>
                    <span>← Slower</span>
                    <span>Faster →</span>
                  </div>
                  <div className="speed-bar-track">
                    <div className="target-zone" style={{
                      left: `${TARGET_PCT - TOLERANCE_PCT}%`,
                      width: `${TOLERANCE_PCT * 2}%`,
                    }} />
                    <div className="speed-bar-fill" style={{
                      width: `${lastResult?.ms ? durationToBarPct(lastResult.ms) : TARGET_PCT}%`,
                      background: barColor,
                    }} />
                  </div>
                  <div style={{ fontSize: 10, color: '#aaa', textAlign: 'center' }}>
                    Green zone = target speed
                  </div>
                </div>

                {/* Card reader slot */}
                <div
                  ref={slotRef}
                  className="card-reader-slot"
                  style={{
                    animation: readerState === 'ok'  ? 'reader-glow-ok 0.6s ease'  :
                                readerState === 'bad' ? 'reader-glow-bad 0.4s ease' : 'none',
                  }}
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                >
                  <div
                    className="swipe-card"
                    style={{ left: cardX }}
                  >
                    MNNIT ID
                  </div>
                </div>

                <div style={{ fontSize: 11, color: '#aaa', fontFamily: 'Comic Sans MS, cursive' }}>
                  ← Drag the card right to swipe →
                </div>

                {/* Result feedback */}
                {lastResult && (
                  <div style={{
                    padding: '10px 20px',
                    borderRadius: 4,
                    background: lastResult.color === '#27ae60' ? '#e8fff0' : '#fff0f0',
                    border: `1px solid ${lastResult.color}`,
                    color: lastResult.color,
                    fontWeight: 'bold',
                    fontSize: 14,
                    textAlign: 'center',
                  }}>
                    {lastResult.label}
                    {lastResult.ms && (
                      <div style={{ fontSize: 10, fontWeight: 'normal', color: '#888', marginTop: 3 }}>
                        Your swipe: {lastResult.ms}ms &nbsp;|&nbsp; Target: {TARGET_MS}ms &nbsp;|&nbsp; Tolerance: ±{TOLERANCE}ms
                      </div>
                    )}
                  </div>
                )}

                {/* Hint after several failed attempts */}
                {showHint && (
                  <div style={{ fontSize: 11, color: '#e67e22', fontFamily: 'Comic Sans MS, cursive', textAlign: 'center', maxWidth: 320 }}>
                    💡 Hint: aim for a medium, deliberate swipe — not too casual, not rushed.
                    The green zone on the bar is your target.
                    Attempts so far: {attempts}.
                  </div>
                )}

                <div style={{ fontSize: 10, color: '#ccc' }}>Attempts: {attempts}</div>
              </div>
            )}
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
}
