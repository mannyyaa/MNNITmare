/**
 * FacilitiesPage.jsx — Nokia Snake parody, 2 lives only.
 * Fail both → mockery screen → all facility info revealed anyway.
 * Graphics are intentionally ugly retro pixel art.
 */
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Layout from '../components/Layout.jsx';
import { Link } from 'react-router-dom';

/* ─── FACILITY DATA (Cyber Library removed per request) ─── */
const FACILITIES = [
  { id:'library',    label:'Library',                      path:'/facilities/library',         char:'L', desc:'Central library with 1,00,000+ books, journals and digital resources. Open 8am–10pm on all days.' },
  { id:'cc',         label:'Computer Centre',              path:'/facilities/computer-centre', char:'C', desc:'State-of-the-art computing facility with high-speed internet, servers and 24x7 student access.' },
  { id:'cir',        label:'CIR',                          path:'/facilities/cir',             char:'R', desc:'Central Instrumentation and Research facility with sophisticated equipment for research projects.' },
  { id:'health',     label:'Health Centre',                path:'/facilities/health',          char:'H', desc:'On-campus medical facility offering primary healthcare, emergency services and specialist visits.' },
  { id:'hostels',    label:'Hostels',                      path:'/facilities/hostels',         char:'D', isHostel:true, desc:'Separate hostel blocks for boys and girls with mess, Wi-Fi, sports and 24-hour security.' },
  { id:'ieee',       label:'IEEE@MNNIT',                   path:'/facilities/ieee',            char:'I', desc:'Active IEEE student chapter organising workshops, hackathons and technical competitions.' },
  { id:'ignou',      label:'IGNOU Study Center',           path:'/facilities/ignou',           char:'G', desc:'Affiliated IGNOU centre offering distance education programmes to students and working professionals.' },
  { id:'cdac',       label:'C-DAC',                        path:'/facilities/cdac',            char:'K', desc:'Centre for Development of Advanced Computing — research in HPC, AI and embedded systems.' },
  { id:'transport',  label:'Transport',                    path:'/facilities/transport',       char:'T', desc:'Institute bus services connecting campus to major city locations. Routes revised each semester.' },
  { id:'banking',    label:'Banking',                      path:'/facilities/banking',         char:'B', desc:'On-campus bank branch and ATMs providing complete banking services to students and staff.' },
  { id:'canteen',    label:'Canteen',                      path:'/facilities/canteen',         char:'F', desc:'Multiple canteens and messes serving nutritious meals, snacks and beverages throughout the day.' },
  { id:'postoffice', label:'Post Office',                  path:'/facilities/post-office',     char:'P', desc:'Full-service post office providing postal, parcel and speed post services within the campus.' },
  { id:'geodesy',    label:'Regional Center for Geodesy',  path:'/facilities/geodesy',         char:'E', desc:'Regional centre for geodesy and geophysics supporting surveying and remote sensing research.' },
];

/* ─── MOCKERY LINES (shown after 2 deaths) ─── */
const MOCKERY = [
  "lmaooo you died TWICE at snake. this is a NOKIA game bro 😭",
  "even a 2001 Nokia 3310 is judging you rn",
  "congratulations! you have officially failed a game designed for children",
  "the snake was running AWAY from you and you STILL hit the wall",
  "ok we give up. here's the info. please never play snake again 🙏",
  "your ancestors who survived actual snakes are very disappointed",
  "TWO. LIVES. and you wasted both. incredible.",
];

/* ─── SNAKE CONSTANTS ─── */
const CELL = 18;
const COLS = 24;
const ROWS = 18;
const W    = COLS * CELL;
const H    = ROWS * CELL;
const TICK = 160; // deliberately slow for extra pain

const DIR = { UP:[0,-1], DOWN:[0,1], LEFT:[-1,0], RIGHT:[1,0] };
function rnd(n) { return Math.floor(Math.random() * n); }
function key(x,y) { return `${x},${y}`; }
function randomCell(occ) {
  let x, y;
  do { x = rnd(COLS); y = rnd(ROWS); } while (occ.has(key(x,y)));
  return [x,y];
}

/* ─── CSS ─── */
const CSS = `
  @keyframes fac-blink   { 0%,49%{opacity:1} 50%,100%{opacity:0} }
  @keyframes fac-marquee { from{transform:translateX(100%)} to{transform:translateX(-100%)} }
  @keyframes fac-pop     { 0%{transform:scale(0.4);opacity:0} 70%{transform:scale(1.08);opacity:1} 100%{transform:scale(1);opacity:1} }
  @keyframes fac-shake   { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }
  @keyframes fac-scanline { 0%{top:0} 100%{top:100%} }
  @keyframes fac-typewrite { from{width:0} to{width:100%} }
  .fac-pixel-btn {
    font-family: 'Courier New', monospace;
    font-size: 12px;
    font-weight: bold;
    letter-spacing: 1px;
    text-transform: uppercase;
    border: 3px outset #888;
    padding: 6px 16px;
    cursor: pointer;
    image-rendering: pixelated;
  }
  .fac-pixel-btn:active { border-style: inset; }
  /* ugly scanline effect on the screen */
  .fac-screen::after {
    content:'';
    position:absolute; left:0; top:0; right:0; bottom:0;
    background: repeating-linear-gradient(
      0deg,
      transparent, transparent 2px,
      rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px
    );
    pointer-events:none; z-index:50;
  }
`;

