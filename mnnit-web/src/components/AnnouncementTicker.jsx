import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useChaos } from '../context/ChaosContext.jsx';

/* ── Real notices ──────────────────────────────────── */
const BASE_ITEMS = [
  { text: 'A Welcome Message from the Director to the Newly Admitted Students', isNew: true },
  { text: 'Information regarding PhD Admission process for Even Semester AY 2026-27', isNew: true },
  { text: 'Promotion of Non-teaching staff through the Departmental Promotion Committee [DPC]', isNew: true },
  { text: 'List of Selected Candidates for engagement of Part Time Trainers/Coaches vide Advt No. 08/2026 dated 29.09.26', isNew: true },
  { text: 'ADDENDUM: Advt No. 09/2026 dt: 12.10.2026 for engagement of Part Time General Duty Doctors in the Institute', isNew: false },
  { text: 'Tender Notice No. 07/CWM — Supply of Civil Works Material 2026-27', isNew: false },
  { text: 'Short Term Course on Machine Learning and AI Applications — Registration Open', isNew: false },
];

/* ── Absurd interjections ──────────────────────────── */
const ABSURD = [
  'URGENT: All students must submit their patience certificates by end of day.',
  "NOTICE: Today's notice has been postponed until yesterday.",
  'IMPORTANT: Academic Calendar revised for the 47th time. Please discard all previous revisions.',
  'ATTENTION: Students are requested not to read this announcement.',
  'NEW: The previous NEW notice is no longer new. The new NEW notice is this one.',
  'CIRCULAR: This circular is circular in nature. Refer to itself for clarification.',
  'NOTICE: The Office of Notices regrets to inform you that the notice office is closed.',
  'URGENT: Urgency levels have been revised. This notice is now only semi-urgent.',
];

/* ── Build the flat content string once ───────────────────── */
function buildContent(extraNotice) {
  const all = extraNotice
    ? [...BASE_ITEMS, { text: extraNotice, isNew: true, absurd: true }]
    : BASE_ITEMS;
  return all;
}

/* ═══════════════════════════════════════════════════════════
   AnnouncementTicker
═══════════════════════════════════════════════════════════ */
const NORMAL_SPEED = 0.9;   // px/frame at 60fps

