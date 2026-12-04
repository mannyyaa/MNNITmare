/**
 * AcademicMaze.jsx — UG & PG Programmes: THE ACADEMIC MAZE FROM HELL
 * MNNITmare Worst-UX Competition Entry | Unofficial parody, fictional content only.
 *
 * Stages:
 *   1. CLAW MACHINE  — pick a programme (drops twice first)
 *   2. SHELL GAME    — find your branch among shuffling cards
 *   3. SLOT MACHINE  — spin for your semester (4 spins to get Semester 4)
 *   4. JIGSAW        — reassemble the fictional syllabus (9 pieces, drag-and-drop)
 *   5. APPROVAL CHAIN— survive bureaucracy to download
 */
import React, {
  useState, useEffect, useRef, useCallback, useReducer,
} from 'react';
import Layout from '../components/Layout.jsx';

/* ═══════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════ */
const MAZE_STYLES = `
  @keyframes mz-slideUp  { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes mz-shake    { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-5px)} 40%{transform:translateX(5px)} 60%{transform:translateX(-3px)} 80%{transform:translateX(3px)} }
  @keyframes mz-pulse    { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes mz-spin     { to{transform:rotate(360deg)} }
  @keyframes mz-bounce   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes mz-fall     { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(80px);opacity:0} }
  @keyframes mz-reel     { 0%{transform:translateY(0)} 100%{transform:translateY(-100%)} }
  @keyframes mz-appear   { from{transform:scale(0.5) rotate(-10deg);opacity:0} to{transform:scale(1) rotate(0deg);opacity:1} }
  @keyframes mz-swap     { 0%,100%{transform:translateX(0) scale(1)} 50%{transform:translateX(20px) scale(0.9)} }
  @keyframes mz-progress-back { 0%{width:94%} 100%{width:28%} }

  .mz-btn {
    display:inline-flex; align-items:center; gap:5px;
    background:#35b0bd; color:#fff; border:none; border-radius:4px;
    padding:9px 22px; font-size:13px; cursor:pointer;
    box-shadow:0 2px 6px rgba(0,0,0,0.2);
    transition:filter 0.15s, transform 0.1s, background 0.3s;
    white-space:nowrap; font-family:Arial,sans-serif;
  }
  .mz-btn:hover{ filter:brightness(0.9); }
  .mz-btn:active{ transform:scale(0.97); }
  .mz-btn-danger { background:#c00!important; }
  .mz-btn-warn   { background:#e67e22!important; }
  .mz-btn-green  { background:#27ae60!important; }
  .mz-btn-grey   { background:#666!important; }
  .mz-btn-purple { background:#8e44ad!important; }
  .mz-btn-big    { font-size:15px!important; padding:12px 28px!important; }

  .mz-card {
    background:#fff; border:1px solid #ddd; border-radius:8px;
    box-shadow:0 2px 10px rgba(0,0,0,0.08); padding:24px 28px;
    animation:mz-slideUp 0.3s ease;
  }

  /* Jigsaw piece */
  .jig-piece {
    border:2px solid #ccc; cursor:grab; display:flex;
    align-items:center; justify-content:center;
    background:#fff; transition:border-color 0.2s, transform 0.15s, box-shadow 0.2s;
    user-select:none; overflow:hidden;
    font-size:9px; text-align:center; line-height:1.3; padding:4px;
  }
  .jig-piece:hover { border-color:#35b0bd; transform:scale(1.03); box-shadow:0 2px 8px rgba(53,176,189,0.3); }
  .jig-piece.dragging { opacity:0.5; transform:scale(1.05); cursor:grabbing; }
  .jig-piece.correct  { border-color:#27ae60!important; background:#f0fff4!important; }
  .jig-piece.wrong    { border-color:#c00!important; }
`;

