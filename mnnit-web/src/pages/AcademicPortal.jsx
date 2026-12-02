/**
 * AcademicPortal.jsx  — Academic Portal 3.0: The Ultimate UI/UX Disaster
 * MNNITmare Worst-UX Competition Entry  |  Unofficial parody, fictional data only
 */
import React, {
  useState, useEffect, useRef, useCallback, useReducer,
} from 'react';
import Layout from '../components/Layout.jsx';
import DigitBoxInput from '../components/DigitBoxInput.jsx';
import LiquidSeesaw from '../components/LiquidSeesaw.jsx';

/* ═══════════════════════════════════════════════════════
   GLOBAL KEYFRAMES + SHARED CSS
═══════════════════════════════════════════════════════ */
const STYLES = `
  @keyframes ap-slideUp   { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes ap-slideDown { from{transform:translateY(-20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes ap-spin      { to{transform:rotate(360deg)} }
  @keyframes ap-shake     { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-6px)} 40%{transform:translateX(6px)} 60%{transform:translateX(-4px)} 80%{transform:translateX(4px)} }
  @keyframes ap-pulse     { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes ap-countdown { from{transform:scale(2.5);opacity:0} 30%{opacity:1} to{transform:scale(0.8);opacity:0} }
  @keyframes ap-float     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
  @keyframes ap-blink     { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes ap-wobble    { 0%,100%{transform:rotate(0deg)} 25%{transform:rotate(-2deg)} 75%{transform:rotate(2deg)} }

  .ap-btn {
    display:inline-flex; align-items:center; gap:5px;
    background:#35b0bd; color:#fff; border:none; border-radius:4px;
    padding:8px 20px; font-size:13px; cursor:pointer;
    font-family:Arial,sans-serif;
    box-shadow:0 2px 5px rgba(0,0,0,0.18);
    transition:filter 0.15s, transform 0.15s, left 0.4s, top 0.4s, background 0.3s;
    white-space:nowrap; position:relative;
  }
  .ap-btn:hover { filter:brightness(0.9); }
  .ap-btn:active { transform:scale(0.97); }
  .ap-btn-danger  { background:#c00!important; }
  .ap-btn-warn    { background:#e67e22!important; }
  .ap-btn-green   { background:#27ae60!important; }
  .ap-btn-grey    { background:#666!important; }
  .ap-btn-purple  { background:#8e44ad!important; }

  .ap-card {
    background:#fff; border:1px solid #ddd; border-radius:6px;
    box-shadow:0 2px 10px rgba(0,0,0,0.08); padding:28px 32px;
    animation:ap-slideUp 0.3s ease;
  }

  /* Nokia keypad */
  .nokia-body {
    background:linear-gradient(160deg,#2c2c2c,#1a1a1a);
    border-radius:16px; padding:16px; width:260px; margin:0 auto;
    box-shadow:0 8px 24px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08);
    font-family:'Courier New',monospace;
  }
  .nokia-screen {
    background:#4a7c4e; border-radius:6px; padding:10px 12px; margin-bottom:12px;
    border:3px solid #222; box-shadow:inset 0 2px 6px rgba(0,0,0,0.5);
    min-height:72px;
  }
  .nokia-key {
    background:linear-gradient(180deg,#555,#333);
    border:1px solid #111; border-radius:5px;
    color:#ddd; cursor:pointer; padding:0;
    display:flex; flex-direction:column; align-items:center; justify-content:center;
    gap:1px; transition:filter 0.08s, transform 0.08s;
    box-shadow:0 2px 0 #111;
    user-select:none; min-height:46px;
  }
  .nokia-key:hover  { filter:brightness(1.3); }
  .nokia-key:active { transform:translateY(1px); box-shadow:0 1px 0 #111; }
  .nokia-key-num  { font-size:16px; font-weight:bold; color:#fff; line-height:1; }
  .nokia-key-sub  { font-size:8px; color:#aaa; letter-spacing:0.05em; }
  .nokia-key-wide { background:linear-gradient(180deg,#444,#2a2a2a); }

  /* Dashboard cards */
  .dash-card {
    background:#fff; border:1px solid #ddd; border-radius:8px;
    padding:20px 16px; cursor:pointer; text-align:center;
    box-shadow:0 2px 8px rgba(0,0,0,0.08);
    transition:transform 0.4s cubic-bezier(.68,-0.55,.27,1.55),
               left 0.5s cubic-bezier(.68,-0.55,.27,1.55),
               box-shadow 0.2s, background 0.3s;
  }
  .dash-card:hover { box-shadow:0 4px 16px rgba(53,176,189,0.3); background:#f0fbfc; }

  /* Patience meter */
  .patience-bar {
    position:sticky; top:0; z-index:200;
    background:#fff; border-bottom:1px solid #e0e0e0;
    padding:5px 16px; display:flex; align-items:center; gap:10px;
    font-size:11px; color:#555;
  }
`;

