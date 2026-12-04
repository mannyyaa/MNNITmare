/**
 * RunawaySearchBar — the entire search bar actively avoids the cursor.
 * Renders as position:fixed so it can jump anywhere without shifting layout.
 * A same-size invisible placeholder keeps the header flex layout intact.
 */
import React, {
  useState, useEffect, useRef, useCallback,
} from 'react';

/* ── Deterministic escape destinations (viewport-relative %) ──
   We store them as functions of (vw, vh) so they always land on-screen.
   Each destination is [x, y] in px from top-left, calculated at runtime.
──────────────────────────────────────────────────────────────── */
const DESTINATIONS = [
  (vw, vh) => ({ x: vw * 0.03,  y: vh * 0.08  }),   // near top-left logo area
  (vw, vh) => ({ x: vw * 0.60,  y: vh * 0.06  }),   // top-center (above nav)
  (vw, vh) => ({ x: vw * 0.03,  y: vh * 0.45  }),   // mid-left
  (vw, vh) => ({ x: vw * 0.65,  y: vh * 0.38  }),   // mid-right (over carousel)
  (vw, vh) => ({ x: vw * 0.02,  y: vh * 0.72  }),   // lower-left (above footer)
  (vw, vh) => ({ x: vw * 0.55,  y: vh * 0.68  }),   // lower-right
  (vw, vh) => ({ x: vw * 0.35,  y: vh * 0.20  }),   // upper-center
  (vw, vh) => ({ x: vw * 0.70,  y: vh * 0.80  }),   // bottom-right
  (vw, vh) => ({ x: vw * 0.20,  y: vh * 0.55  }),   // mid-center-left
  (vw, vh) => ({ x: vw * 0.45,  y: vh * 0.50  }),   // screen center
];

const SPEECH_LINES = [
  'NOPE.',
  'Too slow.',
  'Not here.',
  'Catch me first.',
  "I'm on academic leave.",
  'Search somewhere else.',
  'You missed.',
  'Nice try.',
  'Did you just—',
  'Haha.',
];

const PROXIMITY_PX = 90;   // px — how close before fleeing
const JUMP_COOLDOWN = 700; // ms — min gap between jumps
const BAR_W = 210;         // px — approximate width of bar
const BAR_H = 32;          // px — approximate height

/* ── clamp a destination so the bar stays in viewport ── */
function clamp(pos, vw, vh) {
  return {
    x: Math.max(4, Math.min(vw - BAR_W - 4, pos.x)),
    y: Math.max(4, Math.min(vh - BAR_H - 4, pos.y)),
  };
}

/* ── distance from point to rectangle ── */
function distToRect(px, py, rx, ry, rw, rh) {
  const dx = Math.max(rx - px, 0, px - (rx + rw));
  const dy = Math.max(ry - py, 0, py - (ry + rh));
  return Math.sqrt(dx * dx + dy * dy);
}