/* ─── HOSTEL LUXURY BROCHURE MODAL ─── */
const HOSTEL_AMENITIES = [
  { icon:'📶', name:'Wi-Fi Connectivity',       truth:'Works between 3am–4am on alternate Tuesdays', star:1 },
  { icon:'🍛', name:'World-Class Dining',        truth:'Dal + roti combo that has been consistent since 1961', star:2 },
  { icon:'🚿', name:'Hot Water Facilities',      truth:'Hot water available for 20 mins every morning. If you wake up at 5am.', star:1 },
  { icon:'🛏️', name:'Ergonomic Sleep System',   truth:'Iron bed with mattress of unknown origin. Very character-building.', star:2 },
  { icon:'🪳', name:'Diverse Ecosystem',         truth:'You will never sleep alone. Many small friends included.', star:0 },
  { icon:'💡', name:'24×7 Power Supply',         truth:'Power cuts every evening 6–8pm for "load management". Very zen.', star:1 },
  { icon:'🚽', name:'Sanitation Excellence',     truth:'Shared bathrooms. Ratio of students to bathrooms: classified.', star:1 },
  { icon:'🏋️', name:'Fitness Centre',           truth:'One pull-up bar in the corridor that everyone trips over.', star:2 },
  { icon:'🔒', name:'24-Hour Security',          truth:'Guard sleeps, but the dog is very alert.', star:3 },
  { icon:'🌳', name:'Lush Green Surroundings',   truth:'Actually true. The campus is genuinely beautiful outside.', star:5 },
];

function StarRating({ count }) {
  return (
    <span>
      {Array.from({length:5},(_,i)=>(
        <span key={i} style={{ color: i < count ? '#f5a623' : '#333', fontSize:12 }}>★</span>
      ))}
    </span>
  );
}

