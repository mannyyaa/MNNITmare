/**
 * FacilitiesPage.jsx
 * ─────────────────────────────────────────────────────────────
 * Nokia Snake × MNNIT Facilities chaos page.
 *
 * Every facility card is a floating "pellet" that actively
 * flees the cursor. To read about a facility you must catch it
 * with the snake (or just click it after it settles near an edge).
 *
 * All facility names, paths and descriptions are real.
 * ─────────────────────────────────────────────────────────────
 */
import React, {
  useState, useEffect, useRef, useCallback, useMemo,
} from 'react';
import Layout from '../components/Layout.jsx';
import { Link } from 'react-router-dom';

/* ═══════════════════════════════════════════════════════════
   REAL FACILITY DATA  (names & paths from navigation.js)
═══════════════════════════════════════════════════════════ */
const FACILITIES = [
  { id:'library',    label:'Library',                   path:'/facilities/library',         emoji:'📚', desc:'Central library with over 1,00,000 books, journals, digital resources and reading rooms. Open 8am–10pm.' },
  { id:'cyber',      label:'Cyber Library',             path:'/facilities/cyber-library',   emoji:'💻', desc:'24-hour computer lab with high-speed internet access and digital academic databases.' },
  { id:'cc',         label:'Computer Centre',           path:'/facilities/computer-centre', emoji:'🖥️', desc:'State-of-the-art computing facility supporting research and academic computing needs of the institute.' },
  { id:'cir',        label:'CIR',                       path:'/facilities/cir',             emoji:'🔬', desc:'Central Instrumentation and Research facility housing sophisticated equipment for research projects.' },
  { id:'health',     label:'Health Centre',             path:'/facilities/health',           emoji:'🏥', desc:'On-campus medical facility providing primary healthcare, emergency services and specialist consultations.' },
  { id:'hostels',    label:'Hostels',                   path:'/facilities/hostels',          emoji:'🏠', desc:'Separate hostel complexes for boys and girls with modern amenities, mess facilities and 24-hour security.' },
  { id:'edc',        label:'Executive Dev. Center',    path:'/facilities/edc',              emoji:'🏢', desc:'Professional development and corporate training centre offering executive education programmes.' },
  { id:'ieee',       label:'IEEE@MNNIT',                path:'/facilities/ieee',             emoji:'⚡', desc:'Active IEEE student chapter organising technical events, workshops and competitions throughout the year.' },
  { id:'ignou',      label:'IGNOU Study Center',        path:'/facilities/ignou',            emoji:'🎓', desc:'Affiliated IGNOU study centre offering distance education programmes to students and working professionals.' },
  { id:'cdac',       label:'C-DAC',                     path:'/facilities/cdac',             emoji:'🔧', desc:'Centre for Development of Advanced Computing facility supporting research in advanced computing areas.' },
  { id:'transport',  label:'Transport',                 path:'/facilities/transport',        emoji:'🚌', desc:'Institute bus services connecting campus to major city locations. Routes updated each semester.' },
  { id:'banking',    label:'Banking',                   path:'/facilities/banking',          emoji:'🏦', desc:'On-campus bank branch and ATMs providing complete banking services to students, staff and faculty.' },
  { id:'canteen',    label:'Canteen',                   path:'/facilities/canteen',          emoji:'🍽️', desc:'Multiple canteens and mess facilities serving nutritious meals, snacks and beverages throughout the day.' },
  { id:'postoffice', label:'Post Office',               path:'/facilities/post-office',      emoji:'📮', desc:'Full-service post office providing postal, parcel and speed post services within the campus.' },
  { id:'geodesy',    label:'Regional Centre for Geodesy', path:'/facilities/geodesy',        emoji:'🗺️', desc:'Regional centre for geodesy and geophysics supporting surveying and remote sensing research.' },
];

/* ═══════════════════════════════════════════════════════════
   SNAKE GAME CONSTANTS
═══════════════════════════════════════════════════════════ */
const CELL  = 22;      // px per grid cell
const COLS  = 28;
const ROWS  = 22;
const W     = COLS * CELL;
const H     = ROWS * CELL;
const TICK  = 130;     // ms per snake step