/* ═══════════════════════════════════════════════════════
   SHARED MODAL / OVERLAY
═══════════════════════════════════════════════════════ */
function InfoBanner({ msg, sub, color = '#35b0bd' }) {
  if (!msg) return null;
  return (
    <div style={{
      background: color === '#c00' ? '#fff0f0' : color === '#27ae60' ? '#f0fff4' : '#f0fbfc',
      border: `1px solid ${color}`,
      borderRadius: '5px', padding: '10px 14px', marginBottom: '12px',
      animation: 'mz-slideUp 0.3s ease',
    }}>
      <div style={{ fontSize: '13px', fontWeight: 'bold', color }}>{msg}</div>
      {sub && <div style={{ fontSize: '11px', color: '#666', marginTop: '3px' }}>{sub}</div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 1 — CLAW MACHINE
═══════════════════════════════════════════════════════ */
const DEGREES = [
  { id: 'btech', label: 'B.Tech', emoji: '⚙️', color: '#35b0bd' },
  { id: 'mtech', label: 'M.Tech', emoji: '🔬', color: '#8e44ad' },
  { id: 'mca',   label: 'MCA',   emoji: '💻', color: '#2980b9' },
  { id: 'msc',   label: 'M.Sc',  emoji: '🧪', color: '#27ae60' },
  { id: 'mba',   label: 'MBA',   emoji: '📊', color: '#e67e22' },
  { id: 'phd',   label: 'Ph.D.', emoji: '🎓', color: '#c0392b' },
];

function ClawMachine({ onSelect }) {
  const [clawX, setClawX]   = useState(2);   // 0-5 index over degree cards
  const [dropping, setDropping] = useState(false);
  const [grabbed, setGrabbed]   = useState(null);  // degree id
  const [dropAttempts, setDropAttempts] = useState(0);
  const [msg, setMsg]           = useState('');
  const [msgColor, setMsgColor] = useState('#c00');
  const [fallingIdx, setFallingIdx] = useState(null);
  const [clawOpen, setClawOpen] = useState(true);
  const dropTimer = useRef(null);

  useEffect(() => () => clearTimeout(dropTimer.current), []);

  const moveClaw = (dir) => {
    if (dropping) return;
    setClawX(x => Math.max(0, Math.min(DEGREES.length - 1, x + dir)));
  };

  const drop = () => {
    if (dropping) return;
    setDropping(true);
    setClawOpen(false);
    setMsg('');

    const target = DEGREES[clawX];
    setGrabbed(target.id);

    // After grab animation (600ms), decide outcome
    dropTimer.current = setTimeout(() => {
      const att = dropAttempts + 1;
      setDropAttempts(att);

      if (att <= 2) {
        // Drop it
        setFallingIdx(clawX);
        const failMsgs = [
          'Degree slipped due to insufficient academic grip.',
          'Your qualification has been temporarily misplaced.',
        ];
        setMsg(failMsgs[att - 1]);
        setMsgColor('#c00');
        setTimeout(() => {
          setFallingIdx(null);
          setDropping(false);
          setClawOpen(true);
          setGrabbed(null);
        }, 900);
      } else {
        // Success on 3rd attempt
        setMsg(`${target.label} selected successfully!`);
        setMsgColor('#27ae60');
        setTimeout(() => {
          setDropping(false);
          setClawOpen(true);
          onSelect(target);
        }, 800);
      }
    }, 600);
  };

  const CARD_W = 70, GAP = 14;
  const totalW = DEGREES.length * (CARD_W + GAP) - GAP;
  const clawCenterX = clawX * (CARD_W + GAP) + CARD_W / 2;

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
        🕹️ SELECT YOUR ACADEMIC DESTINY
      </div>
      <div style={{ fontSize: '12px', color: '#888', marginBottom: '20px' }}>
        Traditional dropdowns are no longer supported.
      </div>

      {/* Machine cabinet */}
      <div style={{
        display: 'inline-block',
        background: 'linear-gradient(180deg,#e8e0ff,#c8c0ee)',
        border: '4px solid #6a50aa',
        borderRadius: '12px',
        padding: '16px 20px 20px',
        boxShadow: '0 8px 24px rgba(100,80,160,0.3)',
        position: 'relative',
        maxWidth: '100%',
      }}>
        {/* Glass window */}
        <div style={{
          background: 'rgba(200,240,255,0.5)',
          border: '3px solid #8ab',
          borderRadius: '8px',
          padding: '12px',
          position: 'relative',
          width: totalW + 24,
          maxWidth: '100%',
          overflow: 'hidden',
          minHeight: '180px',
        }}>
          {/* Claw track */}
          <div style={{ position: 'relative', height: '50px', marginBottom: '8px' }}>
            {/* Track line */}
            <div style={{ position: 'absolute', top: '8px', left: 0, right: 0, height: '3px', background: '#6a50aa', borderRadius: '2px' }} />
            {/* Claw */}
            <div style={{
              position: 'absolute',
              left: clawCenterX,
              top: 0,
              transform: 'translateX(-50%)',
              transition: 'left 0.3s cubic-bezier(.68,-0.55,.27,1.55)',
              display: 'flex', flexDirection: 'column', alignItems: 'center',
            }}>
              {/* Cable */}
              <div style={{ width: '2px', height: dropping ? '50px' : '24px', background: '#555', transition: 'height 0.5s ease' }} />
              {/* Claw arms */}
              <div style={{ display: 'flex', gap: clawOpen ? '12px' : '2px', transition: 'gap 0.3s ease', fontSize: '14px' }}>
                <span style={{ transform: clawOpen ? 'rotate(-30deg)' : 'rotate(10deg)', transition: 'transform 0.3s' }}>╱</span>
                <span style={{ transform: clawOpen ? 'rotate(30deg)' : 'rotate(-10deg)', transition: 'transform 0.3s' }}>╲</span>
              </div>
            </div>
          </div>

          {/* Degree cards */}
          <div style={{ display: 'flex', gap: GAP + 'px', justifyContent: 'center' }}>
            {DEGREES.map((deg, i) => (
              <div
                key={deg.id}
                style={{
                  width: CARD_W,
                  background: '#fff',
                  border: `2px solid ${clawX === i ? deg.color : '#ddd'}`,
                  borderRadius: '8px',
                  padding: '8px 4px',
                  textAlign: 'center',
                  flexShrink: 0,
                  transition: 'border-color 0.2s, transform 0.2s',
                  animation: fallingIdx === i ? 'mz-fall 0.8s ease forwards' : 'none',
                  transform: clawX === i ? 'scale(1.08)' : 'scale(1)',
                  boxShadow: clawX === i ? `0 4px 12px ${deg.color}44` : 'none',
                }}
              >
                <div style={{ fontSize: '20px' }}>{deg.emoji}</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold', color: deg.color, marginTop: '4px' }}>{deg.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginTop: '14px', flexWrap: 'wrap' }}>
          <button className="mz-btn" onClick={() => moveClaw(-1)} disabled={dropping}>◀ Left</button>
          <button className="mz-btn mz-btn-danger" onClick={drop} disabled={dropping}
            style={{ fontSize: '15px', padding: '10px 24px' }}>
            {dropping ? '⌛ Grabbing...' : '🪝 DROP'}
          </button>
          <button className="mz-btn" onClick={() => moveClaw(1)} disabled={dropping}>Right ▶</button>
        </div>

        {dropAttempts > 0 && dropAttempts <= 2 && (
          <div style={{ marginTop: '8px', fontSize: '10px', color: '#8e44ad' }}>
            Attempts: {dropAttempts}/3 — Third time's the charm (guaranteed by academic policy)
          </div>
        )}
      </div>

      {/* Message */}
      {msg && (
        <div style={{ marginTop: '12px', animation: 'mz-slideUp 0.3s ease' }}>
          <InfoBanner msg={msg} color={msgColor} />
        </div>
      )}

      {/* Dev skip */}
      <div style={{ marginTop: '10px' }}>
        <button className="mz-btn mz-btn-grey" style={{ fontSize: '10px', padding: '4px 12px' }}
          onClick={() => onSelect(DEGREES[0])}>
          DEV: Skip → B.Tech
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 2 — BRANCH SHELL GAME
═══════════════════════════════════════════════════════ */
const BRANCHES_BY_DEGREE = {
  btech: [
    { id: 'cse', label: 'Computer Science & Engineering', emoji: '💻' },
    { id: 'ece', label: 'Electronics & Communication Engg.', emoji: '📡' },
    { id: 'ee',  label: 'Electrical Engineering', emoji: '⚡' },
    { id: 'me',  label: 'Mechanical Engineering', emoji: '⚙️' },
    { id: 'ce',  label: 'Civil Engineering', emoji: '🏗️' },
    { id: 'che', label: 'Chemical Engineering', emoji: '🧪' },
    { id: 'bt',  label: 'Biotechnology', emoji: '🧬' },
  ],
  mtech: [
    { id: 'cse', label: 'Computer Science & Engineering', emoji: '💻' },
    { id: 'vlsi', label: 'VLSI Design', emoji: '🔌' },
    { id: 'str',  label: 'Structural Engineering', emoji: '🏛️' },
    { id: 'cps',  label: 'Cyber Physical Systems', emoji: '🤖' },
  ],
  default: [
    { id: 'gen', label: 'General Programme', emoji: '📚' },
    { id: 'spec', label: 'Specialisation A', emoji: '🔬' },
    { id: 'adv', label: 'Advanced Studies', emoji: '🎓' },
  ],
};

function getBranches(degreeId) {
  return BRANCHES_BY_DEGREE[degreeId] || BRANCHES_BY_DEGREE.default;
}

// Deterministic swap pairs triggered per hover-attempt
const SWAP_PAIRS = [[0, 3], [1, 4], [2, 5], [0, 2]];

function BranchShellGame({ degree, onSelect }) {
  const branches = getBranches(degree.id);
  const [order, setOrder]       = useState(() => branches.map((_, i) => i));
  const [hoverAttempts, setHoverAttempts] = useState(0);
  const [hidden, setHidden]     = useState(false);
  const [rotated, setRotated]   = useState(new Set());
  const [swapping, setSwapping] = useState(null);
  const [msg, setMsg]           = useState('');
  const [wrongFlash, setWrongFlash] = useState(null);
  const [finalSelected, setFinalSelected] = useState(null);
  const hovered = useRef(false);

  const handleHover = useCallback(() => {
    if (hovered.current) return;
    hovered.current = true;
    setTimeout(() => { hovered.current = false; }, 600);

    const att = hoverAttempts + 1;
    setHoverAttempts(att);

    const pair = SWAP_PAIRS[(att - 1) % SWAP_PAIRS.length];
    if (pair[0] < order.length && pair[1] < order.length) {
      setSwapping(pair);
      setTimeout(() => {
        setOrder(o => {
          const n = [...o];
          if (pair[0] < n.length && pair[1] < n.length) {
            [n[pair[0]], n[pair[1]]] = [n[pair[1]], n[pair[0]]];
          }
          return n;
        });
        setSwapping(null);
      }, 300);
    }

    if (att === 2) { setHidden(true); setTimeout(() => setHidden(false), 1200); }
    if (att === 3) {
      const r = new Set([order[0], order[2]]);
      setRotated(r);
      setTimeout(() => setRotated(new Set()), 1500);
    }
    if (att === 4) setMsg('Departments have been reshuffled for administrative convenience.');
  }, [hoverAttempts, order]);

  const handleClick = (branchIdx) => {
    const branch = branches[order[branchIdx]];
    setFinalSelected(branch);
    // Show wrong branch first
    const wrong = branches.find(b => b.id !== branch.id) || branches[0];
    setWrongFlash(`Congratulations! You have chosen ${wrong.label}.`);
    setTimeout(() => {
      setWrongFlash(null);
      setMsg(`Correction issued. ${branch.label} has been restored.`);
      setTimeout(() => onSelect(branch), 1200);
    }, 1800);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
        🐚 SELECT YOUR BRANCH
      </div>
      <div style={{ fontSize: '12px', color: '#888', marginBottom: '16px' }}>
        Programme: <strong style={{ color: degree.color }}>{degree.emoji} {degree.label}</strong>
        &nbsp;— The cards may not cooperate.
      </div>

      {wrongFlash && <InfoBanner msg={wrongFlash} color="#e67e22" />}
      {msg && !wrongFlash && <InfoBanner msg={msg} color="#8e44ad" />}

      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${Math.min(4, Math.ceil(branches.length / 2))}, 1fr)`,
        gap: '10px', maxWidth: '580px', margin: '0 auto',
      }}>
        {order.slice(0, branches.length).map((branchIdx, displayIdx) => {
          const branch = branches[branchIdx];
          const isSwapping = swapping && (displayIdx === swapping[0] || displayIdx === swapping[1]);
          const isRotated  = rotated.has(branchIdx);
          return (
            <div
              key={branchIdx + '-' + displayIdx}
              onMouseEnter={handleHover}
              onClick={() => handleClick(displayIdx)}
              style={{
                background: '#fff',
                border: '2px solid #ddd',
                borderRadius: '8px',
                padding: '12px 8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                transform: isRotated ? 'rotate(8deg)' : isSwapping ? 'scale(0.9)' : 'scale(1)',
                animation: isSwapping ? 'mz-swap 0.3s ease' : 'none',
                boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
              }}
            >
              <div style={{ fontSize: '24px', marginBottom: '6px' }}>{branch.emoji}</div>
              <div style={{
                fontSize: '11px', fontWeight: 'bold', color: '#333', lineHeight: 1.3,
                filter: hidden ? 'blur(6px)' : 'none',
                transition: 'filter 0.3s',
              }}>
                {branch.label}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '12px' }}>
        <button className="mz-btn mz-btn-grey" style={{ fontSize: '10px', padding: '4px 12px' }}
          onClick={() => onSelect(getBranches(degree.id)[0])}>
          DEV: Skip → {getBranches(degree.id)[0].label}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 3 — SEMESTER SLOT MACHINE
═══════════════════════════════════════════════════════ */
// Deterministic spin outcomes for the target semester 4
const SPIN_RESULTS = [8, 404, 1, 4]; // spins 1-4
const SPIN_MSGS = [
  'Your semester has been promoted.',
  'Semester 404: Education Not Found.',
  'Academic time travel detected.',
  'Congratulations. You have located the present.',
];

const REEL_NUMS = [1, 2, 3, 4, 5, 6, 7, 8];

function SlotMachine({ degree, branch, onSelect }) {
  const [spinning, setSpinning]   = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [reelResult, setReelResult] = useState([2, 5, 7]); // initial display
  const [msg, setMsg]             = useState('');
  const [msgColor, setMsgColor]   = useState('#c00');
  const [animKey, setAnimKey]     = useState(0);

  const maxSems = degree.id === 'btech' ? 8 : degree.id === 'mtech' ? 4 : 6;

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setMsg('');
    setAnimKey(k => k + 1);

    const outcome = SPIN_RESULTS[Math.min(spinCount, SPIN_RESULTS.length - 1)];
    const sc = spinCount + 1;

    setTimeout(() => {
      setSpinCount(sc);
      setSpinning(false);
      // Set all three reels to show the outcome number
      setReelResult([outcome, outcome, outcome]);
      const m = SPIN_MSGS[Math.min(sc - 1, SPIN_MSGS.length - 1)];
      setMsg(m);
      setMsgColor(outcome === 4 ? '#27ae60' : '#c00');

      if (outcome === 4) {
        setTimeout(() => onSelect(4), 1000);
      }
    }, 1800);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
        🎰 SPIN FOR YOUR SEMESTER
      </div>
      <div style={{ fontSize: '12px', color: '#888', marginBottom: '20px' }}>
        {degree.emoji} {degree.label} — {branch.emoji} {branch.label}
        <br />Target: Semester 4 (best of luck)
      </div>

      {/* Slot machine cabinet */}
      <div style={{
        display: 'inline-block',
        background: 'linear-gradient(180deg,#2c2c2c,#1a1a1a)',
        borderRadius: '16px', padding: '20px 24px',
        boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
        border: '3px solid #444',
      }}>
        {/* Reels */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
          {[0, 1, 2].map(r => (
            <div key={r} style={{
              width: '70px', height: '100px',
              background: '#000', border: '3px solid #666',
              borderRadius: '6px', overflow: 'hidden',
              position: 'relative',
              boxShadow: 'inset 0 0 12px rgba(0,0,0,0.8)',
            }}>
              {/* Spinning strip */}
              <div
                key={animKey + '-' + r}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  animation: spinning ? `mz-reel ${0.6 + r * 0.2}s linear ${r * 0.1}s ${3}` : 'none',
                }}
              >
                {[...REEL_NUMS, ...REEL_NUMS].map((n, i) => (
                  <div key={i} style={{
                    height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '28px', fontWeight: '900',
                    color: n === reelResult[r] && !spinning ? '#ffd700' : '#fff',
                    fontFamily: 'monospace',
                    flexShrink: 0, width: '70px',
                  }}>{n}</div>
                ))}
              </div>
              {/* Final display (shown when not spinning) */}
              {!spinning && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '32px', fontWeight: '900',
                  color: reelResult[r] === 404 ? '#f44' : reelResult[r] === 4 ? '#ffd700' : '#fff',
                  fontFamily: 'monospace',
                  background: 'rgba(0,0,0,0.85)',
                }}>
                  {reelResult[r] === 404 ? '?' : reelResult[r]}
                </div>
              )}
              {/* Spinning overlay */}
              {spinning && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(0,0,0,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '28px', animation: 'mz-pulse 0.3s ease-in-out infinite',
                }}>⟳</div>
              )}
              {/* Highlight line */}
              <div style={{ position: 'absolute', top: '47%', left: 0, right: 0, height: '3px', background: 'rgba(255,215,0,0.6)', pointerEvents: 'none' }} />
            </div>
          ))}
        </div>

        <button
          className="mz-btn mz-btn-danger"
          onClick={spin}
          disabled={spinning}
          style={{ fontSize: '16px', padding: '12px 32px', width: '100%' }}
        >
          {spinning ? '🎰 Spinning...' : '🎰 SPIN'}
        </button>

        <div style={{ color: '#888', fontSize: '10px', marginTop: '8px' }}>
          Spins: {spinCount} | Target result in {Math.max(0, 4 - spinCount)} spin{4 - spinCount !== 1 ? 's' : ''}
        </div>
      </div>

      {msg && (
        <div style={{ marginTop: '12px', animation: 'mz-slideUp 0.3s ease' }}>
          <InfoBanner msg={msg} color={msgColor} />
        </div>
      )}

      <div style={{ marginTop: '10px' }}>
        <button className="mz-btn mz-btn-grey" style={{ fontSize: '10px', padding: '4px 12px' }}
          onClick={() => onSelect(4)}>
          DEV: Skip → Semester 4
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 4 — JIGSAW PUZZLE
═══════════════════════════════════════════════════════ */

// 9 pieces of a fictional syllabus
const PIECE_CONTENT = [
  { label: 'Course: Intro to Academic Confusion', sub: 'Credits: 4 | L-T-P: 3-1-0' },
  { label: 'Course: Data Structures & Confusion', sub: 'Credits: 4 | L-T-P: 3-0-2' },
  { label: 'Course: Advanced Deadline Mgmt.', sub: 'Credits: 3 | L-T-P: 2-1-0' },
  { label: 'Course: Applied Sleep Deprivation', sub: 'Credits: 2 | L-T-P: 1-0-2' },
  { label: '[HEADER] B.Tech CSE Sem 4 Syllabus\n2026-27', sub: 'MNNIT Allahabad' },
  { label: 'Course: Bureaucracy & Applications', sub: 'Credits: 3 | L-T-P: 3-0-0' },
  { label: 'Lab: Unnecessary Procedures Lab', sub: 'Credits: 2 | L-T-P: 0-0-4' },
  { label: 'Course: Engineering Mathematics IV', sub: 'Credits: 4 | L-T-P: 3-1-0' },
  { label: 'Course: Academic Survival Strategies', sub: 'Credits: 1 | L-T-P: 0-1-0' },
];

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = (i * 7 + 3) % (i + 1); // deterministic
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function JigsawPuzzle({ onComplete }) {
  const [pieces, setPieces] = useState(() => shuffleArr([...Array(9).keys()]));
  // pieces[i] = which piece content is currently at slot i
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [finalMoved, setFinalMoved] = useState(false);
  const [hintCount, setHintCount]   = useState(0);
  const [hintSlot, setHintSlot]     = useState(null);
  const [msg, setMsg]               = useState('');
  const [solved, setSolved]         = useState(false);

  // Check how many are correct
  const correctCount = pieces.filter((p, i) => p === i).length;

  useEffect(() => {
    if (correctCount === 8 && !finalMoved && !solved) {
      // Move the last correct piece away once
      const wrongSlot = pieces.findIndex((p, i) => p !== i);
      if (wrongSlot === -1) return; // all correct — solve
      setFinalMoved(true);
      setMsg('Curriculum revised during assembly.');
      // Swap the last wrong piece to another position
      setPieces(p => {
        const n = [...p];
        const lastWrong = n.findIndex((v, i) => v !== i);
        const target = (lastWrong + 3) % 9;
        [n[lastWrong], n[target]] = [n[target], n[lastWrong]];
        return n;
      });
    }
    if (correctCount === 9 && !solved) {
      setSolved(true);
      setMsg('');
      setTimeout(onComplete, 800);
    }
  }, [correctCount, finalMoved, solved, pieces, onComplete]);

  const onDragStart = (i) => setDragging(i);
  const onDragOver  = (e, i) => { e.preventDefault(); setDragOver(i); };
  const onDrop      = (i) => {
    if (dragging === null || dragging === i) { setDragging(null); setDragOver(null); return; }
    setPieces(p => {
      const n = [...p];
      [n[dragging], n[i]] = [n[i], n[dragging]];
      return n;
    });
    setDragging(null); setDragOver(null);
    setMsg('');
  };

  const handleHint = () => {
    const c = hintCount + 1;
    setHintCount(c);
    if (c <= 2) {
      // Wrong hint: highlight a correct piece as if it's wrong
      const correct = pieces.findIndex((p, i) => p === i);
      setHintSlot(correct);
      setMsg('Hint: Move that piece. (This hint may be incorrect.)');
    } else {
      // Useful hint after 3 presses
      const wrong = pieces.findIndex((p, i) => p !== i);
      setHintSlot(wrong);
      setMsg(`Hint: Piece at slot ${wrong + 1} is out of place.`);
    }
    setTimeout(() => setHintSlot(null), 2000);
  };

  if (solved) return (
    <div style={{ textAlign: 'center', padding: '32px', animation: 'mz-appear 0.4s ease' }}>
      <div style={{ fontSize: '36px', marginBottom: '8px' }}>🧩✅</div>
      <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60' }}>
        Syllabus Assembled!
      </div>
      <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>Proceeding to download approval...</div>
    </div>
  );

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
          🧩 ASSEMBLE THE SYLLABUS
        </div>
        <div style={{ fontSize: '12px', color: '#888' }}>
          Drag pieces into the correct order. ({correctCount}/9 correct)
        </div>
      </div>

      {msg && <InfoBanner msg={msg} color={msg.includes('Curriculum') ? '#e67e22' : '#35b0bd'} />}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '6px', maxWidth: '480px', margin: '0 auto 12px' }}>
        {pieces.map((pieceIdx, slotIdx) => {
          const piece = PIECE_CONTENT[pieceIdx];
          const isCorrect = pieceIdx === slotIdx;
          const isHinted  = hintSlot === slotIdx;
          const isDragOver = dragOver === slotIdx;
          return (
            <div
              key={slotIdx}
              className={`jig-piece${isCorrect ? ' correct' : ''}${isHinted ? ' wrong' : ''}`}
              draggable
              onDragStart={() => onDragStart(slotIdx)}
              onDragOver={e => onDragOver(e, slotIdx)}
              onDrop={() => onDrop(slotIdx)}
              style={{
                height: '110px',
                background: isDragOver ? '#e8f9fb' : isCorrect ? '#f0fff4' : '#fff',
                borderColor: isDragOver ? '#35b0bd' : isCorrect ? '#27ae60' : isHinted ? '#c00' : '#ccc',
                transform: isDragOver ? 'scale(1.04)' : undefined,
                flexDirection: 'column', gap: '4px',
              }}
            >
              <div style={{ fontSize: '9px', fontWeight: 'bold', color: '#333', lineHeight: 1.3 }}>
                {piece.label}
              </div>
              <div style={{ fontSize: '8px', color: '#888', lineHeight: 1.3 }}>
                {piece.sub}
              </div>
              <div style={{ fontSize: '8px', color: '#ccc' }}>Slot {slotIdx + 1}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="mz-btn mz-btn-warn" style={{ fontSize: '11px' }} onClick={handleHint}>
          💡 Hint ({hintCount < 3 ? 'possibly unreliable' : 'actually useful'})
        </button>
        <button className="mz-btn mz-btn-grey" style={{ fontSize: '10px', padding: '4px 12px' }}
          onClick={() => { setPieces([0,1,2,3,4,5,6,7,8]); setSolved(false); setMsg(''); setFinalMoved(true); }}>
          DEV: Solve puzzle
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 5 — DOWNLOAD APPROVAL CHAIN
═══════════════════════════════════════════════════════ */
const APPROVAL_CHAIN = [
  { id: 'student',  label: 'Student',            emoji: '🧑‍🎓' },
  { id: 'dept',     label: 'Department Office',   emoji: '🏢' },
  { id: 'hod',      label: 'HOD',                 emoji: '👨‍💼' },
  { id: 'dean',     label: 'Dean Academics',      emoji: '🎓' },
  { id: 'exam',     label: 'Examination Cell',    emoji: '📋' },
  { id: 'pigeon',   label: 'Campus Pigeon',        emoji: '🐦' },
  { id: 'back',     label: 'Back to Student',      emoji: '🔄' },
];

const APPROVAL_MSGS = {
  hod:    'Approval pending. The HOD is in a meeting about meetings.',
  dean:   'Forwarded back to HOD for further review.',
  exam:   'Document requires additional documentation of documentation.',
  pigeon: 'Your request is currently airborne. ETA: Unknown.',
  back:   'Full circle completed. Approval: Unsuccessful.',
};

function DownloadApproval({ degree, branch, semester, onDone }) {
  const [step, setStep]           = useState(-1);    // -1 = idle
  const [running, setRunning]     = useState(false);
  const [attempt, setAttempt]     = useState(0);
  const [chainMsg, setChainMsg]   = useState('');
  const [finalMsg, setFinalMsg]   = useState('');
  const [progPct, setProgPct]     = useState(0);
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const clear = () => timers.current.forEach(clearTimeout);

  const runChain = () => {
    if (running) return;
    setRunning(true);
    setStep(0);
    setChainMsg('');
    setFinalMsg('');
    setProgPct(0);
    clear();

    const att = attempt + 1;
    setAttempt(att);

    // Animate through chain
    APPROVAL_CHAIN.forEach((node, i) => {
      const t1 = setTimeout(() => {
        setStep(i);
        setProgPct(Math.round((i / (APPROVAL_CHAIN.length - 1)) * 94));
        if (APPROVAL_MSGS[node.id]) setChainMsg(APPROVAL_MSGS[node.id]);
      }, i * 900);
      timers.current.push(t1);
    });

    const totalTime = APPROVAL_CHAIN.length * 900 + 400;
    const t2 = setTimeout(() => {
      setRunning(false);
      if (att === 1) {
        // First attempt: fail
        setProgPct(28); // retreat
        setFinalMsg('Approval completed unsuccessfully.');
        setChainMsg('');
      } else {
        // Second attempt: succeed
        setProgPct(100);
        setFinalMsg('APPROVED. Generating document...');
        setTimeout(() => {
          downloadSyllabus(degree, branch, semester);
          onDone();
        }, 800);
      }
    }, totalTime);
    timers.current.push(t2);
  };

  const downloadSyllabus = (deg, br, sem) => {
    const content = `MNNITmare — Unofficial Parody Syllabus
══════════════════════════════════════════

Programme : ${deg.label}
Branch    : ${br.label}
Semester  : ${sem}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

COURSES (FICTIONAL — COMPETITION PARODY)

Course 1: Introduction to Academic Confusion       [4 Credits]
Course 2: Data Structures & Disorganization        [4 Credits]
Course 3: Advanced Deadline Management             [3 Credits]
Course 4: Applied Sleep Deprivation (Practical)    [2 Credits]
Course 5: Bureaucracy and Its Applications         [3 Credits]
Course 6: Laboratory of Unnecessary Procedures     [2 Credits]
Course 7: Engineering Mathematics IV               [4 Credits]
Course 8: Academic Survival Strategies             [1 Credit]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DISCLAIMER

This is fictional parody content created for a Worst UI/UX competition.
It is NOT an official syllabus of MNNIT Allahabad.
Official information: https://www.mnnit.ac.in

══════════════════════════════════════════`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `MNNITmare_Parody_Syllabus_${deg.id}_${br.id}_Sem${sem}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '16px' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
          📋 DOWNLOAD APPROVAL CHAIN
        </div>
        <div style={{ fontSize: '12px', color: '#888', marginBottom: '4px' }}>
          {degree.emoji} {degree.label} — {branch.emoji} {branch.label} — Semester {semester}
        </div>
        <div style={{ fontSize: '11px', color: '#aaa' }}>
          Attempt {attempt + 1} required (first attempt is for practice)
        </div>
      </div>

      {/* Chain visualisation */}
      <div style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
        gap: '4px', marginBottom: '16px', alignItems: 'center',
      }}>
        {APPROVAL_CHAIN.map((node, i) => (
          <React.Fragment key={node.id}>
            <div style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: '3px', padding: '8px 10px', borderRadius: '8px',
              background: step === i ? '#35b0bd' : step > i ? '#d4edda' : '#f5f5f5',
              border: `2px solid ${step === i ? '#35b0bd' : step > i ? '#27ae60' : '#ddd'}`,
              transition: 'all 0.4s ease',
              minWidth: '70px',
            }}>
              <div style={{ fontSize: '20px' }}>{node.emoji}</div>
              <div style={{ fontSize: '9px', textAlign: 'center', color: step === i ? '#fff' : '#555', fontWeight: step === i ? 'bold' : 'normal' }}>
                {node.label}
              </div>
              {step === i && running && (
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff', animation: 'mz-pulse 0.6s ease-in-out infinite' }} />
              )}
            </div>
            {i < APPROVAL_CHAIN.length - 1 && (
              <div style={{ color: step > i ? '#27ae60' : '#ccc', fontSize: '14px', transition: 'color 0.4s' }}>→</div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Progress bar */}
      <div style={{ marginBottom: '10px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#888', marginBottom: '3px' }}>
          <span>Approval Progress</span><span>{progPct}%</span>
        </div>
        <div style={{ background: '#e0e0e0', borderRadius: '6px', height: '12px', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: progPct + '%',
            background: finalMsg.includes('unsuccessfully') ? '#c00' : finalMsg.includes('APPROVED') ? '#27ae60' : '#35b0bd',
            transition: 'width 0.5s ease, background 0.4s',
            borderRadius: '6px',
          }} />
        </div>
      </div>

      {chainMsg && <InfoBanner msg={chainMsg} color="#8e44ad" />}
      {finalMsg  && <InfoBanner msg={finalMsg} color={finalMsg.includes('unsuccessfully') ? '#c00' : '#27ae60'} />}

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button className="mz-btn mz-btn-big" onClick={runChain} disabled={running}>
          {running ? '⏳ Processing...' : attempt === 0 ? '📤 Submit for Approval' : '📤 Try Again'}
        </button>
        <button className="mz-btn mz-btn-grey" style={{ fontSize: '10px', padding: '4px 12px' }}
          onClick={() => { downloadSyllabus(degree, branch, semester); onDone(); }}>
          DEV: Force Download
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE WRAPPER + PROGRESS BAR
═══════════════════════════════════════════════════════ */
const STAGE_LABELS = ['Programme', 'Branch', 'Semester', 'Syllabus', 'Download'];

function StageProgress({ stage }) {
  return (
    <div style={{ display: 'flex', gap: '0', marginBottom: '24px', alignItems: 'center' }}>
      {STAGE_LABELS.map((label, i) => (
        <React.Fragment key={i}>
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
            flex: 1,
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: i < stage ? '#27ae60' : i === stage ? '#35b0bd' : '#e0e0e0',
              color: i <= stage ? '#fff' : '#aaa',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '12px', fontWeight: 'bold',
              transition: 'background 0.4s',
            }}>{i < stage ? '✓' : i + 1}</div>
            <div style={{ fontSize: '9px', color: i === stage ? '#35b0bd' : i < stage ? '#27ae60' : '#aaa', fontWeight: i === stage ? 'bold' : 'normal' }}>
              {label}
            </div>
          </div>
          {i < STAGE_LABELS.length - 1 && (
            <div style={{ flex: 2, height: '2px', background: i < stage ? '#27ae60' : '#e0e0e0', transition: 'background 0.4s', marginBottom: '14px' }} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   EVIL EXTRAS — breadcrumb, back-btn, page title
═══════════════════════════════════════════════════════ */
const WRONG_CRUMBS = [
  ['Portal', 'Dashboard', 'Time Machine', 'Syllabus'],
  ['Home', 'Academic', 'Dimension 7B', 'Courses'],
  ['Academic', 'Somewhere', 'Dept. Under Emotional Review', 'Syllabus'],
];
function EvilBreadcrumb({ stage, degree, branch }) {
  const crumbSet = WRONG_CRUMBS[stage % WRONG_CRUMBS.length];
  return (
    <div style={{ fontSize: '11px', color: '#888', marginBottom: '10px', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
      {crumbSet.map((c, i) => (
        <span key={i}>
          {i > 0 && <span style={{ color: '#ccc' }}> › </span>}
          <span style={{ color: i === crumbSet.length - 1 ? '#333' : '#888' }}>{c}</span>
        </span>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TOP-LEVEL PAGE
═══════════════════════════════════════════════════════ */
export default function AcademicMaze() {
  const [stage, setStage]       = useState(0);     // 0=claw 1=branch 2=slot 3=jigsaw 4=download 5=done
  const [degree, setDegree]     = useState(null);
  const [branch, setBranch]     = useState(null);
  const [semester, setSemester] = useState(null);
  const [interactionCount, setInteractionCount] = useState(0);
  const [pageTitle, setPageTitle] = useState('UG & PG Programmes');
  const prefersReduced = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  // Increment interaction count and maybe change page title
  const interact = useCallback(() => {
    setInteractionCount(c => {
      const n = c + 1;
      if (n >= 5) setPageTitle('Academic Survival Simulator');
      return n;
    });
  }, []);

  const reset = () => {
    setStage(0); setDegree(null); setBranch(null); setSemester(null);
    setInteractionCount(0); setPageTitle('UG & PG Programmes');
  };

  // Tooltip label occasionally changes
  const branchLabel = branch
    ? (interactionCount % 7 === 0 ? 'Department Under Emotional Review' : branch.label)
    : null;

  return (
    <Layout showBreadcrumb={false}>
      <style>{MAZE_STYLES}</style>

      {/* Page heading */}
      <div style={{ background: '#35b0bd', color: '#fff', padding: '10px 16px', marginBottom: '0' }}>
        <h1 style={{ margin: 0, fontSize: '17px', fontWeight: 'bold' }}>{pageTitle}</h1>
        <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '2px' }}>
          Unofficial competition parody — fictional programme information only
        </div>
      </div>

      <div className="mnnit-container" style={{ padding: '20px 10px 40px' }}>
        <EvilBreadcrumb stage={stage} degree={degree} branch={branch} />

        {/* Stage progress */}
        <StageProgress stage={stage} />

        {/* Selection summary */}
        {(degree || branch || semester) && (
          <div style={{
            background: '#f9f9f9', border: '1px solid #e0e0e0', borderRadius: '6px',
            padding: '8px 14px', marginBottom: '16px', fontSize: '12px',
            display: 'flex', gap: '16px', flexWrap: 'wrap',
          }}>
            {degree   && <span>🎓 <strong>{degree.label}</strong></span>}
            {branch   && <span>📚 <strong>{branchLabel}</strong></span>}
            {semester && <span>📅 <strong>Semester {semester}</strong></span>}
            <span
              style={{ color: '#888', fontSize: '10px', cursor: 'default' }}
              title="For assistance, please consult your future self."
            >
              ℹ️
            </span>
          </div>
        )}

        {/* Main stage content */}
        <div className="mz-card" style={{ maxWidth: '640px', margin: '0 auto' }}>
          {stage === 0 && (
            <ClawMachine onSelect={d => { setDegree(d); setStage(1); interact(); }} />
          )}
          {stage === 1 && degree && (
            <BranchShellGame degree={degree} onSelect={b => { setBranch(b); setStage(2); interact(); }} />
          )}
          {stage === 2 && degree && branch && (
            <SlotMachine degree={degree} branch={branch} onSelect={s => { setSemester(s); setStage(3); interact(); }} />
          )}
          {stage === 3 && (
            <JigsawPuzzle onComplete={() => { setStage(4); interact(); }} />
          )}
          {stage === 4 && degree && branch && semester && (
            <DownloadApproval
              degree={degree} branch={branch} semester={semester}
              onDone={() => { setStage(5); interact(); }}
            />
          )}
          {stage === 5 && (
            <div style={{ textAlign: 'center', padding: '32px 24px', animation: 'mz-appear 0.4s ease' }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>🎉</div>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#27ae60', marginBottom: '8px' }}>
                Syllabus Downloaded!
              </div>
              <div style={{ fontSize: '12px', color: '#888', marginBottom: '20px', lineHeight: 1.6 }}>
                Congratulations. You have survived the Academic Maze.
                <br />Only 23 more bureaucratic steps remain in your academic career.
              </div>
              <button className="mz-btn mz-btn-grey" onClick={reset}>🔄 Start Over</button>
            </div>
          )}
        </div>

        {/* Dev controls */}
        <div style={{ textAlign: 'center', marginTop: '20px', display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button onClick={reset} style={{ background: 'none', border: '1px dashed #ccc', borderRadius: '4px', padding: '4px 12px', fontSize: '10px', color: '#aaa', cursor: 'pointer' }}>
            DEV: Reset Maze
          </button>
          <button onClick={() => { setDegree(DEGREES[0]); setBranch(getBranches('btech')[0]); setSemester(4); setStage(4); }}
            style={{ background: 'none', border: '1px dashed #35b0bd', borderRadius: '4px', padding: '4px 12px', fontSize: '10px', color: '#35b0bd', cursor: 'pointer' }}>
            DEV: Skip to Download
          </button>
        </div>
      </div>
    </Layout>
  );
}
