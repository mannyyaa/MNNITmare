import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/* ─────────────────────────────────────────────────────────
   Escape destinations — spread across safe viewport area
───────────────────────────────────────────────────────── */
const ESCAPE_SPOTS = [
  { top: '8%',  left: '5%'  },
  { top: '8%',  left: '70%' },
  { top: '75%', left: '60%' },
  { top: '70%', left: '10%' },
  { top: '45%', left: '80%' },
  { top: '15%', left: '40%' },
  { top: '82%', left: '35%' },
  { top: '30%', left: '5%'  },
  { top: '55%', left: '55%' },
  { top: '20%', left: '60%' },
  { top: '60%', left: '25%' },
  { top: '88%', left: '50%' },
];

/* Each button gets a different starting offset into ESCAPE_SPOTS
   so they don't all fly to the same spot at once */
function getSpots(seed) {
  return ESCAPE_SPOTS.map((_, i) => ESCAPE_SPOTS[(i + seed) % ESCAPE_SPOTS.length]);
}

/* ─────────────────────────────────────────────────────────
   ShuffleButton
   Floats away 3–4 times on hover, then settles and lets
   the user click through to the real href / navigate path.
───────────────────────────────────────────────────────── */
function ShuffleButton({ label, href, navigate: nav, green, seed = 0 }) {
  // Each button requires a random number of shuffles between 3 and 4
  const requiredRef = useRef(3 + (seed % 2)); // alternates 3 / 4
  const [escapes, setEscapes] = useState(0);
  const [floating, setFloating] = useState(false);
  const [pos, setPos]           = useState({ top: '50%', left: '50%' });
  const spotIdx = useRef(seed % ESCAPE_SPOTS.length);
  const spots   = useRef(getSpots(seed));

  const required = requiredRef.current;
  const done = escapes >= required;

  const flee = useCallback(() => {
    if (done) return;
    const next = spots.current[spotIdx.current % spots.current.length];
    spotIdx.current += 1;
    setPos(next);
    setFloating(true);
    setEscapes(e => e + 1);
  }, [done]);

  const handleClick = () => {
    if (!done) { flee(); return; }
    // Settled — navigate or follow href
    if (nav && href && href !== '#') {
      nav(href);
    } else if (href && href !== '#') {
      window.open(href, '_blank', 'noopener');
    }
  };

  const handleTouchStart = (e) => {
    if (!done) { e.preventDefault(); flee(); }
  };

  const bgColor = done ? (green ? '#27ae60' : '#35b0bd')
                       : escapes >= 2 ? '#c0392b' : (green ? '#27ae60' : '#35b0bd');

  const sharedStyle = {
    background: bgColor,
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    padding: '7px 16px',
    fontSize: '12.5px',
    fontFamily: 'inherit',
    cursor: done ? 'pointer' : 'not-allowed',
    whiteSpace: 'nowrap',
    transition: 'background 0.3s',
  };

  return (
    <>
      {/* Floating version — teleports around the screen while escaping */}
      {floating && !done && (
        <button
          onMouseEnter={flee}
          onTouchStart={handleTouchStart}
          onClick={handleClick}
          style={{
            ...sharedStyle,
            position: 'fixed',
            top: pos.top,
            left: pos.left,
            zIndex: 9999,
            boxShadow: '0 4px 16px rgba(0,0,0,0.35)',
            transition: [
              'top 0.32s cubic-bezier(.68,-0.55,.27,1.55)',
              'left 0.32s cubic-bezier(.68,-0.55,.27,1.55)',
              'background 0.3s',
            ].join(', '),
          }}
        >
          {label}
        </button>
      )}

      {/* Inline anchor — always present in the grid so layout doesn't collapse.
          Before done: triggers flee on hover. After done: clickable. */}
      <button
        className={`qlink-btn${green ? ' green' : ''}`}
        onMouseEnter={!done ? flee : undefined}
        onTouchStart={handleTouchStart}
        onClick={handleClick}
        style={{
          cursor: done ? 'pointer' : 'not-allowed',
          background: bgColor,
          opacity: floating && !done ? 0.25 : 1,   // ghost while floating away
          transition: 'opacity 0.2s, background 0.3s',
        }}
      >
        {label}
      </button>
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   Button data — all three rows
───────────────────────────────────────────────────────── */
const ALL_BUTTONS = [
  /* Row 0 */
  { label: 'Admission',                              href: '#' },
  { label: 'Web Mail',                               href: '#' },
  { label: 'Dean R&C',                               href: '#' },
  { label: 'Academic Portal',                        href: '/academic-portal', internal: true },
  { label: 'Dean (SW)',                              href: '#' },
  { label: 'Chief Warden Office (CWO)',              href: '#' },
  { label: 'हिंदी प्रकोष्ठ',                          href: '#' },
  /* Row 1 */
  { label: 'Industrial Estate (औद्योगिक संस्थान)',   href: '#' },
  { label: 'Meetings, Conferences & Workshops',      href: '#' },
  { label: 'ARIIA',                                  href: '#' },
  { label: 'MoUs',                                   href: '#' },
  { label: 'Media Cell',                             href: '#' },
  { label: 'Citizen Charter',                        href: '#' },
  /* Row 2 */
  { label: 'TBI',    href: '#' },
  { label: 'EDC',    href: '#' },
  { label: 'Donate', href: '#', green: true },
];

const ROW_SIZES = [7, 6, 3]; // buttons per row (must sum to ALL_BUTTONS.length)

/* ─────────────────────────────────────────────────────────
   QuickLinkButtons
───────────────────────────────────────────────────────── */
const QuickLinkButtons = () => {
  const navigate = useNavigate();

  let globalIdx = 0;
  const rows = ROW_SIZES.map(size => {
    const slice = ALL_BUTTONS.slice(globalIdx, globalIdx + size);
    globalIdx += size;
    return slice;
  });

  return (
    <div style={{ padding: '12px 0 6px' }}>
      {rows.map((row, ri) => (
        <div key={ri} className="qlink-row" style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {row.map((btn, bi) => {
            const seed = ri * 10 + bi;
            return (
              <ShuffleButton
                key={bi}
                label={btn.label}
                href={btn.href}
                navigate={btn.internal ? navigate : null}
                green={btn.green}
                seed={seed}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default QuickLinkButtons;