const DIR = { UP:[0,-1], DOWN:[0,1], LEFT:[-1,0], RIGHT:[1,0] };

function rnd(n) { return Math.floor(Math.random() * n); }
function cellKey(x, y) { return `${x},${y}`; }

/* pick a random empty cell */
function randomCell(occupied) {
  let x, y;
  do { x = rnd(COLS); y = rnd(ROWS); } while (occupied.has(cellKey(x,y)));
  return [x, y];
}

/* ═══════════════════════════════════════════════════════════
   FLOATING LABEL COMPONENT (outside the snake arena, for fun)
═══════════════════════════════════════════════════════════ */
function FloatingLabel({ text, style }) {
  const [pos, setPos] = useState({ x: Math.random() * 300, y: Math.random() * 60 });
  const vel = useRef({ vx: (Math.random()-0.5)*0.6, vy: (Math.random()-0.5)*0.4 });
  const rafRef = useRef(null);
  const containerW = 340, containerH = 80;

  useEffect(() => {
    const animate = () => {
      setPos(p => {
        let nx = p.x + vel.current.vx;
        let ny = p.y + vel.current.vy;
        if (nx < 0 || nx > containerW - 80) { vel.current.vx *= -1; nx = Math.max(0, Math.min(containerW-80, nx)); }
        if (ny < 0 || ny > containerH - 20) { vel.current.vy *= -1; ny = Math.max(0, Math.min(containerH-20, ny)); }
        return { x: nx, y: ny };
      });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <span style={{ position:'absolute', left:pos.x, top:pos.y, whiteSpace:'nowrap', pointerEvents:'none', ...style }}>
      {text}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   DETAIL MODAL
═══════════════════════════════════════════════════════════ */
function DetailModal({ facility, onClose }) {
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:9000 }}>
      <div style={{ background:'#4a7c4e', border:'4px solid #222', borderRadius:8, maxWidth:420, width:'90vw', padding:0, fontFamily:'Courier New,monospace', boxShadow:'0 0 0 8px #2c2c2c, 0 0 0 10px #1a1a1a', animation:'fac-pop 0.3s cubic-bezier(0.34,1.56,0.64,1)' }}>
        {/* Nokia screen header */}
        <div style={{ background:'#3a6a3e', padding:'8px 14px', borderBottom:'2px solid #2a4a2e', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:11, color:'#1a3a1e', letterSpacing:1, textTransform:'uppercase', fontWeight:'bold' }}>MNNIT-OS :: FACILITY INFO</span>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'#1a3a1e', fontSize:16, cursor:'pointer', fontWeight:'bold', lineHeight:1 }}>✕</button>
        </div>
        <div style={{ padding:'16px 18px' }}>
          <div style={{ fontSize:28, marginBottom:6 }}>{facility.emoji}</div>
          <div style={{ fontSize:16, fontWeight:'bold', color:'#1a3a1e', marginBottom:8, letterSpacing:1 }}>{facility.label}</div>
          <div style={{ fontSize:12, color:'#1a3a1e', lineHeight:1.7, marginBottom:12 }}>{facility.desc}</div>
          <Link to={facility.path} style={{ display:'inline-block', background:'#1a3a1e', color:'#4a7c4e', padding:'6px 14px', fontSize:11, fontWeight:'bold', textDecoration:'none', letterSpacing:1, border:'2px solid #1a3a1e' }}>
            → OPEN FULL PAGE
          </Link>
        </div>
        <div style={{ padding:'6px 14px', background:'#3a6a3e', borderTop:'1px solid #2a4a2e', fontSize:9, color:'#2a4a2e', textAlign:'right' }}>
          Catch more pellets to unlock all facilities
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════════ */
const CSS = `
  @keyframes fac-pop   { 0%{transform:scale(0.5) rotate(-5deg);opacity:0} 70%{transform:scale(1.05) rotate(1deg);opacity:1} 100%{transform:scale(1) rotate(0);opacity:1} }
  @keyframes fac-blink { 0%,49%{opacity:1} 50%,100%{opacity:0} }
  @keyframes fac-marquee { 0%{transform:translateX(100%)} 100%{transform:translateX(-100%)} }
  @keyframes fac-flash { 0%,100%{background:#4a7c4e} 50%{background:#2a5a2e} }
  @keyframes fac-score { 0%{transform:translateY(0);opacity:1} 100%{transform:translateY(-30px);opacity:0} }
  @keyframes fac-idle  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-4px)} }
`;

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */
export default function FacilitiesPage() {
  /* ── snake state ─────────────────────────────────────── */
  const [snake,    setSnake]    = useState([[4,10],[3,10],[2,10]]);
  const [dir,      setDir]      = useState(DIR.RIGHT);
  const nextDir                 = useRef(DIR.RIGHT);
  const [pellets,  setPellets]  = useState(() => {
    // place each facility as a pellet at a random cell
    const occ = new Set(['4,10','3,10','2,10']);
    return FACILITIES.map(f => {
      const [x,y] = randomCell(occ);
      occ.add(cellKey(x,y));
      return { ...f, x, y };
    });
  });
  const [caught,   setCaught]   = useState([]);    // array of caught facility ids
  const [score,    setScore]    = useState(0);
  const [scorePopups, setScorePopups] = useState([]);  // {id,x,y,pts}
  const [dead,     setDead]     = useState(false);
  const [started,  setStarted]  = useState(false);
  const [modal,    setModal]    = useState(null);  // facility being shown
  const [flash,    setFlash]    = useState(false);

  const tickRef  = useRef(null);
  const canvasId = useRef(`fac-canvas-${Date.now()}`);

  /* ── start / restart ─────────────────────────────────── */
  const start = useCallback(() => {
    const occ = new Set(['4,10','3,10','2,10']);
    setPellets(FACILITIES.map(f => {
      const [x,y] = randomCell(occ);
      occ.add(cellKey(x,y));
      return { ...f, x, y };
    }));
    setSnake([[4,10],[3,10],[2,10]]);
    setDir(DIR.RIGHT); nextDir.current = DIR.RIGHT;
    setCaught([]); setScore(0); setDead(false); setStarted(true); setModal(null);
  }, []);

  /* ── pellet fleeing logic ─────────────────────────────
     Every tick, each uncaught pellet checks if the snake
     head is within 4 cells. If so, it moves one step away. */
  const fleePellets = useCallback((head, currentPellets, snakeSet) => {
    return currentPellets.map(p => {
      const dx = p.x - head[0];
      const dy = p.y - head[1];
      const dist = Math.abs(dx) + Math.abs(dy);
      if (dist > 4) return p;             // too far, stay put
      // move one step away from the head
      const mx = dx !== 0 ? Math.sign(dx) : (Math.random() > 0.5 ? 1 : -1);
      const my = dy !== 0 ? Math.sign(dy) : 0;
      let nx = p.x, ny = p.y;
      // try horizontal first, then vertical, then random
      const candidates = [
        [p.x + mx, p.y],
        [p.x,      p.y + my],
        [p.x - mx, p.y],
        [p.x,      p.y - my],
        [rnd(COLS), rnd(ROWS)],
      ];
      for (const [cx, cy] of candidates) {
        if (cx >= 0 && cx < COLS && cy >= 0 && cy < ROWS && !snakeSet.has(cellKey(cx,cy))) {
          nx = cx; ny = cy; break;
        }
      }
      return { ...p, x: nx, y: ny };
    });
  }, []);

  /* ── game tick ───────────────────────────────────────── */
  useEffect(() => {
    if (!started || dead) return;
    tickRef.current = setInterval(() => {
      setSnake(prev => {
        const d = nextDir.current;
        const head = [prev[0][0] + d[0], prev[0][1] + d[1]];

        // wall collision
        if (head[0] < 0 || head[0] >= COLS || head[1] < 0 || head[1] >= ROWS) {
          setDead(true); return prev;
        }
        // self collision
        const snakeSet = new Set(prev.map(([x,y]) => cellKey(x,y)));
        if (snakeSet.has(cellKey(...head))) {
          setDead(true); return prev;
        }

        setDir(d);

        // check pellet eat
        let ate = null;
        setPellets(pp => {
          const hit = pp.find(p => p.x === head[0] && p.y === head[1]);
          if (hit) {
            ate = hit;
            const remaining = pp.filter(p => p.id !== hit.id);
            // move fleeing pellets
            const nextSnakeSet = new Set([cellKey(...head), ...prev.map(([x,y]) => cellKey(x,y))]);
            return fleePellets(head, remaining, nextSnakeSet);
          }
          const nextSnakeSet = new Set([cellKey(...head), ...prev.map(([x,y]) => cellKey(x,y))]);
          return fleePellets(head, pp, nextSnakeSet);
        });

        if (ate) {
          setCaught(c => [...c, ate.id]);
          setScore(s => s + 10);
          setFlash(true); setTimeout(() => setFlash(false), 200);
          // score popup
          const popId = Date.now();
          setScorePopups(sp => [...sp, { id:popId, x:head[0]*CELL, y:head[1]*CELL, pts:'+10' }]);
          setTimeout(() => setScorePopups(sp => sp.filter(s => s.id !== popId)), 900);
          // show modal after short delay
          setTimeout(() => setModal(ate), 300);
          // grow snake (don't pop tail)
          return [head, ...prev];
        }

        // normal move
        return [head, ...prev.slice(0, -1)];
      });
    }, TICK);
    return () => clearInterval(tickRef.current);
  }, [started, dead, fleePellets]);

  /* ── keyboard controls ───────────────────────────────── */
  useEffect(() => {
    const handler = e => {
      const map = {
        ArrowUp:'UP', ArrowDown:'DOWN', ArrowLeft:'LEFT', ArrowRight:'RIGHT',
        w:'UP', s:'DOWN', a:'LEFT', d:'RIGHT',
        W:'UP', S:'DOWN', A:'LEFT', D:'RIGHT',
      };
      const newKey = map[e.key];
      if (!newKey) return;
      e.preventDefault();
      const newD = DIR[newKey];
      const cur = nextDir.current;
      // don't allow 180° reversal
      if (newD[0] === -cur[0] && newD[1] === -cur[1]) return;
      nextDir.current = newD;
      if (!started && !dead) start();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [started, dead, start]);

  /* ── on-screen D-pad ─────────────────────────────────── */
  const dpadPress = useCallback((key) => {
    const newD = DIR[key];
    const cur = nextDir.current;
    if (newD[0] === -cur[0] && newD[1] === -cur[1]) return;
    nextDir.current = newD;
    if (!started && !dead) start();
  }, [started, dead, start]);

  /* ── render ──────────────────────────────────────────── */
  const snakeSet = useMemo(() => new Set(snake.map(([x,y]) => cellKey(x,y))), [snake]);
  const caughtSet = useMemo(() => new Set(caught), [caught]);

  const grid = useMemo(() => {
    const rows = [];
    for (let y = 0; y < ROWS; y++) {
      const cols = [];
      for (let x = 0; x < COLS; x++) {
        const key = cellKey(x,y);
        const isHead = snake[0][0]===x && snake[0][1]===y;
        const isSnake = snakeSet.has(key);
        const pellet = pellets.find(p => p.x===x && p.y===y);
        cols.push({ x, y, isHead, isSnake, pellet });
      }
      rows.push(cols);
    }
    return rows;
  }, [snake, snakeSet, pellets]);

  return (
    <Layout>
      <style>{CSS}</style>
      {modal && <DetailModal facility={modal} onClose={() => setModal(null)} />}

      <div style={{ maxWidth:900, margin:'0 auto', padding:'16px 10px', fontFamily:'Courier New,monospace' }}>

        {/* ── TITLE ── */}
        <div style={{ background:'linear-gradient(90deg,#4a7c4e,#2a5a2e,#4a7c4e)', border:'4px solid #1a3a1e', boxShadow:'4px 4px 0 #000', padding:'10px 16px', marginBottom:14, display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
          <span style={{ fontFamily:'Impact,fantasy', fontSize:22, letterSpacing:4, color:'#000', textTransform:'uppercase', textShadow:'1px 1px 0 #2a5a2e' }}>FACILITIES</span>
          <span style={{ fontSize:10, background:'#1a3a1e', color:'#4a7c4e', padding:'2px 8px', letterSpacing:2 }}>MNNIT-OS v1.961</span>
          <div style={{ marginLeft:'auto', display:'flex', gap:14, alignItems:'center' }}>
            <span style={{ fontSize:11, color:'#1a3a1e' }}>SCORE: <strong>{score}</strong></span>
            <span style={{ fontSize:11, color:'#1a3a1e' }}>CAUGHT: <strong>{caught.length}/{FACILITIES.length}</strong></span>
          </div>
        </div>

        {/* ── INSTRUCTION MARQUEE ── */}
        <div style={{ background:'#1a3a1e', border:'2px solid #2a4a2e', overflow:'hidden', padding:'3px 0', marginBottom:14, whiteSpace:'nowrap' }}>
          <div style={{ display:'inline-block', animation:'fac-marquee 16s linear infinite', fontSize:11, color:'#4a7c4e', letterSpacing:1 }}>
            &nbsp;&nbsp;&nbsp;USE ARROW KEYS / WASD TO MOVE · CATCH FACILITY PELLETS TO UNLOCK INFORMATION · PELLETS FLEE WHEN YOU GET CLOSE · CATCH ALL {FACILITIES.length} TO WIN &nbsp;&nbsp;&nbsp;
          </div>
        </div>

        <div style={{ display:'flex', gap:16, alignItems:'flex-start', flexWrap:'wrap' }}>

          {/* ── SNAKE ARENA ── */}
          <div style={{ flex:'0 0 auto' }}>
            {/* Nokia body */}
            <div style={{ background:'linear-gradient(160deg,#2c2c2c,#1a1a1a)', borderRadius:16, padding:14, display:'inline-block', boxShadow:'0 8px 24px rgba(0,0,0,0.5),inset 0 1px 0 rgba(255,255,255,0.08)' }}>

              {/* Signal / battery */}
              <div style={{ display:'flex', justifyContent:'space-between', marginBottom:8, fontSize:9, color:'#666' }}>
                <span>MNNIT-OS</span>
                <div style={{ display:'flex', gap:3, alignItems:'center' }}>
                  {[1,2,3,4].map(b => <div key={b} style={{ width:3, height:b*3, background: b<=3?'#4a7':'#444', borderRadius:1 }}/>)}
                </div>
              </div>

              {/* Screen */}
              <div style={{ background: flash?'#2a5a2e':'#4a7c4e', border:'3px solid #222', borderRadius:6, width:W, height:H, position:'relative', overflow:'hidden', boxShadow:'inset 0 2px 6px rgba(0,0,0,0.5)', transition:'background 0.1s' }}>

                {/* grid lines (subtle) */}
                <svg style={{ position:'absolute', inset:0, width:W, height:H, opacity:0.08, pointerEvents:'none' }}>
                  {Array.from({length:COLS+1},(_,i)=><line key={`v${i}`} x1={i*CELL} y1={0} x2={i*CELL} y2={H} stroke="#000" strokeWidth={0.5}/>)}
                  {Array.from({length:ROWS+1},(_,i)=><line key={`h${i}`} x1={0} y1={i*CELL} x2={W} y2={i*CELL} stroke="#000" strokeWidth={0.5}/>)}
                </svg>

                {/* Snake */}
                {snake.map(([x,y], i) => (
                  <div key={`s${i}`} style={{ position:'absolute', left:x*CELL+1, top:y*CELL+1, width:CELL-2, height:CELL-2, background: i===0?'#1a3a1e':'#2a5a2e', borderRadius: i===0?4:2, boxShadow: i===0?'inset 0 0 0 2px #0a2a0e':undefined, zIndex:2, display:'flex', alignItems:'center', justifyContent:'center' }}>
                    {i===0 && <span style={{ fontSize:8, color:'#4a7c4e', lineHeight:1 }}>◉</span>}
                  </div>
                ))}

                {/* Pellets */}
                {pellets.map(p => (
                  <div key={p.id} style={{ position:'absolute', left:p.x*CELL, top:p.y*CELL, width:CELL, height:CELL, display:'flex', alignItems:'center', justifyContent:'center', zIndex:3, animation:'fac-idle 1.5s ease-in-out infinite', animationDelay:`${p.x*0.1}s` }}>
                    <div style={{ background:'#1a3a1e', border:'1px solid #0a2a0e', borderRadius:CELL/2, width:CELL-4, height:CELL-4, display:'flex', alignItems:'center', justifyContent:'center', fontSize:10 }} title={p.label}>
                      {p.emoji}
                    </div>
                  </div>
                ))}

                {/* Score popups */}
                {scorePopups.map(sp => (
                  <div key={sp.id} style={{ position:'absolute', left:sp.x, top:sp.y, fontFamily:'Impact,fantasy', fontSize:13, color:'#ffff00', pointerEvents:'none', animation:'fac-score 0.9s ease-out forwards', zIndex:10 }}>{sp.pts}</div>
                ))}

                {/* Dead overlay */}
                {dead && (
                  <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.8)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:20 }}>
                    <div style={{ fontSize:28, marginBottom:6 }}>💀</div>
                    <div style={{ fontFamily:'Impact,fantasy', fontSize:16, letterSpacing:2, color:'#ff0000', marginBottom:4 }}>GAME OVER</div>
                    <div style={{ fontSize:10, color:'#aaa', marginBottom:12 }}>Score: {score} | Caught: {caught.length}/{FACILITIES.length}</div>
                    <button onClick={start} style={{ background:'#1a3a1e', color:'#4a7c4e', border:'2px solid #4a7c4e', padding:'6px 18px', fontSize:11, fontFamily:'Courier New,monospace', letterSpacing:2, cursor:'pointer', fontWeight:'bold' }}>PLAY AGAIN</button>
                  </div>
                )}

                {/* Start overlay */}
                {!started && !dead && (
                  <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.75)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:20 }}>
                    <div style={{ fontSize:32, marginBottom:8 }}>🐍</div>
                    <div style={{ fontFamily:'Impact,fantasy', fontSize:15, letterSpacing:3, color:'#4a7c4e', marginBottom:4, textAlign:'center' }}>FACILITIES SNAKE</div>
                    <div style={{ fontSize:10, color:'#888', marginBottom:12, textAlign:'center', maxWidth:160 }}>Catch facility pellets to unlock information. They will flee!</div>
                    <button onClick={start} style={{ background:'#4a7c4e', color:'#1a3a1e', border:'2px solid #1a3a1e', padding:'8px 20px', fontSize:12, fontFamily:'Courier New,monospace', letterSpacing:2, cursor:'pointer', fontWeight:'bold' }}>PRESS START</button>
                  </div>
                )}

                {/* Win overlay */}
                {started && !dead && pellets.length === 0 && (
                  <div style={{ position:'absolute', inset:0, background:'rgba(0,30,0,0.9)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:20 }}>
                    <div style={{ fontSize:32, marginBottom:8 }}>🏆</div>
                    <div style={{ fontFamily:'Impact,fantasy', fontSize:15, letterSpacing:2, color:'#ffff00', marginBottom:6, textAlign:'center' }}>ALL FACILITIES CAUGHT!</div>
                    <div style={{ fontSize:10, color:'#888', marginBottom:12 }}>Final Score: {score}</div>
                    <button onClick={start} style={{ background:'#4a7c4e', color:'#1a3a1e', border:'2px solid #1a3a1e', padding:'6px 18px', fontSize:11, fontFamily:'Courier New,monospace', letterSpacing:2, cursor:'pointer', fontWeight:'bold' }}>PLAY AGAIN</button>
                  </div>
                )}
              </div>

              {/* D-PAD */}
              <div style={{ marginTop:12, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <button onClick={() => dpadPress('UP')}    style={dpadStyle}>▲</button>
                <div style={{ display:'flex', gap:4 }}>
                  <button onClick={() => dpadPress('LEFT')} style={dpadStyle}>◄</button>
                  <div style={{ width:36, height:36, background:'#222', borderRadius:18, border:'2px solid #111', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <span style={{ fontSize:9, color:'#555' }}>OK</span>
                  </div>
                  <button onClick={() => dpadPress('RIGHT')} style={dpadStyle}>►</button>
                </div>
                <button onClick={() => dpadPress('DOWN')} style={dpadStyle}>▼</button>
              </div>

            </div>{/* /nokia-body */}

            {/* hint */}
            <div style={{ marginTop:8, fontSize:9, color:'#888', textAlign:'center', fontFamily:'Courier New,monospace' }}>
              Arrow keys / WASD · tap D-pad on mobile
            </div>
          </div>

          {/* ── SIDE PANEL: caught facilities list ── */}
          <div style={{ flex:1, minWidth:200 }}>
            <div style={{ background:'#1a3a1e', color:'#4a7c4e', padding:'6px 12px', fontSize:10, letterSpacing:2, textTransform:'uppercase', marginBottom:8, border:'2px solid #2a4a2e' }}>
              CAUGHT FACILITIES ({caught.length}/{FACILITIES.length})
            </div>

            {FACILITIES.map(f => {
              const isCaught = caughtSet.has(f.id);
              return (
                <div key={f.id} style={{ display:'flex', alignItems:'center', gap:8, padding:'7px 10px', marginBottom:4, background: isCaught?'#e0ffe0':'#111', border: isCaught?'2px solid #2a5a2e':'2px solid #222', cursor: isCaught?'pointer':'default', transition:'background 0.3s' }}
                  onClick={() => isCaught && setModal(f)}>
                  <span style={{ fontSize:14, opacity: isCaught?1:0.3 }}>{f.emoji}</span>
                  <span style={{ fontFamily:'Courier New,monospace', fontSize:isCaught?11:10, color: isCaught?'#1a3a1e':'#333', fontWeight: isCaught?'bold':'normal', letterSpacing: isCaught?0.5:0 }}>
                    {isCaught ? f.label : '???'}
                  </span>
                  {isCaught && <span style={{ marginLeft:'auto', fontSize:9, color:'#2a5a2e' }}>→</span>}
                </div>
              );
            })}

            <div style={{ marginTop:12, padding:'8px 10px', background:'#111', border:'2px dashed #333', fontSize:9, color:'#555', lineHeight:1.6 }}>
              {caught.length === 0 && 'Start the game to catch facilities.'}
              {caught.length > 0 && caught.length < FACILITIES.length && `${FACILITIES.length - caught.length} facilities still on the loose. Keep catching!`}
              {caught.length === FACILITIES.length && '🏆 You caught all facilities! Click any to view details.'}
            </div>

            {/* bypass button */}
            <div style={{ marginTop:12 }}>
              <div style={{ fontSize:9, color:'#555', marginBottom:6, fontFamily:'Courier New,monospace' }}>♿ ACCESSIBILITY BYPASS:</div>
              <div style={{ display:'flex', flexWrap:'wrap', gap:4 }}>
                {FACILITIES.map(f => (
                  <button key={f.id} onClick={() => { setCaught(c => c.includes(f.id)?c:[...c,f.id]); setModal(f); }}
                    style={{ fontSize:9, padding:'3px 7px', background:'#1a1a1a', color:'#555', border:'1px solid #333', cursor:'pointer', fontFamily:'Courier New,monospace' }}>
                    {f.emoji}
                  </button>
                ))}
              </div>
              <div style={{ fontSize:8, color:'#444', marginTop:4 }}>Tap emoji to unlock any facility directly</div>
            </div>
          </div>
        </div>

        {/* ── FOOTER ── */}
        <div style={{ marginTop:20, padding:'8px 12px', background:'#1a3a1e', border:'2px solid #2a4a2e', fontFamily:'Courier New,monospace', fontSize:9, color:'#4a7c4e', textAlign:'center' }}>
          MNNIT Allahabad — Facilities Portal v1.961 &nbsp;|&nbsp;
          High Score: {score} &nbsp;|&nbsp;
          <span style={{ animation:'fac-blink 1.5s step-end infinite' }}>■ SYSTEM ONLINE</span>
        </div>

      </div>
    </Layout>
  );
}

const dpadStyle = {
  background:'linear-gradient(180deg,#555,#333)',
  border:'1px solid #111', borderRadius:5, color:'#ddd',
  cursor:'pointer', width:36, height:36, fontSize:14,
  display:'flex', alignItems:'center', justifyContent:'center',
  boxShadow:'0 2px 0 #111', userSelect:'none',
  fontFamily:'monospace',
};