const AnnouncementTicker = () => {
  const { level, bump } = useChaos();

  const trackRef = useRef(null);
  const posRef   = useRef(0);
  const dirRef   = useRef(1);         // 1 = left (normal), -1 = right
  const speedRef = useRef(NORMAL_SPEED);
  const rafRef   = useRef(null);
  const hoveringRef = useRef(false);

  const [absurdIdx, setAbsurdIdx] = useState(0);
  const [extraNotice, setExtraNotice] = useState(null);
  const [premiumMsg, setPremiumMsg] = useState(false);
  const [pauseMsg, setPauseMsg]     = useState(false);
  const [items, setItems]           = useState(buildContent(null));

  /* ── Inject absurd notice every 10s ── */
  useEffect(() => {
    const t = setInterval(() => {
      const notice = ABSURD[absurdIdx % ABSURD.length];
      setAbsurdIdx(i => i + 1);
      setExtraNotice(notice);
      setItems(buildContent(notice));
      // remove it after 8s
      setTimeout(() => { setExtraNotice(null); setItems(buildContent(null)); }, 8000);
    }, 10000);
    return () => clearInterval(t);
  }, [absurdIdx]);

  /* ── Occasional random direction flip every 15–25s ── */
  useEffect(() => {
    const flip = () => {
      dirRef.current *= -1;
      // pause 1s then flip back
      speedRef.current = 0;
      setTimeout(() => {
        speedRef.current = NORMAL_SPEED * (1 + level * 0.4);
        dirRef.current *= -1;
      }, 1000);
    };
    const delay = 15000 + Math.random() * 10000;
    const t = setTimeout(flip, delay);
    return () => clearTimeout(t);
  });   // re-schedule after every render cycle naturally; runs once per mount effectively

  /* ── rAF scroll loop ─────────────────────────────── */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const animate = () => {
      const halfW = track.scrollWidth / 2;
      posRef.current += speedRef.current * dirRef.current;

      // Loop: when going left, reset at half-width
      if (dirRef.current > 0 && posRef.current >= halfW) posRef.current = 0;
      // When going right, reset at 0 → jump to half-width
      if (dirRef.current < 0 && posRef.current <= 0) posRef.current = halfW;

      track.style.transform = `translateX(-${posRef.current}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [items]);   // restart loop when items change (new content = new scrollWidth)

  /* ── Update speed when chaos level changes ── */
  useEffect(() => {
    if (!hoveringRef.current) {
      speedRef.current = NORMAL_SPEED * (1 + level * 0.4);
    }
  }, [level]);

  /* ── Event handlers ── */
  const onMouseEnter = () => {
    hoveringRef.current = true;
    speedRef.current = NORMAL_SPEED * 80 * (1 + level * 0.3);  // 80× speed on hover
    bump();
  };
  const onMouseLeave = () => {
    hoveringRef.current = false;
    speedRef.current = NORMAL_SPEED * (1 + level * 0.4);
  };
  const onClick = (e) => {
    // Don't reverse if clicking the pause button
    if (e.target.closest('.ticker-pause-btn')) return;
    dirRef.current *= -1;
    bump();
  };
  const onDoubleClick = () => {
    setPremiumMsg(true);
    setTimeout(() => setPremiumMsg(false), 3500);
    bump();
  };
  const onPauseClick = (e) => {
    e.stopPropagation();
    setPauseMsg(true);
    setTimeout(() => setPauseMsg(false), 2500);
    // Make it faster as punishment
    speedRef.current = NORMAL_SPEED * 6;
    setTimeout(() => { speedRef.current = NORMAL_SPEED * (1 + level * 0.4); }, 3000);
    bump();
  };

  /* ── Render ── */
  const content = (
    <>
      {items.map((item, i) => (
        <span key={i} style={{ marginRight: '60px', display: 'inline-block' }}>
          <span style={{
            color: item.absurd ? '#8e44ad' : '#c00',
            fontSize: item.absurd ? '12.5px' : '12.5px',
            fontWeight: item.absurd ? 'bold' : 'normal',
            fontStyle: item.absurd ? 'italic' : 'normal',
            userSelect: 'none',
          }}>
            {item.text}
          </span>
          {item.isNew && (
            <span className="ticker-new" style={{ marginLeft: '5px' }}>NEW</span>
          )}
          <span style={{ color: '#c00', margin: '0 10px', userSelect: 'none' }}>|</span>
        </span>
      ))}
    </>
  );

  return (
    <div style={{ position: 'relative' }}>
      {/* Toast messages */}
      {premiumMsg && (
        <div style={{
          position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
          background: '#2c3e50', color: '#fff', fontSize: '12px', padding: '5px 14px',
          borderRadius: '4px', zIndex: 500, whiteSpace: 'nowrap', marginTop: '2px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          🔒 Reading notices is a premium feature.
        </div>
      )}
      {pauseMsg && (
        <div style={{
          position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
          background: '#c00', color: '#fff', fontSize: '12px', padding: '5px 14px',
          borderRadius: '4px', zIndex: 500, whiteSpace: 'nowrap', marginTop: '2px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          You do not have permission to pause institutional progress.
        </div>
      )}

      <div
        className="ticker-bar"
        onClick={onClick}
        onDoubleClick={onDoubleClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{ cursor: 'default', display: 'flex', alignItems: 'center' }}
      >
        {/* Pause button */}
        <button
          className="ticker-pause-btn"
          onClick={onPauseClick}
          title="Pause"
          style={{
            flexShrink: 0,
            background: '#e8e8e8',
            border: '1px solid #ccc',
            borderRadius: '3px',
            padding: '1px 7px',
            fontSize: '10px',
            cursor: 'pointer',
            marginLeft: '8px',
            color: '#555',
            whiteSpace: 'nowrap',
          }}
        >
          ⏸ Pause
        </button>

        {/* Scrolling track */}
        <div
          className="mnnit-container"
          style={{ overflow: 'hidden', flex: 1, whiteSpace: 'nowrap' }}
        >
          <div
            ref={trackRef}
            style={{ display: 'inline-block', whiteSpace: 'nowrap', willChange: 'transform' }}
          >
            {content}{content}   {/* doubled for seamless loop */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementTicker;