function HostelModal({ onClose }) {
  const [activeTab, setActiveTab] = useState('brochure');
  const [reviewIdx, setReviewIdx] = useState(0);

  const reviews = [
    { name:'Rahul M., CSE 2019', text:'"The mosquito net I brought from home was the best investment of my life. 10/10 would bring again."', rating:4 },
    { name:'Priya S., ECE 2021', text:'"Wi-Fi connected for 3 whole days in a row once. We celebrated. It never happened again."', rating:3 },
    { name:'Anon (definitely a real student)', text:'"The mess food builds resilience. I can now eat anything, anywhere, in any condition."', rating:5 },
    { name:'Karthik R., ME 2020', text:'"Woke up to a rat eating my notes. Rat got better grades than me that semester."', rating:2 },
    { name:'Deepika T., Civil 2022', text:'"The cold shower at 5am is life-changing. I am now a morning person. I had no choice."', rating:4 },
  ];

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:9500, padding:16 }}>
      <div style={{ background:'#fff', maxWidth:560, width:'95vw', maxHeight:'88vh', overflowY:'auto', fontFamily:'Georgia,serif', boxShadow:'0 0 0 4px #c8a84b, 0 0 0 8px #000', animation:'fac-pop 0.4s ease' }}>

        {/* gold header — fake luxury hotel branding */}
        <div style={{ background:'linear-gradient(135deg,#1a1200,#4a3800,#1a1200)', padding:'20px 24px', textAlign:'center', position:'relative' }}>
          <div style={{ fontSize:9, letterSpacing:6, color:'#c8a84b', textTransform:'uppercase', marginBottom:6, fontFamily:'Courier New,monospace' }}>
            ✦ ✦ ✦ ✦ ✦
          </div>
          <div style={{ fontFamily:'Impact,fantasy', fontSize:26, letterSpacing:5, color:'#c8a84b', textTransform:'uppercase', marginBottom:4 }}>
            MNNIT GRAND RESIDENCES
          </div>
          <div style={{ fontSize:10, color:'#9a7a3a', letterSpacing:3, fontStyle:'italic' }}>
            Where Academic Excellence Meets Rustic Charm
          </div>
          <div style={{ fontSize:8, color:'#6a5a2a', letterSpacing:2, marginTop:4 }}>
            EST. 1961 · PRAYAGRAJ · UTTAR PRADESH
          </div>
          <button onClick={onClose} style={{ position:'absolute', top:12, right:14, background:'none', border:'none', color:'#c8a84b', fontSize:18, cursor:'pointer', fontWeight:'bold', lineHeight:1 }}>✕</button>
        </div>

        {/* tabs */}
        <div style={{ display:'flex', borderBottom:'2px solid #c8a84b', background:'#1a1200' }}>
          {[['brochure','🏨 Brochure'],['amenities','✨ Amenities'],['reviews','⭐ Reviews'],['reality','😂 Reality Check']].map(([id,label])=>(
            <button key={id} onClick={()=>setActiveTab(id)} style={{ flex:1, padding:'8px 4px', fontSize:10, letterSpacing:1, fontFamily:'Courier New,monospace', border:'none', cursor:'pointer', background: activeTab===id ? '#c8a84b' : 'transparent', color: activeTab===id ? '#000' : '#c8a84b', fontWeight: activeTab===id ? 'bold' : 'normal', textTransform:'uppercase', transition:'background 0.2s' }}>
              {label}
            </button>
          ))}
        </div>

        {/* BROCHURE TAB */}
        {activeTab==='brochure' && (
          <div style={{ padding:'20px 24px' }}>
            <div style={{ fontSize:13, color:'#4a3800', lineHeight:1.9, fontStyle:'italic', marginBottom:16, borderLeft:'3px solid #c8a84b', paddingLeft:14 }}>
              "Welcome to MNNIT Grand Residences — where every room tells a story, 
              every meal is an adventure, and every night is a journey of self-discovery."
            </div>

            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:18 }}>
              {[
                ['🏛️','Heritage Architecture','Buildings that have stood since 1961, gaining character with every passing decade.'],
                ['🌿','Immersive Nature','Fall asleep to the sound of crickets. Many, many crickets.'],
                ['👥','Community Living','Room for 2–4 intimate companions per room. Bonding guaranteed.'],
                ['📍','Prime Location','Centrally located between the exam hall and the mess. Strategically optimal.'],
              ].map(([emoji,title,desc])=>(
                <div key={title} style={{ background:'#fffdf0', border:'1px solid #e8d890', padding:'12px', textAlign:'center' }}>
                  <div style={{ fontSize:24, marginBottom:6 }}>{emoji}</div>
                  <div style={{ fontSize:11, fontWeight:'bold', color:'#4a3800', marginBottom:4, letterSpacing:0.5 }}>{title}</div>
                  <div style={{ fontSize:10, color:'#777', lineHeight:1.6 }}>{desc}</div>
                </div>
              ))}
            </div>

            <div style={{ background:'linear-gradient(135deg,#1a1200,#2a2000)', padding:'14px 16px', textAlign:'center' }}>
              <div style={{ fontSize:11, color:'#c8a84b', letterSpacing:2, marginBottom:8, textTransform:'uppercase' }}>Available Hostel Blocks</div>
              <div style={{ display:'flex', gap:8, justifyContent:'center', flexWrap:'wrap' }}>
                {['Tagore Bhawan','Nehru Bhawan','Vivekananda Bhawan','Gandhi Bhawan','Girls Hostel (Sarojini)'].map(h=>(
                  <span key={h} style={{ background:'#c8a84b', color:'#000', fontSize:9, padding:'3px 10px', fontFamily:'Courier New,monospace', letterSpacing:1 }}>{h}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* AMENITIES TAB */}
        {activeTab==='amenities' && (
          <div style={{ padding:'20px 24px' }}>
            <div style={{ fontSize:12, color:'#4a3800', marginBottom:16, letterSpacing:1, textTransform:'uppercase', fontFamily:'Courier New,monospace', borderBottom:'1px solid #c8a84b', paddingBottom:8 }}>
              Premium Amenities — As Advertised
            </div>
            {HOSTEL_AMENITIES.map((a,i)=>(
              <div key={i} style={{ display:'flex', gap:12, alignItems:'flex-start', padding:'10px 0', borderBottom:'1px solid #f0e8c0' }}>
                <span style={{ fontSize:22, lineHeight:1 }}>{a.icon}</span>
                <div style={{ flex:1 }}>
                  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:3 }}>
                    <span style={{ fontSize:12, fontWeight:'bold', color:'#1a1200' }}>{a.name}</span>
                    <StarRating count={a.star}/>
                  </div>
                  <div style={{ fontSize:10, color:'#888', fontStyle:'italic', lineHeight:1.5 }}>{a.truth}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* REVIEWS TAB */}
        {activeTab==='reviews' && (
          <div style={{ padding:'20px 24px' }}>
            <div style={{ fontSize:12, color:'#4a3800', marginBottom:16, letterSpacing:1, textTransform:'uppercase', fontFamily:'Courier New,monospace', borderBottom:'1px solid #c8a84b', paddingBottom:8 }}>
              Verified Guest Reviews ⭐
            </div>
            <div style={{ background:'#fffdf0', border:'1px solid #e8d890', padding:'16px', marginBottom:12, position:'relative' }}>
              <div style={{ fontSize:32, color:'#c8a84b', lineHeight:0.8, marginBottom:8, fontFamily:'Georgia,serif' }}>"</div>
              <div style={{ fontSize:12, color:'#333', lineHeight:1.8, fontStyle:'italic', marginBottom:10 }}>
                {reviews[reviewIdx].text}
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                <span style={{ fontSize:10, color:'#888' }}>— {reviews[reviewIdx].name}</span>
                <StarRating count={reviews[reviewIdx].rating}/>
              </div>
            </div>
            <div style={{ display:'flex', gap:8, justifyContent:'center' }}>
              <button onClick={()=>setReviewIdx(i=>(i-1+reviews.length)%reviews.length)} style={{ background:'#1a1200', color:'#c8a84b', border:'1px solid #c8a84b', padding:'5px 14px', fontSize:11, cursor:'pointer', fontFamily:'Courier New,monospace' }}>◄ PREV</button>
              <span style={{ fontSize:10, color:'#888', alignSelf:'center', fontFamily:'Courier New,monospace' }}>{reviewIdx+1}/{reviews.length}</span>
              <button onClick={()=>setReviewIdx(i=>(i+1)%reviews.length)} style={{ background:'#1a1200', color:'#c8a84b', border:'1px solid #c8a84b', padding:'5px 14px', fontSize:11, cursor:'pointer', fontFamily:'Courier New,monospace' }}>NEXT ►</button>
            </div>
            <div style={{ marginTop:14, padding:'10px', background:'#fff8dc', border:'1px solid #f0d070', fontSize:9, color:'#886600', fontFamily:'Courier New,monospace', textAlign:'center' }}>
              ⚠ All reviews are from real (fictional) students. Names have been changed to protect the traumatised.
            </div>
          </div>
        )}

        {/* REALITY CHECK TAB */}
        {activeTab==='reality' && (
          <div style={{ padding:'20px 24px', fontFamily:'Courier New,monospace' }}>
            <div style={{ background:'#ff0000', color:'#fff', padding:'10px 14px', marginBottom:14, textAlign:'center', fontFamily:'Impact,fantasy', fontSize:16, letterSpacing:2 }}>
              ⚠ REALITY CHECK — FOR YOUR OWN GOOD ⚠
            </div>
            {[
              ['The Wi-Fi','Is monitored, throttled, blocked between 11pm–6am, and "under maintenance" 30% of the time.'],
              ['The Mess Food','Dal. Roti. Dal. Roti. Dal with vegetables on Sunday. The same dal since 1961. It has achieved sentience.'],
              ['The Room','4 students. 1 fan. 1 window. Summer in Allahabad is 48°C. Good luck.'],
              ['Water','Cold. Always. Hot water is a myth told to freshers to give them hope.'],
              ['The Warden','Exists. Has mysterious powers including confiscating your laptop "for safekeeping".'],
              ['Night Out Permission','Requires: written application, parental approval, HOD signature, Dean SW approval, and a planetary alignment.'],
              ['The Positives','Genuine ones — lifelong friendships, legendary campus life, beautiful grounds, and a story to tell for life.'],
            ].map(([title,desc],i)=>(
              <div key={i} style={{ display:'flex', gap:10, padding:'10px 0', borderBottom:'1px dashed #ddd', alignItems:'flex-start' }}>
                <span style={{ fontSize:12, color: i===6?'#2a7a2e':'#cc0000', fontWeight:'bold', minWidth:14 }}>{i===6?'✓':'✗'}</span>
                <div>
                  <div style={{ fontSize:11, fontWeight:'bold', color: i===6?'#2a7a2e':'#cc0000', marginBottom:3 }}>{title}</div>
                  <div style={{ fontSize:10, color:'#555', lineHeight:1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
            <div style={{ marginTop:14, background:'#003580', color:'#fff', padding:'12px 14px', textAlign:'center', fontSize:11, lineHeight:1.7 }}>
              Despite all of this — MNNIT hostels will give you memories you'll cherish forever.<br/>
              <span style={{ fontSize:9, opacity:0.8 }}>(The suffering is part of the experience, they say.)</span>
            </div>
          </div>
        )}

        {/* footer */}
        <div style={{ background:'#1a1200', padding:'10px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:8 }}>
          <span style={{ fontSize:8, color:'#6a5a2a', letterSpacing:1, fontFamily:'Courier New,monospace' }}>
            MNNIT Grand Residences © 1961–Present · "Home is where the CGPA is"
          </span>
          <a href="/facilities/hostels" style={{ background:'#c8a84b', color:'#000', padding:'5px 14px', fontSize:9, fontFamily:'Courier New,monospace', letterSpacing:1, textDecoration:'none', fontWeight:'bold' }}>
            [OFFICIAL PAGE]
          </a>
        </div>
      </div>
    </div>
  );
}

/* ─── DETAIL MODAL (regular facilities) ─── */
function DetailModal({ facility, onClose }) {
  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.8)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:9000 }}>
      <div style={{ background:'#8bac0f', border:'4px solid #0f380f', maxWidth:400, width:'90vw', fontFamily:'Courier New,monospace', animation:'fac-pop 0.3s ease', imageRendering:'pixelated' }}>
        <div style={{ background:'#0f380f', padding:'6px 12px', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:10, color:'#8bac0f', letterSpacing:2, textTransform:'uppercase' }}>:: FACILITY FILE ::</span>
          <button onClick={onClose} style={{ background:'none', border:'none', color:'#8bac0f', fontSize:14, cursor:'pointer', fontWeight:'bold' }}>X</button>
        </div>
        <div style={{ padding:'14px 16px' }}>
          <div style={{ fontSize:13, fontWeight:'bold', color:'#0f380f', letterSpacing:1, marginBottom:6, textTransform:'uppercase' }}>{facility.label}</div>
          <div style={{ fontSize:11, color:'#306230', lineHeight:1.8, marginBottom:12 }}>{facility.desc}</div>
          <Link to={facility.path} style={{ display:'inline-block', background:'#0f380f', color:'#8bac0f', padding:'5px 12px', fontSize:10, fontWeight:'bold', textDecoration:'none', letterSpacing:1 }}>
            [OPEN PAGE]
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── MOCKERY / REVEAL SCREEN ─── */
function MockeryScreen({ score, caught, onRetry }) {
  const line = MOCKERY[Math.floor(Math.random() * MOCKERY.length)];
  const [caughtSet] = useState(new Set(caught));
  const [modal, setModal] = useState(null);

  return (
    <div style={{ fontFamily:'Courier New,monospace' }}>
      {modal && (modal.isHostel
        ? <HostelModal onClose={() => setModal(null)} />
        : <DetailModal facility={modal} onClose={() => setModal(null)} />
      )}

      {/* Mockery banner */}
      <div style={{ background:'#ff0000', border:'4px solid #880000', padding:'16px', marginBottom:16, textAlign:'center', animation:'fac-shake 0.5s ease' }}>
        <div style={{ fontSize:28, marginBottom:8 }}>💀💀💀</div>
        <div style={{ fontFamily:'Impact,fantasy', fontSize:20, letterSpacing:3, color:'#ffff00', textShadow:'2px 2px 0 #000', marginBottom:10 }}>
          GAME OVER — BOTH LIVES WASTED
        </div>
        <div style={{ fontSize:13, color:'#fff', background:'rgba(0,0,0,0.5)', padding:'10px 14px', borderRadius:2, lineHeight:1.7, fontStyle:'italic', marginBottom:12 }}>
          "{line}"
        </div>
        <div style={{ fontSize:11, color:'#ffcccc', marginBottom:14 }}>
          Final Score: <strong>{score}</strong> &nbsp;|&nbsp; Caught before dying: <strong>{caught.length}/{FACILITIES.length}</strong>
        </div>
        <button className="fac-pixel-btn" onClick={onRetry}
          style={{ background:'#ffff00', color:'#000', borderColor:'#888800' }}>
          Try Again (you won't do better)
        </button>
      </div>

      {/* Consolation prize: ALL facilities revealed */}
      <div style={{ background:'#0f380f', padding:'8px 14px', marginBottom:12, border:'3px solid #306230' }}>
        <span style={{ fontSize:10, color:'#8bac0f', letterSpacing:2 }}>
          CONSOLATION PRIZE: HERE IS ALL THE INFO YOU COULDN'T CATCH
        </span>
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:8 }}>
        {FACILITIES.map(f => (
          <div key={f.id}
            onClick={() => setModal(f)}
            style={{ background: caughtSet.has(f.id) ? '#e0ffe0' : '#fff8dc', border: caughtSet.has(f.id) ? '2px solid #2a7a2e' : '2px solid #cc8800', padding:'10px 12px', cursor:'pointer', transition:'transform 0.1s' }}
            onMouseEnter={e => e.currentTarget.style.transform='translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform=''}
          >
            <div style={{ fontSize:12, fontWeight:'bold', color:'#0f380f', marginBottom:4, textTransform:'uppercase', letterSpacing:0.5 }}>
              {caughtSet.has(f.id) && '✓ '}{f.label}
            </div>
            <div style={{ fontSize:10, color:'#555', lineHeight:1.5 }}>{f.desc.slice(0,80)}...</div>
            <div style={{ fontSize:9, color:'#888', marginTop:6 }}>[click for full info]</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─── */
const MAX_LIVES = 2;

export default function FacilitiesPage() {
  const [phase, setPhase] = useState('start'); // start | playing | dead | mockery | win
  const [livesLeft, setLivesLeft] = useState(MAX_LIVES);
  const [snake, setSnake]   = useState([[4,8],[3,8],[2,8]]);
  const nextDir             = useRef(DIR.RIGHT);
  const [pellets, setPellets] = useState([]);
  const [caught, setCaught] = useState([]);
  const [score,  setScore]  = useState(0);
  const [flash,  setFlash]  = useState(false);
  const [modal,  setModal]  = useState(null);
  const [scorePopups, setScorePopups] = useState([]);

  const initPellets = useCallback(() => {
    const occ = new Set(['4,8','3,8','2,8']);
    return FACILITIES.filter(f => !caught.includes(f.id)).map(f => {
      const [x,y] = randomCell(occ);
      occ.add(key(x,y));
      return { ...f, x, y };
    });
  }, [caught]);

  const startRound = useCallback(() => {
    setSnake([[4,8],[3,8],[2,8]]);
    nextDir.current = DIR.RIGHT;
    setPellets(initPellets());
    setFlash(false);
    setPhase('playing');
  }, [initPellets]);

  const handleStart = () => {
    setLivesLeft(MAX_LIVES);
    setCaught([]);
    setScore(0);
    startRound();
  };

  /* flee pellets */
  const fleePellets = useCallback((head, pp, snakeSet) => {
    return pp.map(p => {
      const dist = Math.abs(p.x-head[0]) + Math.abs(p.y-head[1]);
      if (dist > 3) return p;
      const mx = p.x !== head[0] ? Math.sign(p.x-head[0]) : (Math.random()>0.5?1:-1);
      const my = p.y !== head[1] ? Math.sign(p.y-head[1]) : 0;
      const candidates = [
        [p.x+mx,p.y],[p.x,p.y+my],[p.x-mx,p.y],[p.x,p.y-my],
        [rnd(COLS),rnd(ROWS)],
      ];
      for (const [cx,cy] of candidates) {
        if (cx>=0&&cx<COLS&&cy>=0&&cy<ROWS&&!snakeSet.has(key(cx,cy))) return {...p,x:cx,y:cy};
      }
      return p;
    });
  }, []);

  /* game tick */
  useEffect(() => {
    if (phase !== 'playing') return;
    const tid = setInterval(() => {
      setSnake(prev => {
        const d  = nextDir.current;
        const hd = [prev[0][0]+d[0], prev[0][1]+d[1]];

        // wall
        if (hd[0]<0||hd[0]>=COLS||hd[1]<0||hd[1]>=ROWS) {
          const remaining = livesLeft - 1;
          setLivesLeft(remaining);
          if (remaining <= 0) { setPhase('mockery'); }
          else                { setPhase('dead'); }
          return prev;
        }
        // self
        const ss = new Set(prev.map(([x,y])=>key(x,y)));
        if (ss.has(key(...hd))) {
          const remaining = livesLeft - 1;
          setLivesLeft(remaining);
          if (remaining <= 0) { setPhase('mockery'); }
          else                { setPhase('dead'); }
          return prev;
        }

        let ate = null;
        setPellets(pp => {
          const hit = pp.find(p=>p.x===hd[0]&&p.y===hd[1]);
          if (hit) { ate = hit; }
          const next = hit ? pp.filter(p=>p.id!==hit.id) : pp;
          const nss = new Set([key(...hd),...prev.map(([x,y])=>key(x,y))]);
          const fled = fleePellets(hd, next, nss);
          if (!hit && fled.length===0 && caught.length+prev.length===FACILITIES.length) {
            setPhase('win');
          }
          return fled;
        });

        if (ate) {
          setCaught(c=>[...c,ate.id]);
          setScore(s=>s+10);
          setFlash(true); setTimeout(()=>setFlash(false),200);
          const pid=Date.now();
          setScorePopups(sp=>[...sp,{id:pid,x:hd[0]*CELL,y:hd[1]*CELL}]);
          setTimeout(()=>setScorePopups(sp=>sp.filter(s=>s.id!==pid)),800);
          setTimeout(()=>setModal(ate),250);
          return [hd,...prev]; // grow
        }
        return [hd,...prev.slice(0,-1)];
      });
    }, TICK);
    return () => clearInterval(tid);
  }, [phase, livesLeft, fleePellets, caught.length]);

  /* keyboard */
  useEffect(() => {
    const h = e => {
      const map = { ArrowUp:'UP',ArrowDown:'DOWN',ArrowLeft:'LEFT',ArrowRight:'RIGHT',w:'UP',s:'DOWN',a:'LEFT',d:'RIGHT',W:'UP',S:'DOWN',A:'LEFT',D:'RIGHT' };
      const k = map[e.key]; if (!k) return;
      e.preventDefault();
      const nd=DIR[k], cur=nextDir.current;
      if (nd[0]===-cur[0]&&nd[1]===-cur[1]) return;
      nextDir.current=nd;
    };
    window.addEventListener('keydown',h);
    return ()=>window.removeEventListener('keydown',h);
  }, []);

  const dpad = useCallback(k=>{
    const nd=DIR[k],cur=nextDir.current;
    if (nd[0]===-cur[0]&&nd[1]===-cur[1]) return;
    nextDir.current=nd;
  },[]);

  const snakeSet = useMemo(()=>new Set(snake.map(([x,y])=>key(x,y))),[snake]);

  /* ── RENDER ── */
  return (
    <Layout>
      <style>{CSS}</style>
      {modal && (modal.isHostel
        ? <HostelModal onClose={() => setModal(null)} />
        : <DetailModal facility={modal} onClose={() => setModal(null)} />
      )}

      <div style={{ maxWidth:900, margin:'0 auto', padding:'16px 10px', fontFamily:'Courier New,monospace' }}>

        {/* title */}
        <div style={{ background:'#0f380f', border:'3px solid #306230', padding:'8px 14px', marginBottom:12, display:'flex', alignItems:'center', gap:12, flexWrap:'wrap' }}>
          <span style={{ fontFamily:'Impact,fantasy', fontSize:20, letterSpacing:4, color:'#8bac0f', textTransform:'uppercase' }}>FACILITIES</span>
          <span style={{ fontSize:9, background:'#306230', color:'#8bac0f', padding:'2px 8px', letterSpacing:2 }}>MNNIT-OS v1.961</span>
          <span style={{ marginLeft:'auto', fontSize:11, color:'#8bac0f' }}>SCORE: <strong>{score}</strong> &nbsp; LIVES: <strong style={{color: livesLeft===1?'#ff6600':'#8bac0f'}}>{'♥'.repeat(livesLeft)}{'♡'.repeat(MAX_LIVES-livesLeft)}</strong></span>
        </div>

        {/* marquee */}
        <div style={{ background:'#306230', overflow:'hidden', padding:'3px 0', marginBottom:12, whiteSpace:'nowrap' }}>
          <div style={{ display:'inline-block', animation:'fac-marquee 14s linear infinite', fontSize:10, color:'#8bac0f', letterSpacing:1 }}>
            &nbsp;&nbsp;&nbsp;USE ARROW KEYS TO MOVE · ONLY {MAX_LIVES} LIVES · PELLETS FLEE FROM YOU · FAIL BOTH → WE JUST SHOW YOU EVERYTHING ANYWAY &nbsp;&nbsp;&nbsp;
          </div>
        </div>

        {/* MOCKERY PHASE */}
        {phase === 'mockery' && (
          <MockeryScreen
            score={score}
            caught={caught}
            onRetry={() => { setPhase('start'); setLivesLeft(MAX_LIVES); setCaught([]); setScore(0); }}
          />
        )}

        {/* PLAYING / DEAD / START / WIN — show arena */}
        {phase !== 'mockery' && (
          <div style={{ display:'flex', gap:14, alignItems:'flex-start', flexWrap:'wrap' }}>

            {/* ── Nokia-ish body ── */}
            <div style={{ flex:'0 0 auto' }}>
              <div style={{ background:'#1a1a2e', border:'4px solid #333', padding:10, display:'inline-block', boxShadow:'4px 4px 0 #000' }}>

                {/* ugly top bar */}
                <div style={{ display:'flex', justifyContent:'space-between', fontSize:9, color:'#555', marginBottom:6, fontFamily:'monospace' }}>
                  <span>NOKIA-MNNIT</span>
                  <span style={{ animation: phase==='playing'?'fac-blink 1s step-end infinite':undefined }}>■■■□</span>
                </div>

                {/* SCREEN — deliberately pixelated & ugly */}
                <div className="fac-screen" style={{ background: flash?'#9bbc0f':'#8bac0f', border:'4px solid #0f380f', width:W, height:H, position:'relative', overflow:'hidden', imageRendering:'pixelated', boxShadow:'inset 2px 2px 0 rgba(0,0,0,0.3)' }}>

                  {/* chunky pixel grid */}
                  {Array.from({length:ROWS},(_,row)=>
                    Array.from({length:COLS},(_,col)=>{
                      const isSnk = snakeSet.has(key(col,row));
                      const isHd  = snake[0]&&snake[0][0]===col&&snake[0][1]===row;
                      const pelt  = pellets.find(p=>p.x===col&&p.y===row);
                      if (!isSnk && !pelt) return null;
                      return (
                        <div key={`${col},${row}`} style={{
                          position:'absolute', left:col*CELL, top:row*CELL,
                          width:CELL, height:CELL,
                          background: isHd?'#0f380f':isSnk?'#306230':undefined,
                          border: isSnk?'1px solid #0f380f':undefined,
                          display:'flex', alignItems:'center', justifyContent:'center',
                          fontSize:isHd?10:9, lineHeight:1,
                          imageRendering:'pixelated',
                        }}>
                          {isHd && <span style={{color:'#8bac0f',fontFamily:'monospace',fontWeight:'bold'}}>@</span>}
                          {!isSnk && pelt && (
                            <div style={{ width:CELL-4, height:CELL-4, background:'#0f380f', display:'flex', alignItems:'center', justifyContent:'center', fontSize:9, color:'#8bac0f', fontFamily:'monospace', fontWeight:'bold' }}>
                              {pelt.char}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}

                  {/* score popups */}
                  {scorePopups.map(sp=>(
                    <div key={sp.id} style={{ position:'absolute', left:sp.x, top:sp.y, fontSize:10, fontWeight:'bold', color:'#0f380f', fontFamily:'monospace', pointerEvents:'none', animation:'fac-pop 0.8s ease-out forwards', zIndex:30 }}>+10</div>
                  ))}

                  {/* START overlay */}
                  {phase==='start' && (
                    <div style={{ position:'absolute', inset:0, background:'rgba(15,56,15,0.92)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:20 }}>
                      <div style={{ fontSize:12, color:'#8bac0f', fontFamily:'monospace', fontWeight:'bold', letterSpacing:2, marginBottom:6, textAlign:'center' }}>FACILITIES SNAKE</div>
                      <div style={{ fontSize:9, color:'#9bbc0f', marginBottom:4, textAlign:'center' }}>You get {MAX_LIVES} lives.</div>
                      <div style={{ fontSize:9, color:'#9bbc0f', marginBottom:12, textAlign:'center' }}>Waste both → mockery screen.</div>
                      <button className="fac-pixel-btn" onClick={handleStart} style={{ background:'#8bac0f', color:'#0f380f', borderColor:'#306230' }}>START</button>
                    </div>
                  )}

                  {/* DEAD overlay (still has lives) */}
                  {phase==='dead' && (
                    <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.88)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:20 }}>
                      <div style={{ fontSize:16, marginBottom:4, animation:'fac-blink 0.4s step-end infinite' }}>X_X</div>
                      <div style={{ fontFamily:'monospace', fontSize:11, color:'#ff4444', fontWeight:'bold', letterSpacing:2, marginBottom:4 }}>YOU DIED</div>
                      <div style={{ fontSize:9, color:'#aaa', marginBottom:4 }}>Lives remaining: <strong style={{color:'#ff6600'}}>{'♥'.repeat(livesLeft)}</strong></div>
                      <div style={{ fontSize:8, color:'#888', marginBottom:10, textAlign:'center' }}>
                        {livesLeft===1 ? '⚠ This is your LAST life. No pressure.' : ''}
                      </div>
                      <button className="fac-pixel-btn" onClick={startRound} style={{ background:'#8bac0f', color:'#0f380f', borderColor:'#306230', fontSize:10 }}>
                        CONTINUE ({livesLeft} left)
                      </button>
                    </div>
                  )}

                  {/* WIN overlay */}
                  {phase==='win' && (
                    <div style={{ position:'absolute', inset:0, background:'rgba(0,30,0,0.92)', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:20 }}>
                      <div style={{ fontSize:12, color:'#8bac0f', fontFamily:'monospace', fontWeight:'bold', letterSpacing:2, marginBottom:6 }}>YOU WIN??</div>
                      <div style={{ fontSize:9, color:'#9bbc0f', marginBottom:2 }}>wow, actually impressed.</div>
                      <div style={{ fontSize:9, color:'#9bbc0f', marginBottom:10 }}>score: {score}</div>
                      <button className="fac-pixel-btn" onClick={handleStart} style={{ background:'#8bac0f', color:'#0f380f', borderColor:'#306230', fontSize:10 }}>PLAY AGAIN</button>
                    </div>
                  )}
                </div>

                {/* D-PAD — chunky retro buttons */}
                <div style={{ marginTop:10, display:'flex', flexDirection:'column', alignItems:'center', gap:3 }}>
                  <button onClick={()=>dpad('UP')}    style={dpadSt}>▲</button>
                  <div style={{ display:'flex', gap:3 }}>
                    <button onClick={()=>dpad('LEFT')} style={dpadSt}>◄</button>
                    <div style={{ width:32,height:32,background:'#111',border:'2px solid #333',display:'flex',alignItems:'center',justifyContent:'center',fontSize:8,color:'#444' }}>OK</div>
                    <button onClick={()=>dpad('RIGHT')} style={dpadSt}>►</button>
                  </div>
                  <button onClick={()=>dpad('DOWN')}  style={dpadSt}>▼</button>
                </div>

                <div style={{ fontSize:8, color:'#444', textAlign:'center', marginTop:6, fontFamily:'monospace' }}>
                  ARROW KEYS / WASD / D-PAD
                </div>
              </div>
            </div>

            {/* ── SIDE PANEL ── */}
            <div style={{ flex:1, minWidth:200 }}>
              <div style={{ background:'#0f380f', color:'#8bac0f', padding:'5px 10px', fontSize:9, letterSpacing:2, textTransform:'uppercase', marginBottom:8, border:'2px solid #306230' }}>
                CAUGHT ({caught.length}/{FACILITIES.length})
              </div>

              {FACILITIES.map(f => {
                const got = caught.includes(f.id);
                return (
                  <div key={f.id}
                    onClick={() => got && setModal(f)}
                    style={{ display:'flex', alignItems:'center', gap:8, padding:'6px 8px', marginBottom:3, background: got?'#9bbc0f':'#111', border: got?'2px solid #306230':'2px solid #222', cursor: got?'pointer':'default' }}>
                    <span style={{ fontFamily:'monospace', fontSize:11, fontWeight:'bold', color: got?'#0f380f':'#333', width:14, textAlign:'center' }}>{got?f.char:'?'}</span>
                    <span style={{ fontSize:10, color: got?'#0f380f':'#333', fontFamily:'monospace' }}>
                      {got ? f.label : '???????????????'}
                    </span>
                    {got && <span style={{ marginLeft:'auto', fontSize:9, color:'#306230' }}>►</span>}
                  </div>
                );
              })}

              <div style={{ marginTop:10, padding:'7px 8px', background:'#0a0a0a', border:'1px dashed #333', fontSize:8, color:'#555', lineHeight:1.7 }}>
                {caught.length===0 && 'Nothing caught yet. Use arrow keys.'}
                {caught.length>0&&caught.length<FACILITIES.length && `${FACILITIES.length-caught.length} still running. ${livesLeft===1?'⚠ 1 life left!':''}`}
                {caught.length===FACILITIES.length && 'You got everything. Click items to review.'}
              </div>

              {/* pixel-art legend */}
              <div style={{ marginTop:10, padding:'7px 8px', background:'#0f1a0f', border:'1px solid #1a3a1a', fontSize:8, color:'#4a7a4a', lineHeight:2 }}>
                <div>@ = snake head &nbsp;|&nbsp; letter = facility pellet</div>
                <div>pellets flee when you get close</div>
                <div style={{ color: livesLeft<=1?'#ff6600':'#4a7a4a' }}>❤ = {livesLeft} life remaining · only {MAX_LIVES} total</div>
              </div>
            </div>
          </div>
        )}

        {/* footer */}
        <div style={{ marginTop:16, padding:'6px 10px', background:'#0f380f', border:'2px solid #306230', fontSize:8, color:'#4a7a4a', textAlign:'center', fontFamily:'monospace' }}>
          MNNIT Facilities Portal v1.961 &nbsp;|&nbsp; score: {score} &nbsp;|&nbsp;
          <span style={{ animation:'fac-blink 2s step-end infinite' }}>■ SYSTEM RUNNING</span>
        </div>
      </div>
    </Layout>
  );
}

const dpadSt = {
  background:'#333', border:'2px outset #555', color:'#aaa',
  cursor:'pointer', width:32, height:32, fontSize:12,
  fontFamily:'monospace', fontWeight:'bold',
  display:'flex', alignItems:'center', justifyContent:'center',
  userSelect:'none', imageRendering:'pixelated',
};