/* ═══════════════════════════════════════════════════════
   PATIENCE METER
═══════════════════════════════════════════════════════ */
function PatienceMeter({ patience }) {
  const color = patience > 50 ? '#27ae60' : patience > 20 ? '#e67e22' : '#c00';
  const msg =
    patience <= 0  ? '🎓 Congratulations! You are emotionally qualified to use this portal.' :
    patience <= 20 ? '🚨 Critical academic frustration detected.' :
    patience <= 50 ? '😬 Student is reconsidering their choices.' :
    '🧘 Student Patience Remaining';

  return (
    <div className="patience-bar">
      <span style={{ whiteSpace: 'nowrap', fontWeight: patience <= 20 ? 'bold' : 'normal', color: patience <= 20 ? '#c00' : '#555' }}>
        {msg}: <strong>{Math.max(0, patience)}%</strong>
      </span>
      <div style={{ flex: 1, height: '8px', background: '#e0e0e0', borderRadius: '4px', overflow: 'hidden', maxWidth: '200px' }}>
        <div style={{
          height: '100%', width: Math.max(0, patience) + '%',
          background: color, transition: 'width 0.5s, background 0.5s', borderRadius: '4px',
        }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   MODAL OVERLAY
═══════════════════════════════════════════════════════ */
function ModalOverlay({ children, zIndex = 8000, wide = false }) {
  return (
    <div style={{
      position:'fixed', inset:0, background:'rgba(0,0,0,0.6)',
      display:'flex', alignItems:'center', justifyContent:'center', zIndex,
    }}>
      <div style={{
        background:'#fff', borderRadius:'8px',
        boxShadow:'0 8px 32px rgba(0,0,0,0.3)',
        minWidth:'300px', maxWidth: wide ? '560px' : '440px', width:'92vw',
        animation:'ap-slideUp 0.25s ease',
      }}>
        {children}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   NOKIA MULTI-TAP KEYPAD
═══════════════════════════════════════════════════════ */
const NOKIA_MAP = {
  '1': ['.', ',', '!', '?', '1'],
  '2': ['A','B','C','2'],
  '3': ['D','E','F','3'],
  '4': ['G','H','I','4'],
  '5': ['J','K','L','5'],
  '6': ['M','N','O','6'],
  '7': ['P','Q','R','S','7'],
  '8': ['T','U','V','8'],
  '9': ['W','X','Y','Z','9'],
  '*': ['*','#','@','_','*'],
  '0': [' ','0'],
  '#': ['+','-','=','/','#'],
};

// target password spelled out in Nokia multi-tap
// b=22, a=2, d=3, u=882, x=9993
// We display what they've typed and compare lowercased
const DEMO_PASS = 'badux';

function NokiaKeypad({ onComplete }) {
  const [typed, setTyped]       = useState([]);     // committed chars
  const [pending, setPending]   = useState(null);   // { key, idx, char }
  const [lastKey, setLastKey]   = useState(null);
  const [signalAnim, setSignalAnim] = useState(0);
  const timeoutRef = useRef(null);

  const commitPending = useCallback((p) => {
    if (!p) return;
    setTyped(t => [...t, p.char]);
    setPending(null);
    setLastKey(null);
  }, []);

  const clearTimer = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const pressKey = (key) => {
    clearTimer();
    const chars = NOKIA_MAP[key];

    if (key === lastKey && pending) {
      // cycle to next char in sequence
      const nextIdx = (pending.idx + 1) % chars.length;
      const nextChar = chars[nextIdx];
      setPending({ key, idx: nextIdx, char: nextChar });
      setLastKey(key);
    } else {
      // commit any existing pending first
      if (pending) commitPending(pending);
      const newPending = { key, idx: 0, char: chars[0] };
      setPending(newPending);
      setLastKey(key);
    }

    // signal animation
    setSignalAnim(n => n + 1);

    // Auto-commit after 1.2s
    timeoutRef.current = setTimeout(() => {
      setPending(p => {
        if (p) setTyped(t => [...t, p.char]);
        return null;
      });
      setLastKey(null);
    }, 1200);
  };

  const handleBackspace = () => {
    clearTimer();
    if (pending) { setPending(null); setLastKey(null); return; }
    setTyped(t => t.slice(0, -1));
  };

  const handleClear = () => {
    clearTimer();
    setTyped([]); setPending(null); setLastKey(null);
  };

  useEffect(() => () => clearTimer(), []);

  const displayText = [...typed, pending ? pending.char + '▌' : ''].join('');
  const typedWord = typed.join('').toLowerCase();

  const handleDone = () => {
    clearTimer();
    if (pending) commitPending(pending);
    // compare typed (flush) next tick
    setTimeout(() => {
      setTyped(t => {
        const word = t.join('').toLowerCase();
        if (word === DEMO_PASS) onComplete(word);
        else onComplete(null);
        return t;
      });
    }, 50);
  };

  // Battery level cycles 1-4 bars
  const battery = 3;

  return (
    <div className="nokia-body">
      {/* Top bar */}
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:'8px', fontSize:'10px', color:'#888' }}>
        <span>MNNIT-OS v1.961</span>
        <div style={{ display:'flex', gap:'4px', alignItems:'center' }}>
          {/* Signal */}
          {[1,2,3,4].map(b => (
            <div key={b} style={{ width:'3px', height: b*3+'px', background: b <= signalAnim % 5 ? '#4a7' : '#444', borderRadius:'1px' }} />
          ))}
          {/* Battery */}
          <div style={{ marginLeft:'4px', border:'1px solid #666', borderRadius:'2px', padding:'1px', display:'flex', gap:'1px', height:'10px', alignItems:'center' }}>
            {[1,2,3].map(b => (
              <div key={b} style={{ width:'4px', height:'6px', background: b <= battery ? '#4a7' : '#333', borderRadius:'1px' }} />
            ))}
            <div style={{ width:'2px', height:'4px', background:'#666', borderRadius:'0 1px 1px 0', marginLeft:'1px' }} />
          </div>
        </div>
      </div>

      {/* Screen */}
      <div className="nokia-screen">
        <div style={{ fontSize:'9px', color:'#2a4a2e', marginBottom:'4px', letterSpacing:'0.05em' }}>
          MNNIT PORTAL — PASSWORD ENTRY
        </div>
        <div style={{
          fontSize:'18px', color:'#1a3a1e', fontWeight:'bold', letterSpacing:'0.15em',
          minHeight:'24px', fontFamily:'Courier New,monospace',
        }}>
          {displayText || <span style={{ color:'#2a4a2e', opacity:0.5 }}>_</span>}
        </div>
        <div style={{ fontSize:'9px', color:'#2a4a2e', marginTop:'4px', opacity:0.7 }}>
          {typed.length} char{typed.length !== 1 ? 's' : ''} entered — target: {DEMO_PASS.length}
        </div>
        {/* Hint */}
        <div style={{ fontSize:'8px', color:'#1a3a1e', marginTop:'6px', opacity:0.6, lineHeight:1.4 }}>
          demo: b=22 a=2 d=3 u=882 x=9993
        </div>
      </div>

      {/* Key grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'5px' }}>
        {['1','2','3','4','5','6','7','8','9','*','0','#'].map(k => (
          <button key={k} className="nokia-key" onClick={() => pressKey(k)}
            style={{ background: lastKey === k ? 'linear-gradient(180deg,#666,#444)' : undefined }}>
            <span className="nokia-key-num">{k}</span>
            <span className="nokia-key-sub">
              {NOKIA_MAP[k].filter(c => c !== k).join(' ')}
            </span>
          </button>
        ))}
      </div>

      {/* Bottom row */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'5px', marginTop:'5px' }}>
        <button className="nokia-key nokia-key-wide" onClick={handleBackspace}
          style={{ fontSize:'11px', color:'#f99', minHeight:'38px' }}>
          <span className="nokia-key-num" style={{ fontSize:'13px' }}>⌫</span>
          <span className="nokia-key-sub">DEL</span>
        </button>
        <button className="nokia-key nokia-key-wide" onClick={handleClear}
          style={{ minHeight:'38px' }}>
          <span className="nokia-key-num" style={{ fontSize:'11px', color:'#fa9' }}>CLR</span>
        </button>
      </div>

      {/* Confirm button */}
      <button
        onClick={handleDone}
        style={{
          marginTop:'10px', width:'100%', background:'linear-gradient(180deg,#35b0bd,#2a8c99)',
          color:'#fff', border:'none', borderRadius:'6px', padding:'10px',
          fontSize:'13px', cursor:'pointer', fontWeight:'bold', letterSpacing:'0.05em',
          boxShadow:'0 2px 0 #1a6a74',
        }}
      >
        OK / CONFIRM
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SABOTAGED LOGIN FORM
═══════════════════════════════════════════════════════ */
const DEMO_REG = '12345678';

function SabotagedLogin({ onSuccess, onDrainPatience }) {
  const [regDigits, setRegDigits]   = useState('');     // from DigitBoxInput
  const [regFailSignal, setRegFailSignal] = useState(''); // 'FAIL_INCREMENT' trigger
  const [regFailCount, setRegFailCount] = useState(0);
  const [passValue, setPassValue]   = useState('');
  const [passAttempts, setPassAttempts] = useState(0);  // how many times Nokia confirmed
  const [passExpiredOnce, setPassExpiredOnce] = useState(false);
  const [loginClicks, setLoginClicks] = useState(0);
  const [loginMsg, setLoginMsg]     = useState('');
  const [loginBtnRotate, setLoginBtnRotate] = useState(0);
  const [panelsSwapped, setPanelsSwapped] = useState(false);
  const [labelsReversed, setLabelsReversed] = useState(false);
  const [showNokia, setShowNokia]   = useState(false);
  const [nokiaPass, setNokiaPass]   = useState('');     // what nokia produced
  const [nokiaError, setNokiaError] = useState('');
  const pageRef = useRef(null);

  // Randomly swap panels every 8s
  useEffect(() => {
    const t = setInterval(() => {
      setPanelsSwapped(s => !s);
      if (Math.random() < 0.4) setLabelsReversed(r => !r);
    }, 8000);
    return () => clearInterval(t);
  }, []);

  const handleLoginClick = () => {
    const n = loginClicks + 1;
    setLoginClicks(n);

    if (n === 1) {
      // First click: scroll to footer, show terms message
      setLoginMsg('Please read the terms you never agreed to.');
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      onDrainPatience(5);
      return;
    }
    if (n === 2) {
      // Second click: rotate button
      setLoginBtnRotate(r => r + 15);
      setLoginMsg('The Login button is considering your request.');
      onDrainPatience(3);
      return;
    }
    // Third click onwards: validate
    if (regDigits !== DEMO_REG) {
      setLoginMsg('Registration number not found in this dimension.');
      setRegFailCount(c => c + 1);
      setRegFailSignal('FAIL_INCREMENT');
      setTimeout(() => setRegFailSignal(''), 50);
      onDrainPatience(5);
      return;
    }
    if (!nokiaPass || nokiaPass !== DEMO_PASS) {
      setLoginMsg('Password incomplete. Please use the Nokia keypad.');
      setShowNokia(true);
      return;
    }
    setLoginMsg('');
    onSuccess();
  };

  const handleNokiaComplete = (result) => {
    setShowNokia(false);
    if (!result) {
      setNokiaError('Incorrect password. The Nokia disagrees with your choices.');
      setPassAttempts(a => a + 1);
      setNokiaPass('');
      onDrainPatience(5);
      return;
    }
    setNokiaError('');
    const newAttempts = passAttempts + 1;
    setPassAttempts(newAttempts);

    if (!passExpiredOnce) {
      // First correct entry: password expires
      setPassExpiredOnce(true);
      setNokiaPass('');
      setNokiaError('PASSWORD EXPIRED WHILE YOU WERE TYPING. Please enter again.');
      onDrainPatience(15);
    } else {
      // Second correct entry: success
      setNokiaPass(result);
      setLoginMsg('✓ Password accepted. Proceeding to verification...');
    }
  };

  const regPanel = (
    <div style={{ marginBottom: '18px' }}>
      <label style={{
        display:'block', fontSize:'12px', fontWeight:'bold', color:'#555', marginBottom:'6px',
        textAlign: labelsReversed ? 'right' : 'left',
      }}>
        {labelsReversed ? '(8 digits) Registration Number' : 'Registration Number (8 digits)'}
      </label>
      <DigitBoxInput
        value={regFailSignal || regDigits}
        onChange={v => { if (v !== 'FAIL_INCREMENT') setRegDigits(v); }}
      />
    </div>
  );

  const passPanel = (
    <div style={{ marginBottom:'18px' }}>
      <label style={{
        display:'block', fontSize:'12px', fontWeight:'bold', color:'#555', marginBottom:'6px',
        textAlign: labelsReversed ? 'right' : 'left',
      }}>
        {labelsReversed ? '(Nokia multi-tap) Password' : 'Password (Nokia multi-tap)'}
      </label>

      {/* Show Nokia inline after 3rd click attempt or when triggered */}
      {showNokia ? (
        <NokiaKeypad onComplete={handleNokiaComplete} />
      ) : (
        <div
          onClick={() => setShowNokia(true)}
          style={{
            border:'2px dashed #35b0bd', borderRadius:'8px', padding:'14px',
            textAlign:'center', cursor:'pointer', background:'#f0fbfc',
            transition:'background 0.2s',
          }}
        >
          <div style={{ fontSize:'24px', marginBottom:'4px' }}>📱</div>
          <div style={{ fontSize:'12px', color:'#35b0bd', fontWeight:'bold' }}>
            Click to open Nokia Keypad
          </div>
          <div style={{ fontSize:'10px', color:'#888', marginTop:'2px' }}>
            {nokiaPass ? '✓ Password entered' : 'Password not yet entered'}
          </div>
        </div>
      )}

      {nokiaError && (
        <div style={{
          color: nokiaError.startsWith('PASSWORD EXPIRED') ? '#c00' : '#c00',
          fontSize: nokiaError.startsWith('PASSWORD EXPIRED') ? '13px' : '12px',
          fontWeight: nokiaError.startsWith('PASSWORD EXPIRED') ? 'bold' : 'normal',
          marginTop:'8px', animation:'ap-shake 0.4s ease',
          background: nokiaError.startsWith('PASSWORD EXPIRED') ? '#fff0f0' : 'transparent',
          padding: nokiaError.startsWith('PASSWORD EXPIRED') ? '8px 10px' : '0',
          borderRadius: nokiaError.startsWith('PASSWORD EXPIRED') ? '4px' : '0',
          border: nokiaError.startsWith('PASSWORD EXPIRED') ? '1px solid #ffcccc' : 'none',
        }}>
          {nokiaError}
        </div>
      )}

      <div style={{ fontSize:'10px', color:'#888', marginTop:'4px' }}>
        Demo password: <strong>badux</strong> &nbsp;|&nbsp;
        b=<code>22</code> a=<code>2</code> d=<code>3</code> u=<code>882</code> x=<code>9993</code>
      </div>

      {passAttempts >= 3 && (
        <button
          className="ap-btn ap-btn-warn"
          style={{ fontSize:'11px', padding:'5px 12px', marginTop:'6px' }}
          onClick={() => { setNokiaPass(DEMO_PASS); setNokiaError(''); setShowNokia(false); }}
        >
          DEV: Bypass Nokia
        </button>
      )}
    </div>
  );

  const statusColors = ['#27ae60','#e67e22','#c00'];
  const statusMsgs   = ['Fully Operational','Emotionally Unavailable','Experiencing Existential Dread'];
  const statusIdx    = loginClicks % 3;

  return (
    <div ref={pageRef} style={{ display:'flex', justifyContent:'center' }}>
      <div className="ap-card" style={{ width:'100%', maxWidth:'500px' }}>
        {/* Server status */}
        <div style={{
          display:'flex', alignItems:'center', gap:'6px', marginBottom:'16px',
          fontSize:'11px', color:'#777', borderBottom:'1px solid #f0f0f0', paddingBottom:'10px',
        }}>
          <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:statusColors[statusIdx], animation:'ap-pulse 1.5s ease-in-out infinite' }} />
          <span>Server Status: <strong style={{ color:statusColors[statusIdx] }}>{statusMsgs[statusIdx]}</strong></span>
        </div>

        <div style={{ fontSize:'16px', fontWeight:'bold', color:'#333', marginBottom:'20px', textAlign:'center' }}>
          🔐 Student Login
        </div>

        {/* Conditionally swapped panels */}
        {panelsSwapped ? <>{passPanel}{regPanel}</> : <>{regPanel}{passPanel}</>}

        {loginMsg && (
          <div style={{
            fontSize:'12px', color:'#c00', marginBottom:'12px',
            animation:'ap-shake 0.3s ease', lineHeight:1.5,
            background: loginClicks === 1 ? '#fff0f0' : 'transparent',
            padding: loginClicks === 1 ? '6px 10px' : 0,
            borderRadius:'4px', border: loginClicks === 1 ? '1px solid #ffcccc' : 'none',
          }}>
            {loginMsg}
          </div>
        )}

        {/* Button row — RESET is bigger and more prominent */}
        <div style={{ display:'flex', gap:'10px', alignItems:'flex-end' }}>
          <button
            className="ap-btn ap-btn-danger"
            style={{
              flex:2, justifyContent:'center',
              fontSize:'16px', padding:'14px',
              boxShadow:'0 4px 12px rgba(192,0,0,0.4)',
            }}
            onClick={() => {
              setRegDigits(''); setRegFailSignal(''); setRegFailCount(0);
              setNokiaPass(''); setNokiaError('');
              setLoginMsg(''); setLoginClicks(0); setPassAttempts(0);
              setPassExpiredOnce(false); setShowNokia(false);
            }}
          >
            🔄 RESET
          </button>
          <button
            className="ap-btn"
            style={{
              flex:1, justifyContent:'center', fontSize:'12px',
              transform: `rotate(${loginBtnRotate}deg)`,
            }}
            onClick={handleLoginClick}
          >
            Login
          </button>
        </div>

        <div style={{ fontSize:'10px', color:'#aaa', textAlign:'center', marginTop:'10px' }}>
          Clicking Login {loginClicks < 3 ? `${3 - loginClicks} more time${3-loginClicks!==1?'s':''} required` : 'should work now'}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   DASHBOARD — rearranging cards
═══════════════════════════════════════════════════════ */
const INITIAL_CARDS = [
  { id:'results',     label:'Results',          icon:'📊', color:'#35b0bd' },
  { id:'attendance',  label:'Attendance',        icon:'🪑', color:'#e67e22' },
  { id:'timetable',   label:'Timetable',         icon:'🗓️', color:'#8e44ad' },
  { id:'fee',         label:'Fee Payment',       icon:'💳', color:'#27ae60' },
  { id:'courses',     label:'Course Registration',icon:'📚', color:'#c0392b' },
  { id:'calendar',    label:'Academic Calendar', icon:'📅', color:'#2980b9' },
];

function Dashboard({ onOpenResults, onDrainPatience }) {
  const [cards, setCards]         = useState(INITIAL_CARDS);
  const [resultsHovers, setResultsHovers] = useState(0);
  const [resultsClicks, setResultsClicks] = useState(0);
  const [notifCount, setNotifCount] = useState(17);
  const [notifMsg, setNotifMsg]   = useState('');
  const [notifClicks, setNotifClicks] = useState(0);
  const [wrongPanel, setWrongPanel] = useState(null); // null | 'attendance' | 'maintenance'
  const [chaos, setChaos]         = useState(0);
  const wrongTimer = useRef(null);

  useEffect(() => () => clearTimeout(wrongTimer.current), []);

  /* ── Notification bell ── */
  const handleNotif = () => {
    const n = notifClicks + 1;
    setNotifClicks(n);
    if (n === 1) { setNotifCount(34); setNotifMsg(''); }
    else if (n === 2) { setNotifCount(68); setNotifMsg(''); }
    else { setNotifCount(68); setNotifMsg('Notification server has achieved consciousness.'); }
  };

  /* ── Results card hover logic ── */
  const handleResultsHover = () => {
    const h = resultsHovers + 1;
    setResultsHovers(h);
    if (h === 1) {
      // swap Results ↔ Attendance
      setCards(c => {
        const arr = [...c];
        const ri = arr.findIndex(x => x.id === 'results');
        const ai = arr.findIndex(x => x.id === 'attendance');
        [arr[ri], arr[ai]] = [arr[ai], arr[ri]];
        return arr;
      });
    } else if (h === 2) {
      // swap Results ↔ Fee Payment
      setCards(c => {
        const arr = [...c];
        const ri = arr.findIndex(x => x.id === 'results');
        const fi = arr.findIndex(x => x.id === 'fee');
        [arr[ri], arr[fi]] = [arr[fi], arr[ri]];
        return arr;
      });
    } else if (h === 3) {
      // rename to "Canteen Menu"
      setCards(c => c.map(x => x.id === 'results' ? { ...x, label:'Canteen Menu', icon:'🍱' } : x));
    }
  };

  /* ── Results card click logic ── */
  const handleCardClick = (card) => {
    if (card.id === 'results') {
      const n = resultsClicks + 1;
      setResultsClicks(n);
      onDrainPatience(10);
      setChaos(x => Math.min(x + 1, 3));

      if (n === 1) {
        setWrongPanel('attendance');
        wrongTimer.current = setTimeout(() => setWrongPanel(null), 3000);
      } else if (n === 2) {
        setWrongPanel('maintenance');
        wrongTimer.current = setTimeout(() => setWrongPanel(null), 3000);
      } else {
        onOpenResults();
      }
      return;
    }
    // Other cards: lead somewhere unrelated
    const jokes = ['attendance','maintenance','canteen'];
    const dest = jokes[Math.floor(Math.random() * jokes.length)];
    setWrongPanel(dest);
    wrongTimer.current = setTimeout(() => setWrongPanel(null), 2500);
    onDrainPatience(5);
  };

  return (
    <div>
      {/* Wrong panel flash */}
      {wrongPanel === 'attendance' && (
        <div style={{
          position:'fixed', top:'20%', left:'50%', transform:'translateX(-50%)',
          background:'#fff', border:'2px solid #e67e22', borderRadius:'8px',
          padding:'20px 28px', zIndex:500, textAlign:'center', animation:'ap-slideDown 0.3s ease',
          boxShadow:'0 8px 24px rgba(0,0,0,0.2)', maxWidth:'360px',
        }}>
          <div style={{ fontSize:'28px', marginBottom:'8px' }}>🪑</div>
          <div style={{ fontSize:'14px', fontWeight:'bold', color:'#e67e22' }}>Attendance Summary</div>
          <div style={{ fontSize:'12px', color:'#555', marginTop:'6px' }}>
            Present: Spiritually &nbsp;|&nbsp; Absent: Technically<br/>
            <em style={{ fontSize:'10px', color:'#aaa' }}>This was not Results. The portal is sorry. It is not.</em>
          </div>
        </div>
      )}
      {wrongPanel === 'maintenance' && (
        <div style={{
          position:'fixed', top:'20%', left:'50%', transform:'translateX(-50%)',
          background:'#fff', border:'2px solid #c00', borderRadius:'8px',
          padding:'20px 28px', zIndex:500, textAlign:'center', animation:'ap-slideDown 0.3s ease',
          boxShadow:'0 8px 24px rgba(0,0,0,0.2)', maxWidth:'360px',
        }}>
          <div style={{ fontSize:'28px', marginBottom:'8px' }}>🔧</div>
          <div style={{ fontSize:'14px', fontWeight:'bold', color:'#c00' }}>Under Maintenance</div>
          <div style={{ fontSize:'12px', color:'#555', marginTop:'6px' }}>
            Portal maintenance since 1961.<br />Expected completion: TBD.
          </div>
        </div>
      )}
      {wrongPanel === 'canteen' && (
        <div style={{
          position:'fixed', top:'20%', left:'50%', transform:'translateX(-50%)',
          background:'#fff', border:'2px solid #27ae60', borderRadius:'8px',
          padding:'20px 28px', zIndex:500, textAlign:'center', animation:'ap-slideDown 0.3s ease',
          boxShadow:'0 8px 24px rgba(0,0,0,0.2)', maxWidth:'360px',
        }}>
          <div style={{ fontSize:'28px', marginBottom:'8px' }}>🍱</div>
          <div style={{ fontSize:'14px', fontWeight:'bold', color:'#27ae60' }}>Canteen Menu</div>
          <div style={{ fontSize:'12px', color:'#555', marginTop:'6px' }}>
            Today: Academic Uncertainty Biryani<br/>Tomorrow: Revised Deadline Dal
          </div>
        </div>
      )}

      {/* Top bar */}
      <div style={{
        display:'flex', justifyContent:'space-between', alignItems:'center',
        marginBottom:'20px', flexWrap:'wrap', gap:'10px',
      }}>
        <div>
          <div style={{ fontSize:'18px', fontWeight:'bold', color:'#333' }}>
            Welcome, Demo Student
          </div>
          <div style={{ fontSize:'11px', color:'#888' }}>
            Reg: 12345678 &nbsp;|&nbsp; Semester 4 &nbsp;|&nbsp; AY 2026-27
          </div>
        </div>
        {/* Notification bell */}
        <div style={{ position:'relative' }}>
          <button
            onClick={handleNotif}
            style={{
              background:'none', border:'1px solid #ddd', borderRadius:'50%',
              width:'42px', height:'42px', cursor:'pointer', fontSize:'18px',
              position:'relative',
            }}
          >
            🔔
            <span style={{
              position:'absolute', top:'-4px', right:'-4px',
              background:'#c00', color:'#fff', borderRadius:'10px',
              fontSize:'9px', padding:'1px 4px', fontWeight:'bold',
            }}>{notifCount}</span>
          </button>
          {notifMsg && (
            <div style={{
              position:'absolute', right:0, top:'50px',
              background:'#2c3e50', color:'#fff', fontSize:'11px',
              padding:'6px 12px', borderRadius:'4px', whiteSpace:'nowrap',
              zIndex:100, boxShadow:'0 2px 8px rgba(0,0,0,0.3)',
            }}>
              {notifMsg}
            </div>
          )}
        </div>
      </div>

      {/* Hint */}
      {resultsClicks < 3 && (
        <div style={{
          background:'#fff3cd', border:'1px solid #ffc107', borderRadius:'4px',
          padding:'6px 12px', marginBottom:'14px', fontSize:'11px', color:'#664d03',
        }}>
          💡 Hint: Results is somewhere in the grid. It may be wearing a disguise. Click it 3 times.
          {resultsClicks > 0 && ` (${resultsClicks}/3 clicks done)`}
        </div>
      )}

      {/* Card grid */}
      <div style={{
        display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'14px',
        transition:'all 0.5s',
      }}>
        {cards.map((card, idx) => (
          <div
            key={card.id}
            className="dash-card"
            onMouseEnter={() => card.id === 'results' && handleResultsHover()}
            onClick={() => handleCardClick(card)}
            style={{
              transform: chaos >= 2 && idx % 2 === 1 ? `rotate(${chaos * 0.8}deg)` : 'none',
              borderTop: `3px solid ${card.color}`,
              fontSize: chaos >= 3 ? (11 + (idx % 3)) + 'px' : '13px',
            }}
          >
            <div style={{ fontSize: chaos >= 2 ? (22 + idx % 6) + 'px' : '28px', marginBottom:'6px' }}>{card.icon}</div>
            <div style={{
              fontWeight:'bold', color: chaos >= 1 ? card.color : '#333',
              fontSize:'inherit',
            }}>{card.label}</div>
          </div>
        ))}
      </div>

      <div style={{ fontSize:'10px', color:'#aaa', textAlign:'center', marginTop:'12px' }}>
        Cards may rearrange themselves for security purposes.
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   BROKEN NAV (back / home / breadcrumb)
═══════════════════════════════════════════════════════ */
function BrokenNav({ onBack, onHome, section, navClicks, onDrainPatience }) {
  const [showGrievance, setShowGrievance] = useState(false);
  const [showAlreadyHome, setShowAlreadyHome] = useState(false);
  const [show404, setShow404] = useState(false);

  const handleBack = () => {
    onDrainPatience(3);
    if (navClicks === 0) {
      setShowGrievance(true);
      setTimeout(() => setShowGrievance(false), 3000);
    } else {
      onBack();
    }
  };

  const handleHome = () => {
    setShowAlreadyHome(true);
    setTimeout(() => setShowAlreadyHome(false), 2500);
  };

  // Breadcrumbs get longer each nav click
  const crumbs = ['Portal', 'Dashboard', section,
    ...(navClicks > 0 ? ['Sub-section'] : []),
    ...(navClicks > 1 ? ['Sub-sub-section'] : []),
    ...(navClicks > 2 ? ['Deep Navigation Abyss'] : []),
  ].filter(Boolean);

  return (
    <>
      {showGrievance && (
        <div style={{
          position:'fixed', top:'15%', left:'50%', transform:'translateX(-50%)',
          background:'#fff', border:'2px solid #8e44ad', borderRadius:'8px',
          padding:'20px 28px', zIndex:600, textAlign:'center',
          boxShadow:'0 8px 24px rgba(0,0,0,0.2)', animation:'ap-slideDown 0.3s ease', maxWidth:'340px',
        }}>
          <div style={{ fontSize:'24px', marginBottom:'8px' }}>📋</div>
          <div style={{ fontSize:'13px', fontWeight:'bold', color:'#8e44ad' }}>Academic Grievance Department</div>
          <div style={{ fontSize:'11px', color:'#555', marginTop:'6px' }}>
            Your grievance has been noted, numbered, filed, and lost.
            <br />Reference: GRV/2026/UNDEFINED
          </div>
        </div>
      )}
      {showAlreadyHome && (
        <div style={{
          position:'fixed', top:'15%', left:'50%', transform:'translateX(-50%)',
          background:'#fff', border:'2px solid #35b0bd', borderRadius:'8px',
          padding:'20px 28px', zIndex:600, textAlign:'center',
          boxShadow:'0 8px 24px rgba(0,0,0,0.2)', animation:'ap-slideDown 0.3s ease', maxWidth:'340px',
        }}>
          <div style={{ fontSize:'24px', marginBottom:'8px' }}>🏠</div>
          <div style={{ fontSize:'13px', fontWeight:'bold', color:'#35b0bd' }}>You Are Already Home</div>
          <div style={{ fontSize:'11px', color:'#555', marginTop:'6px' }}>
            The portal IS your home now. You have always been here.
          </div>
        </div>
      )}
      {show404 && (
        <ModalOverlay>
          <div style={{ padding:'24px', textAlign:'center' }}>
            <div style={{ fontSize:'48px', fontWeight:'900', color:'#c00' }}>404</div>
            <div style={{ fontSize:'14px', color:'#555', marginBottom:'16px' }}>
              This section exists but refuses to load.
            </div>
            <button className="ap-btn ap-btn-purple" onClick={() => setShow404(false)}>
              Try Another Dimension
            </button>
          </div>
        </ModalOverlay>
      )}

      <div style={{
        display:'flex', alignItems:'center', gap:'10px', marginBottom:'16px',
        padding:'8px 12px', background:'#f5f5f5', borderRadius:'4px', flexWrap:'wrap',
      }}>
        <button onClick={handleBack} style={{
          background:'#35b0bd', color:'#fff', border:'none', borderRadius:'4px',
          padding:'4px 12px', cursor:'pointer', fontSize:'12px',
        }}>← Back</button>
        <button onClick={handleHome} style={{
          background:'#888', color:'#fff', border:'none', borderRadius:'4px',
          padding:'4px 12px', cursor:'pointer', fontSize:'12px',
        }}>🏠 Home</button>
        <button onClick={() => setShow404(true)} style={{
          background:'none', border:'1px dashed #ccc', borderRadius:'4px',
          padding:'4px 10px', cursor:'pointer', fontSize:'10px', color:'#aaa',
        }}>?</button>
        {/* Breadcrumbs grow */}
        <div style={{ fontSize:'11px', color:'#888', display:'flex', gap:'4px', flexWrap:'wrap' }}>
          {crumbs.map((c,i) => (
            <span key={i}>
              {i > 0 && <span style={{ color:'#ccc' }}> › </span>}
              <span style={{ color: i === crumbs.length-1 ? '#333' : '#888' }}>{c}</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════
   PRECISION SLIDER (CGPA Verification)
═══════════════════════════════════════════════════════ */
function PrecisionSlider({ onSuccess, onDrainPatience }) {
  const [value, setValue]     = useState(5.00);
  const [attempts, setAttempts] = useState(0);
  const [msg, setMsg]         = useState('');
  const [solved, setSolved]   = useState(false);

  const handleChange = (e) => {
    let v = parseFloat(e.target.value);
    setValue(v);
    setMsg('');
  };

  const handleSubmit = () => {
    const v = parseFloat(value.toFixed(2));
    if (v === 8.00 && attempts < 2) {
      // snap to near miss
      const snap = attempts === 0 ? 7.99 : 8.01;
      setValue(snap);
      setMsg(`Close enough is not academically acceptable. You got ${snap.toFixed(2)}.`);
      setAttempts(a => a + 1);
      onDrainPatience(10);
      return;
    }
    if (v === 8.00 && attempts >= 2) {
      setSolved(true);
      onSuccess();
      return;
    }
    setMsg(`${v.toFixed(2)} is not 8.00. Please try again.`);
    onDrainPatience(5);
  };

  if (solved) return (
    <div style={{ textAlign:'center', padding:'20px', color:'#27ae60', fontWeight:'bold' }}>
      ✅ Verification complete! You are academically worthy of 8.00.
    </div>
  );

  return (
    <div style={{ padding:'20px', background:'#f9f9f9', border:'1px solid #ddd', borderRadius:'6px', marginBottom:'16px' }}>
      <div style={{ fontSize:'14px', fontWeight:'bold', color:'#333', marginBottom:'4px', textTransform:'uppercase', letterSpacing:'0.05em' }}>
        CGPA Access Verification
      </div>
      <div style={{ fontSize:'12px', color:'#555', marginBottom:'14px', lineHeight:1.5 }}>
        Set the slider to exactly <strong>8.00</strong> to prove you are academically worthy.
        <br /><span style={{ fontSize:'10px', color:'#aaa' }}>(Attempts made: {attempts}/3 — close enough is not acceptable.)</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'12px', marginBottom:'10px' }}>
        <span style={{ fontSize:'11px', color:'#888', width:'24px' }}>0</span>
        <input
          type="range" min="0" max="10" step="0.01"
          value={value}
          onChange={handleChange}
          style={{ flex:1, accentColor:'#35b0bd', cursor:'pointer' }}
        />
        <span style={{ fontSize:'11px', color:'#888', width:'24px' }}>10</span>
      </div>
      <div style={{ textAlign:'center', marginBottom:'10px' }}>
        <span style={{ fontSize:'32px', fontWeight:'900', color:'#35b0bd', fontFamily:'monospace' }}>
          {parseFloat(value).toFixed(2)}
        </span>
      </div>
      {msg && (
        <div style={{ color:'#c00', fontSize:'12px', marginBottom:'10px', textAlign:'center', animation:'ap-shake 0.3s ease' }}>
          {msg}
        </div>
      )}
      <div style={{ display:'flex', gap:'8px', justifyContent:'center' }}>
        <button className="ap-btn" onClick={handleSubmit}>Submit CGPA Verification</button>
        {attempts >= 2 && (
          <button className="ap-btn ap-btn-warn" style={{ fontSize:'11px' }} onClick={() => { setValue(8.00); setMsg(''); }}>
            DEV: Set to 8.00
          </button>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   SESSION EXPIRY MODAL
═══════════════════════════════════════════════════════ */
function SessionExpiredModal({ onRenew }) {
  const [phase, setPhase]      = useState('expired'); // expired | patience | done
  const [patienceWord, setPatienceWord] = useState('');
  const [patienceErr, setPatienceErr]   = useState('');

  const submit = () => {
    if (patienceWord.trim().toUpperCase() === 'PATIENCE') {
      setPhase('done');
      setTimeout(onRenew, 800);
    } else {
      setPatienceErr('Incorrect. The system lacks patience for your lack of patience.');
    }
  };

  return (
    <ModalOverlay>
      {phase === 'expired' && (
        <div style={{ padding:'28px 24px', textAlign:'center' }}>
          <div style={{ fontSize:'36px', marginBottom:'10px' }}>⏰</div>
          <div style={{ fontSize:'16px', fontWeight:'bold', color:'#c00', marginBottom:'8px' }}>
            SESSION EXPIRED
          </div>
          <div style={{ fontSize:'13px', color:'#555', marginBottom:'6px' }}>
            Due to excessive academic curiosity.
          </div>
          <div style={{ fontSize:'11px', color:'#888', marginBottom:'20px' }}>
            Your session lasted {Math.floor(Math.random()*30)+15} seconds.
            <br />Maximum allowed: 14 seconds.
          </div>
          <div style={{ display:'flex', gap:'10px', justifyContent:'center' }}>
            <button className="ap-btn ap-btn-green" onClick={() => setPhase('patience')}>Renew Session</button>
            <button className="ap-btn ap-btn-grey" onClick={() => setPhase('patience')}>Accept Defeat</button>
          </div>
        </div>
      )}
      {phase === 'patience' && (
        <div style={{ padding:'28px 24px', textAlign:'center' }}>
          <div style={{ fontSize:'24px', marginBottom:'10px' }}>🧘</div>
          <div style={{ fontSize:'14px', fontWeight:'bold', color:'#333', marginBottom:'8px' }}>
            Session Renewal Verification
          </div>
          <div style={{ fontSize:'12px', color:'#555', marginBottom:'14px' }}>
            Type the word <strong>PATIENCE</strong> to continue.
          </div>
          <input
            type="text" value={patienceWord} autoFocus
            onChange={e => { setPatienceWord(e.target.value); setPatienceErr(''); }}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="PATIENCE"
            style={{
              border:'1px solid #ccc', borderRadius:'4px', padding:'9px 14px',
              fontSize:'14px', textAlign:'center', outline:'none',
              letterSpacing:'0.2em', marginBottom:'10px', display:'block', width:'80%', margin:'0 auto 10px',
            }}
          />
          {patienceErr && <div style={{ color:'#c00', fontSize:'11px', marginBottom:'8px' }}>{patienceErr}</div>}
          <button className="ap-btn" onClick={submit}>Submit</button>
        </div>
      )}
      {phase === 'done' && (
        <div style={{ padding:'28px 24px', textAlign:'center' }}>
          <div style={{ fontSize:'32px', marginBottom:'8px' }}>✅</div>
          <div style={{ fontSize:'14px', fontWeight:'bold', color:'#27ae60' }}>Session restored!</div>
        </div>
      )}
    </ModalOverlay>
  );
}

/* ═══════════════════════════════════════════════════════
   FAKE LOADING BAR (pre-results)
═══════════════════════════════════════════════════════ */
const LOAD_MSGS = [
  [0,  'Retrieving academic records...'],
  [20, 'Consulting the examination department...'],
  [40, "Calculating your parents' expectations..."],
  [60, 'Reconsidering your life choices...'],
  [80, 'Processing academic trauma...'],
  [99, 'Almost there...'],
];

function FakeLoader({ onDone, onSessionExpire }) {
  const [pct, setPct]   = useState(0);
  const [msg, setMsg]   = useState(LOAD_MSGS[0][1]);
  const [phase, setPhase] = useState('up');
  const timer = useRef(null);

  useEffect(() => {
    let cur = 0;
    timer.current = setInterval(() => {
      cur += Math.random() * 4 + 1.5;
      if (cur >= 99) {
        cur = 99; setPct(99); setMsg('Almost there...');
        clearInterval(timer.current);
        // pause 2s then session expire
        setTimeout(() => {
          setPhase('expired');
          onSessionExpire();
        }, 2000);
        return;
      }
      setPct(Math.round(cur));
      const m = [...LOAD_MSGS].reverse().find(([t]) => cur >= t);
      if (m) setMsg(m[1]);
    }, 120);
    return () => clearInterval(timer.current);
  }, [onDone, onSessionExpire]);

  const color = phase === 'expired' ? '#c00' : '#35b0bd';

  return (
    <div style={{ textAlign:'center', padding:'32px 24px' }}>
      <div style={{ fontSize:'36px', marginBottom:'12px', display:'inline-block', animation:'ap-spin 1.2s linear infinite' }}>⚙️</div>
      <div style={{ fontSize:'15px', fontWeight:'bold', color:'#333', marginBottom:'20px' }}>Loading Academic Records</div>
      <div style={{ background:'#e0e0e0', borderRadius:'8px', height:'20px', overflow:'hidden', marginBottom:'8px' }}>
        <div style={{
          height:'100%', width:pct+'%', background:color,
          transition:'width 0.1s linear, background 0.4s', borderRadius:'8px', position:'relative',
        }}>
          {pct > 10 && <span style={{ position:'absolute', right:'6px', top:'2px', fontSize:'11px', color:'#fff', fontWeight:'bold' }}>{pct}%</span>}
        </div>
      </div>
      <div style={{ fontSize:'13px', color:'#555', minHeight:'20px' }}>{msg}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   RESULTS SECTION
═══════════════════════════════════════════════════════ */
function ResultsSection({ onReset, onDrainPatience, navClicks, onNavClick }) {
  const [innerStage, setInnerStage]       = useState('slider');  // slider | loading | cgpa
  const [sessionDone, setSessionDone]     = useState(false);     // expiry already fired
  const [sessionModal, setSessionModal]   = useState(false);
  const [cgpaCountdown, setCgpaCountdown] = useState(null);
  const [cgpaRevealed, setCgpaRevealed]   = useState(false);
  const [premiumModal, setPremiumModal]   = useState(false);
  const [subResult, setSubResult]         = useState(null);      // 'failed' | 'fate'
  const [chaos, setChaos]                 = useState(0);
  const cdTimer = useRef(null);

  useEffect(() => () => clearTimeout(cdTimer.current), []);

  const handleSliderSuccess = () => {
    setChaos(1);
    setInnerStage('loading');
  };

  const handleSessionExpire = () => {
    if (sessionDone) {
      // already expired once — skip straight to cgpa
      setInnerStage('cgpa'); return;
    }
    setSessionModal(true);
    onDrainPatience(20);
  };

  const handleSessionRenew = () => {
    setSessionModal(false);
    setSessionDone(true);
    setInnerStage('cgpa');
    setChaos(2);
  };

  const startCountdown = () => {
    setCgpaCountdown(3); setChaos(3);
    let n = 3;
    cdTimer.current = setInterval(() => {
      n--;
      if (n <= 0) {
        clearInterval(cdTimer.current);
        setCgpaCountdown(null);
        setCgpaRevealed(true);
        setTimeout(() => { setPremiumModal(true); }, 1500);
      } else setCgpaCountdown(n);
    }, 900);
  };

  const handleSubscribe = () => setSubResult('failed');
  const handleFate      = () => setSubResult('fate');

  const headingStyle = chaos >= 2 ? { transform:'rotate(-1.5deg)', transition:'transform 0.4s' } : {};

  return (
    <div>
      {sessionModal && <SessionExpiredModal onRenew={handleSessionRenew} />}

      {/* Premium overlay */}
      {premiumModal && !subResult && (
        <ModalOverlay wide>
          <div style={{ padding:'28px 24px', textAlign:'center' }}>
            <div style={{ fontSize:'32px', marginBottom:'8px' }}>💎</div>
            <div style={{ fontSize:'18px', fontWeight:'bold', color:'#8e44ad', marginBottom:'6px' }}>
              PREMIUM ACADEMIC CLARITY REQUIRED
            </div>
            <div style={{ fontSize:'13px', color:'#777', marginBottom:'16px', lineHeight:1.5 }}>
              Your free trial of knowing your own grades has expired.
              <br /><em style={{ fontSize:'11px' }}>Upgrade for ₹0 to continue being academically aware.</em>
            </div>
            <div style={{ display:'flex', gap:'10px', justifyContent:'center' }}>
              <button className="ap-btn ap-btn-green" onClick={handleSubscribe}>Subscribe for ₹0</button>
              <button className="ap-btn ap-btn-grey" onClick={handleFate}>Accept My Fate</button>
            </div>
          </div>
        </ModalOverlay>
      )}
      {subResult === 'failed' && (
        <ModalOverlay>
          <div style={{ padding:'24px', textAlign:'center' }}>
            <div style={{ fontSize:'28px', marginBottom:'8px' }}>💳</div>
            <div style={{ fontSize:'14px', fontWeight:'bold', color:'#c00', marginBottom:'8px' }}>
              Transaction Failed Successfully.
            </div>
            <div style={{ fontSize:'12px', color:'#555', marginBottom:'16px' }}>
              Your payment of ₹0 was declined for insufficient academic credibility.
            </div>
            <div style={{ display:'flex', gap:'10px', justifyContent:'center' }}>
              <button className="ap-btn ap-btn-grey" onClick={() => { setSubResult(null); setPremiumModal(false); onReset(); }}>
                🔄 Reset Portal
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}
      {subResult === 'fate' && (
        <ModalOverlay>
          <div style={{ padding:'24px', textAlign:'center' }}>
            <div style={{ fontSize:'28px', marginBottom:'8px' }}>📝</div>
            <div style={{ fontSize:'14px', fontWeight:'bold', color:'#555', marginBottom:'8px' }}>
              Your academic uncertainty has been recorded.
            </div>
            <div style={{ fontSize:'11px', color:'#888', marginBottom:'16px' }}>
              Reference: AU/2026/FATE/DEMO
              <br />It has been filed alongside 47,000 similar records.
            </div>
            <button className="ap-btn ap-btn-grey" onClick={() => { setSubResult(null); setPremiumModal(false); onReset(); }}>
              🔄 Reset Portal
            </button>
          </div>
        </ModalOverlay>
      )}

      {/* Countdown overlay */}
      {cgpaCountdown !== null && (
        <div style={{
          position:'fixed', inset:0, display:'flex', alignItems:'center', justifyContent:'center',
          pointerEvents:'none', zIndex:7000, background:'rgba(0,0,0,0.3)',
        }}>
          <div style={{
            fontSize:'130px', fontWeight:'900', color:'#35b0bd',
            textShadow:'0 4px 20px rgba(0,0,0,0.5)',
            animation:'ap-countdown 0.85s ease forwards',
          }}>{cgpaCountdown}</div>
        </div>
      )}

      <BrokenNav
        onBack={() => setInnerStage('slider')}
        onHome={() => {}}
        section="Results"
        navClicks={navClicks}
        onDrainPatience={onDrainPatience}
      />

      <div style={{ maxWidth:'560px', margin:'0 auto' }}>
        {/* Header */}
        <div style={{ background:'#35b0bd', color:'#fff', padding:'10px 14px', borderRadius:'4px', marginBottom:'16px', ...headingStyle }}>
          <div style={{ fontSize:'15px', fontWeight:'bold' }}>📊 Academic Results</div>
          <div style={{ fontSize:'11px', opacity:0.8 }}>Fictional data — competition parody</div>
        </div>

        {/* Student table */}
        <table style={{
          width:'100%', borderCollapse:'collapse', fontSize: chaos >= 3 ? '11px' : '13px',
          marginBottom:'16px',
          transform: chaos >= 2 ? `skewX(${chaos * 0.5}deg)` : 'none',
          transition:'transform 0.4s, font-size 0.3s',
        }}>
          {[['Student Name','Demo Student'],['Reg. No.','12345678'],['Semester','4'],['Year','2026-27']].map(([k,v],i) => (
            <tr key={i} style={{ background: i%2 ? '#f9f9f9':'#fff', borderBottom:'1px solid #eee' }}>
              <td style={{ padding:'7px 12px', fontWeight:'bold', color:'#555', width:'40%' }}>{k}</td>
              <td style={{ padding:'7px 12px' }}>{v}</td>
            </tr>
          ))}
        </table>

        {/* Stage: slider */}
        {innerStage === 'slider' && (
          <LiquidSeesaw onSuccess={handleSliderSuccess} onDrainPatience={onDrainPatience} />
        )}

        {/* Stage: loading */}
        {innerStage === 'loading' && (
          <div className="ap-card" style={{ padding:'24px' }}>
            <FakeLoader
              onDone={() => setInnerStage('cgpa')}
              onSessionExpire={handleSessionExpire}
            />
          </div>
        )}

        {/* Stage: CGPA */}
        {innerStage === 'cgpa' && (
          <div>
            <div style={{
              border:'2px solid #35b0bd', borderRadius:'6px', padding:'24px',
              textAlign:'center', marginBottom:'16px', background:'#f0fbfc',
            }}>
              <div style={{ fontSize:'11px', color:'#888', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.08em' }}>
                Cumulative Grade Point Average
              </div>
              <div style={{
                fontSize:'60px', fontWeight:'900', color:'#35b0bd',
                filter: cgpaRevealed ? 'none' : 'blur(0)',
                fontFamily:'monospace', letterSpacing:'0.05em', userSelect:'none',
              }}>
                {cgpaRevealed ? '8.70' : '---'}
              </div>
            </div>
            {!cgpaRevealed && (
              <button
                className="ap-btn"
                onClick={startCountdown}
                style={{ width:'100%', justifyContent:'center', fontSize:'15px', padding:'13px' }}
              >
                👁️ REVEAL MY CGPA
              </button>
            )}
          </div>
        )}

        <div style={{ textAlign:'center', marginTop:'12px' }}>
          <button
            className="ap-btn ap-btn-grey"
            style={{ fontSize:'11px', padding:'5px 14px' }}
            onClick={onReset}
          >
            🔄 Reset Portal
          </button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TOP-LEVEL STATE MACHINE
═══════════════════════════════════════════════════════ */
const STAGE = {
  LOGIN:     'LOGIN',
  DASHBOARD: 'DASHBOARD',
  RESULTS:   'RESULTS',
};

export default function AcademicPortal() {
  const [stage, setStage]     = useState(STAGE.LOGIN);
  const [patience, setPatience] = useState(100);
  const [navClicks, setNavClicks] = useState(0);

  const drainPatience = useCallback((amount) => {
    setPatience(p => Math.max(0, p - amount));
  }, []);

  const reset = () => {
    setStage(STAGE.LOGIN);
    setPatience(100);
    setNavClicks(0);
  };

  return (
    <Layout showBreadcrumb={false}>
      <style>{STYLES}</style>

      {/* Patience meter — sticky top */}
      <PatienceMeter patience={patience} />

      <div className="mnnit-container" style={{ padding:'16px 10px 40px' }}>
        {/* Page heading */}
        <div style={{ background:'#35b0bd', color:'#fff', padding:'10px 16px', marginBottom:'16px', borderRadius:'4px' }}>
          <h1 style={{ margin:0, fontSize:'17px', fontWeight:'bold' }}>Student Academic Portal</h1>
          <div style={{ fontSize:'11px', opacity:0.85, marginTop:'2px' }}>Your grades. Our entertainment.</div>
        </div>

        {/* Disclaimer */}
        <div style={{
          background:'#fff3cd', border:'1px solid #ffc107', borderRadius:'4px',
          padding:'7px 14px', marginBottom:'16px', fontSize:'11px', color:'#664d03',
        }}>
          ⚠️ <strong>Unofficial competition parody</strong> — demo credentials only. No real data collected.
          &nbsp;Reg: <strong>12345678</strong> | Password (Nokia): <strong>badux</strong>
          &nbsp;(b=22 a=2 d=3 u=882 x=9993)
        </div>

        {stage === STAGE.LOGIN && (
          <SabotagedLogin
            onSuccess={() => { setStage(STAGE.DASHBOARD); drainPatience(5); }}
            onDrainPatience={drainPatience}
          />
        )}

        {stage === STAGE.DASHBOARD && (
          <Dashboard
            onOpenResults={() => { setStage(STAGE.RESULTS); setNavClicks(c => c + 1); }}
            onDrainPatience={drainPatience}
          />
        )}

        {stage === STAGE.RESULTS && (
          <ResultsSection
            onReset={reset}
            onDrainPatience={drainPatience}
            navClicks={navClicks}
            onNavClick={() => setNavClicks(c => c + 1)}
          />
        )}

        {/* Dev controls */}
        <div style={{ textAlign:'center', marginTop:'24px', display:'flex', gap:'8px', justifyContent:'center', flexWrap:'wrap' }}>
          <button onClick={reset} style={{
            background:'none', border:'1px dashed #ccc', borderRadius:'4px',
            padding:'4px 12px', fontSize:'10px', color:'#aaa', cursor:'pointer',
          }}>DEV: Reset Portal</button>
          {stage === STAGE.LOGIN && (
            <button onClick={() => setStage(STAGE.DASHBOARD)} style={{
              background:'none', border:'1px dashed #35b0bd', borderRadius:'4px',
              padding:'4px 12px', fontSize:'10px', color:'#35b0bd', cursor:'pointer',
            }}>DEV: Skip Login</button>
          )}
          {stage === STAGE.DASHBOARD && (
            <button onClick={() => setStage(STAGE.RESULTS)} style={{
              background:'none', border:'1px dashed #35b0bd', borderRadius:'4px',
              padding:'4px 12px', fontSize:'10px', color:'#35b0bd', cursor:'pointer',
            }}>DEV: Skip to Results</button>
          )}
        </div>
      </div>
    </Layout>
  );
}