export default function RunawaySearchBar() {
  const prefersReduced = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  /* ── State ── */
  const [pos, setPos]               = useState(null);        // null = not yet mounted
  const [rotation, setRotation]     = useState(0);
  const [speech, setSpeech]         = useState('');
  const [query, setQuery]           = useState('');
  const [escapeCount, setEscapeCount] = useState(0);
  const [settled, setSettled]       = useState(false);       // fake sense of security phase
  const [charCount, setCharCount]   = useState(0);           // chars typed since last jump
  const [showDecoy, setShowDecoy]   = useState(false);
  const [decoyPos, setDecoyPos]     = useState(null);
  const [decoyUsed, setDecoyUsed]   = useState(false);
  const [finalBetrayal, setFinalBetrayal] = useState(false); // 1 search attempt wasted
  const [searchDone, setSearchDone] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [escapeMode, setEscapeMode] = useState(false);       // keyboard shortcut bypass

  /* ── Refs ── */
  const barRef        = useRef(null);
  const inputRef      = useRef(null);
  const destIdx       = useRef(0);
  const lastJump      = useRef(0);
  const speechTimer   = useRef(null);
  const settledTimer  = useRef(null);
  const decoyTimer    = useRef(null);
  const escCountRef   = useRef(0);     // mirror for use in closures

  /* ── Initialise position to roughly where the search bar was in the header ── */
  useEffect(() => {
    const vw = window.innerWidth;
    setPos({ x: vw - BAR_W - 20, y: 36 });   // matches original header position
  }, []);

  /* ── Show speech bubble ── */
  const showSpeech = useCallback((text, duration = 2000) => {
    clearTimeout(speechTimer.current);
    setSpeech(text);
    speechTimer.current = setTimeout(() => setSpeech(''), duration);
  }, []);

  /* ── Jump to next destination ── */
  const jump = useCallback((extraRotation = 0, speechText = null) => {
    const now = Date.now();
    if (now - lastJump.current < JUMP_COOLDOWN) return false;
    lastJump.current = now;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const raw = DESTINATIONS[destIdx.current % DESTINATIONS.length](vw, vh);
    const dest = clamp(raw, vw, vh);
    destIdx.current += 1;

    setPos(dest);
    setRotation(extraRotation);
    setTimeout(() => setRotation(0), 500);

    const line = speechText || SPEECH_LINES[escCountRef.current % SPEECH_LINES.length];
    showSpeech(line);

    escCountRef.current += 1;
    setEscapeCount(c => {
      const next = c + 1;
      // After 4 escapes → fake sense of security
      if (next === 4) {
        clearTimeout(settledTimer.current);
        setSettled(true);
        settledTimer.current = setTimeout(() => setSettled(false), 15000);
      }
      // After 7 escapes → show decoy (once)
      if (next === 7 && !decoyUsed) {
        spawnDecoy(dest, vw, vh);
      }
      return next;
    });
    return true;
  }, [showSpeech, decoyUsed]); // eslint-disable-line

  /* ── Spawn decoy ── */
  const spawnDecoy = (barPos, vw, vh) => {
    // Place decoy far from bar
    const dx = barPos.x < vw / 2 ? vw * 0.65 : vw * 0.08;
    const dy = barPos.y < vh / 2 ? vh * 0.72 : vh * 0.18;
    setDecoyPos({ x: dx, y: dy });
    setShowDecoy(true);
    decoyTimer.current = setTimeout(() => setShowDecoy(false), 12000); // auto-remove
  };

  /* ── Proximity detection via pointermove ── */
  useEffect(() => {
    if (prefersReduced || escapeMode) return;

    const onMove = (e) => {
      if (!barRef.current || !pos) return;
      if (settled) return;   // fake sense of security — don't flee

      const rect = barRef.current.getBoundingClientRect();
      const dist = distToRect(e.clientX, e.clientY, rect.left, rect.top, rect.width, rect.height);

      if (dist < PROXIMITY_PX) {
        jump(Math.random() < 0.4 ? (Math.random() > 0.5 ? 8 : -8) : 0);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [pos, settled, jump, prefersReduced, escapeMode]);

  /* ── Jump on touch ── */
  const onTouchStart = useCallback((e) => {
    if (escapeMode) return;
    if (!settled) {
      e.preventDefault();
      jump(10, 'Too slow.');
    }
  }, [settled, jump, escapeMode]);

  /* ── Handle typing ── */
  const handleChange = useCallback((e) => {
    const val = e.target.value;
    setQuery(val);
    const newCharCount = val.length;
    const prev = charCount;
    setCharCount(newCharCount);

    if (escapeMode) return;

    // Jump on 1st char after settling
    if (prev === 0 && newCharCount === 1 && settled) {
      setSettled(false);
      setTimeout(() => {
        jump(5, 'Nice try.');
        setInputFocused(false);
      }, 60);
      return;
    }
    // Jump on 3rd char
    if (prev === 2 && newCharCount === 3) {
      setTimeout(() => {
        jump(15, 'You thought I was done?');
        setInputFocused(false);
      }, 60);
      return;
    }
    // Jump on 5th char
    if (prev === 4 && newCharCount === 5) {
      // Jump to opposite side
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dest = clamp({ x: vw - BAR_W - 20, y: vh * 0.72 }, vw, vh);
      setPos(dest);
      setRotation(-15);
      setTimeout(() => setRotation(0), 600);
      showSpeech('Catch me if you can.', 2500);
      escCountRef.current += 1;
      setEscapeCount(c => c + 1);
      setInputFocused(false);
      lastJump.current = Date.now();
    }
  }, [charCount, settled, jump, showSpeech, escapeMode]);

  /* ── Handle search submit ── */
  const handleSearch = useCallback(() => {
    if (escapeMode) { setSearchDone(true); return; }
    if (!finalBetrayal) {
      setFinalBetrayal(true);
      jump(20, 'You almost had me.');
      setInputFocused(false);
      return;
    }
    setSearchDone(true);
  }, [finalBetrayal, jump, escapeMode]);

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Enter') handleSearch();
  }, [handleSearch]);

  /* ── Decoy click ── */
  const handleDecoyClick = useCallback(() => {
    setShowDecoy(false);
    setDecoyUsed(true);
    clearTimeout(decoyTimer.current);
    // Real bar jumps away simultaneously
    jump(0, 'WRONG SEARCH BAR.');
    // show a floating message
    showSpeech('WRONG SEARCH BAR. 😄', 3000);
  }, [jump, showSpeech]);

  /* ── Keyboard escape-free mode: press Escape key ── */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setEscapeMode(true);
        setSettled(true);
        showSpeech('Escape mode: search bar tamed.', 3000);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showSpeech]);

  /* ── Cleanup ── */
  useEffect(() => () => {
    clearTimeout(speechTimer.current);
    clearTimeout(settledTimer.current);
    clearTimeout(decoyTimer.current);
  }, []);

  /* ── If not yet positioned, render invisible placeholder only ── */
  const transition = prefersReduced
    ? 'none'
    : `left 0.35s cubic-bezier(.68,-0.55,.27,1.55), top 0.35s cubic-bezier(.68,-0.55,.27,1.55), transform 0.35s ease`;

  /* ── Shared search bar render ── */
  const renderBar = (isDecoy = false) => (
    <div style={{
      display: 'flex', alignItems: 'center',
      background: '#fff',
      borderRadius: '14px',
      boxShadow: isDecoy
        ? '0 2px 10px rgba(255,100,0,0.3)'
        : '0 2px 10px rgba(53,176,189,0.25)',
      border: isDecoy ? '1px solid #f90' : '1px solid #35b0bd',
      overflow: 'hidden',
      whiteSpace: 'nowrap',
    }}>
      <input
        ref={isDecoy ? undefined : inputRef}
        type="text"
        placeholder={isDecoy ? 'Search...' : (searchDone ? '✓ Search unlocked!' : 'Search...')}
        value={isDecoy ? '' : query}
        onChange={isDecoy ? undefined : handleChange}
        onKeyDown={isDecoy ? undefined : handleKeyDown}
        onFocus={isDecoy ? undefined : () => setInputFocused(true)}
        onBlur={isDecoy ? undefined : () => setInputFocused(false)}
        readOnly={isDecoy}
        style={{
          border: 'none',
          outline: 'none',
          padding: '5px 12px',
          fontSize: '12px',
          width: '155px',
          background: 'transparent',
          color: '#333',
          cursor: isDecoy ? 'pointer' : 'text',
        }}
      />
      <button
        onClick={isDecoy ? handleDecoyClick : handleSearch}
        style={{
          background: isDecoy ? '#f90' : '#35b0bd',
          border: 'none',
          padding: '5px 10px',
          cursor: 'pointer',
          fontSize: '12px',
          color: '#fff',
          borderRadius: '0 14px 14px 0',
          transition: 'background 0.2s',
        }}
      >
        {isDecoy ? '🎯' : '🔍'}
      </button>
    </div>
  );

  return (
    <>
      {/* ── Invisible placeholder (keeps header layout intact) ── */}
      <div style={{ width: BAR_W + 'px', height: BAR_H + 'px', flexShrink: 0, visibility: 'hidden' }} />

      {/* ── The real floating search bar ── */}
      {pos && (
        <div
          ref={barRef}
          onTouchStart={onTouchStart}
          style={{
            position: 'fixed',
            left: pos.x,
            top: pos.y,
            zIndex: 9998,
            transform: `rotate(${rotation}deg)`,
            transition,
            userSelect: 'none',
          }}
        >
          {renderBar(false)}

          {/* Speech bubble */}
          {speech && (
            <div style={{
              position: 'absolute',
              bottom: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginBottom: '6px',
              background: '#2c3e50',
              color: '#fff',
              fontSize: '11px',
              fontWeight: 'bold',
              padding: '4px 10px',
              borderRadius: '10px',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              animation: 'sb-pop 0.2s ease',
            }}>
              {speech}
              {/* Tail */}
              <div style={{
                position: 'absolute',
                top: '100%', left: '50%',
                transform: 'translateX(-50%)',
                width: 0, height: 0,
                borderLeft: '5px solid transparent',
                borderRight: '5px solid transparent',
                borderTop: '5px solid #2c3e50',
              }} />
            </div>
          )}

          {/* Search done state */}
          {searchDone && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: '50%',
              transform: 'translateX(-50%)',
              marginTop: '6px',
              background: '#27ae60',
              color: '#fff',
              fontSize: '10px',
              padding: '3px 10px',
              borderRadius: '6px',
              whiteSpace: 'nowrap',
            }}>
              ✓ Search accepted. Finally.
            </div>
          )}

          {/* Escape count badge */}
          {escCountRef.current > 0 && !searchDone && (
            <div style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: '#c00',
              color: '#fff',
              fontSize: '9px',
              fontWeight: 'bold',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none',
            }}>
              {escCountRef.current}
            </div>
          )}

          {/* Escape mode indicator */}
          {escapeMode && (
            <div style={{ position:'absolute', top:'-18px', left:0, fontSize:'9px', color:'#27ae60', whiteSpace:'nowrap' }}>
              ⌨ Tamed (press Esc)
            </div>
          )}
        </div>
      )}

      {/* ── Decoy search bar ── */}
      {showDecoy && decoyPos && (
        <div
          onClick={handleDecoyClick}
          style={{
            position: 'fixed',
            left: decoyPos.x,
            top: decoyPos.y,
            zIndex: 9997,
            cursor: 'pointer',
            transition,
            animation: 'sb-pop 0.25s ease',
          }}
        >
          {renderBar(true)}
          {/* "Real?" label */}
          <div style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginBottom: '4px',
            background: '#f90',
            color: '#fff',
            fontSize: '9px',
            fontWeight: 'bold',
            padding: '2px 7px',
            borderRadius: '6px',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}>
            Definitely the real one →
          </div>
        </div>
      )}

      {/* ── Keyframe injections ── */}
      <style>{`
        @keyframes sb-pop {
          0%  { transform: scale(0.5) rotate(-10deg); opacity: 0; }
          70% { transform: scale(1.1) rotate(3deg);  opacity: 1; }
          100%{ transform: scale(1)   rotate(0deg);  opacity: 1; }
        }
      `}</style>
    </>
  );
}
