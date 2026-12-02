import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

/* ─────────────────────────────────────────────────────────
   EscapingPortalButton
   The "Academic Portal" button runs away on mouse-enter.
   After 5 escapes it stops and the click navigates to the portal.
───────────────────────────────────────────────────────── */

// 9 escape destinations (top/left as % of safe viewport area)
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
];

function EscapingPortalButton() {
  const navigate = useNavigate();
  const [escapes, setEscapes] = useState(0);
  const [floating, setFloating] = useState(false);
  const [pos, setPos] = useState({ top: 'auto', left: 'auto' });
  const spotIdx = useRef(0);

  const done = escapes >= 5;

  const flee = useCallback(() => {
    if (done) return;
    const next = ESCAPE_SPOTS[spotIdx.current % ESCAPE_SPOTS.length];
    spotIdx.current += 1;
    setPos(next);
    setFloating(true);
    setEscapes(e => e + 1);
  }, [done]);

  const handleClick = () => {
    if (!done) { flee(); return; }
    navigate('/academic-portal');
  };

  // Touch: same logic as mouse-enter
  const handleTouchStart = (e) => {
    if (!done) {
      e.preventDefault();
      flee();
    }
  };

  const label =
    escapes >= 5 ? 'Academic Portal' :
    escapes >= 3 ? 'Academic Torture' :
    'Academic Portal';

  return (
    <>
      {/* Fixed floating version while escaping */}
      {floating && !done && (
        <button
          onMouseEnter={flee}
          onTouchStart={handleTouchStart}
          onClick={handleClick}
          style={{
            position: 'fixed',
            top: pos.top,
            left: pos.left,
            zIndex: 9999,
            background: escapes >= 3 ? '#c0392b' : '#35b0bd',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            padding: '7px 16px',
            fontSize: '12.5px',
            cursor: 'pointer',
            boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
            transition: 'top 0.35s cubic-bezier(.68,-0.55,.27,1.55), left 0.35s cubic-bezier(.68,-0.55,.27,1.55), background 0.3s',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </button>
      )}

      {/* Inline placeholder shown after 3 escapes */}
      {escapes >= 3 && escapes < 5 && (
        <span style={{
          fontSize: '10px',
          color: '#c00',
          display: 'block',
          marginTop: '2px',
          fontStyle: 'italic',
        }}>
          Academic Portal is currently avoiding students.
        </span>
      )}

      {/* Final settled button (escapes >= 5) — inline in row */}
      {done && (
        <button
          onClick={handleClick}
          className="qlink-btn"
          style={{ cursor: 'pointer' }}
        >
          {label}
        </button>
      )}

      {/* Invisible anchor in the row that triggers flee on approach */}
      {!done && (
        <button
          onMouseEnter={flee}
          onTouchStart={handleTouchStart}
          onClick={handleClick}
          className="qlink-btn"
          style={{ cursor: 'pointer', background: escapes >= 3 ? '#c0392b' : '#35b0bd' }}
        >
          {label}
        </button>
      )}
    </>
  );
}

/* ─────────────────────────────────────────────────────────
   QuickLinkButtons — row layout identical to screenshot
───────────────────────────────────────────────────────── */
const normalRows = [
  [
    { label: 'Admission',     href: '#' },
    { label: 'Web Mail',      href: '#' },
    { label: 'Dean R&C',      href: '#' },
    // 'Academic Portal' replaced by EscapingPortalButton
    { label: 'Dean (SW)',                    href: '#' },
    { label: 'Chief Warden Office (CWO)',    href: '#' },
    { label: 'हिंदी प्रकोष्ठ',               href: '#' },
  ],
  [
    { label: 'Industrial Estate (औद्योगिक संस्थान)', href: '#' },
    { label: 'Meetings, Conferences & Workshops',   href: '#' },
    { label: 'ARIIA',          href: '#' },
    { label: 'MoUs',           href: '#' },
    { label: 'Media Cell',     href: '#' },
    { label: 'Citizen Charter',href: '#' },
  ],
  [
    { label: 'TBI',    href: '#' },
    { label: 'EDC',    href: '#' },
    { label: 'Donate', href: '#', green: true },
  ],
];

const QuickLinkButtons = () => (
  <div style={{ padding: '12px 0 6px' }}>
    {/* Row 1 — with escaping portal button inserted after Dean R&C */}
    <div className="qlink-row" style={{ flexWrap: 'wrap', alignItems: 'flex-start' }}>
      {normalRows[0].map((btn, i) => (
        <React.Fragment key={i}>
          {/* Insert escaping button after index 2 (after Dean R&C) */}
          {i === 3 && <EscapingPortalButton />}
          <a href={btn.href} className="qlink-btn">{btn.label}</a>
        </React.Fragment>
      ))}
    </div>

    {/* Rows 2 & 3 */}
    {normalRows.slice(1).map((row, ri) => (
      <div key={ri} className="qlink-row">
        {row.map((btn, bi) => (
          <a key={bi} href={btn.href} className={`qlink-btn${btn.green ? ' green' : ''}`}>
            {btn.label}
          </a>
        ))}
      </div>
    ))}
  </div>
);

export default QuickLinkButtons;
