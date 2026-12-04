/**
 * LibraryPage.jsx — Library ID Verification Nightmare
 * MNNITmare Worst-UX Competition Entry
 * Fictional parody — no real ID verification, no biometrics, no data collection.
 */
import React, {
  useState, useEffect, useRef, useCallback,
} from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';

/* ═══════════════════════════════════════════════════════
   GLOBAL KEYFRAMES
═══════════════════════════════════════════════════════ */
const LIB_STYLES = `
  @keyframes lib-scan   { 0%{top:8%} 100%{top:88%} }
  @keyframes lib-scanR  { 0%{top:88%} 100%{top:8%} }
  @keyframes lib-pulse  { 0%,100%{opacity:1} 50%{opacity:0.3} }
  @keyframes lib-spin   { to{transform:rotate(360deg)} }
  @keyframes lib-slideUp{ from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes lib-shake  { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-5px)} 40%{transform:translateX(5px)} 60%{transform:translateX(-3px)} 80%{transform:translateX(3px)} }
  @keyframes lib-flicker{ 0%,98%{opacity:1} 99%{opacity:0.4} 100%{opacity:1} }
  @keyframes lib-scanline{ 0%{transform:translateY(0);opacity:0.7} 100%{transform:translateY(280px);opacity:0} }
  @keyframes lib-corner-pulse{ 0%,100%{border-color:#0f0} 50%{border-color:#0a0} }
  @keyframes lib-progress-back{ 0%{width:99%} 100%{width:12%} }
  @keyframes lib-confetti-drop{ 0%{transform:translateY(-20px) rotate(0);opacity:1} 100%{transform:translateY(80px) rotate(360deg);opacity:0} }

  .lib-btn {
    display:inline-flex; align-items:center; gap:5px;
    background:#35b0bd; color:#fff; border:none; border-radius:4px;
    padding:9px 22px; font-size:13px; cursor:pointer;
    box-shadow:0 2px 6px rgba(0,0,0,0.2);
    transition:filter 0.15s, transform 0.3s, background 0.3s;
    white-space:nowrap; font-family:Arial,sans-serif;
  }
  .lib-btn:hover{ filter:brightness(0.9); }
  .lib-btn:active{ transform:scale(0.97); }
  .lib-btn-danger{ background:#c00!important; }
  .lib-btn-warn  { background:#e67e22!important; }
  .lib-btn-green { background:#27ae60!important; }
  .lib-btn-grey  { background:#555!important; }
  .lib-btn-big   { font-size:15px; padding:12px 28px; }
  .lib-btn-small { font-size:11px; padding:5px 12px; }

  .scan-frame {
    position:relative; overflow:hidden;
    border:3px solid #0f0;
    animation: lib-corner-pulse 1.5s ease-in-out infinite;
  }
  .scan-line {
    position:absolute; left:0; right:0; height:3px;
    background:linear-gradient(90deg,transparent,rgba(0,255,80,0.8),transparent);
    animation: lib-scan 2s linear infinite;
    pointer-events:none;
  }
  .scan-line-rev {
    position:absolute; left:0; right:0; height:3px;
    background:linear-gradient(90deg,transparent,rgba(255,80,80,0.8),transparent);
    animation: lib-scanR 2.4s linear infinite;
    pointer-events:none;
  }

  /* Scanner corners */
  .corner-tl, .corner-tr, .corner-bl, .corner-br {
    position:absolute; width:20px; height:20px; border-color:#0f0; border-style:solid;
  }
  .corner-tl{ top:6px; left:6px; border-width:3px 0 0 3px; }
  .corner-tr{ top:6px; right:6px; border-width:3px 3px 0 0; }
  .corner-bl{ bottom:6px; left:6px; border-width:0 0 3px 3px; }
  .corner-br{ bottom:6px; right:6px; border-width:0 3px 3px 0; }

  .lib-card {
    background:#fff; border:1px solid #ddd; border-radius:8px;
    box-shadow:0 2px 12px rgba(0,0,0,0.1); padding:28px 32px;
    animation:lib-slideUp 0.3s ease;
  }
`;

/* ═══════════════════════════════════════════════════════
   VERIFICATION SCRIPT — deterministic 4-attempt sequence
═══════════════════════════════════════════════════════ */
const VERIFY_SCRIPT = [
  {
    // Attempt 1
    scan: [
      { delay: 400,  text: 'Initialising biometric scanner...',      color: '#aef' },
      { delay: 900,  text: 'ID DETECTED.',                            color: '#0f0' },
      { delay: 1400, text: 'CONFIDENCE: 99.9%',                       color: '#0f0' },
      { delay: 2200, text: 'Cross-referencing academic timeline...', color: '#aef' },
      { delay: 3000, text: 'VERIFICATION FAILED.',                   color: '#f44' },
    ],
    result: 'fail',
    failMsg: 'Verification Failed: Your ID card appears insufficiently enthusiastic.',
    failSub: 'Please try again with more conviction.',
  },
  {
    // Attempt 2
    scan: [
      { delay: 300,  text: 'Re-initiating scan...',                  color: '#aef' },
      { delay: 900,  text: 'Please tilt your ID card exactly 17.3° clockwise.', color: '#ff0' },
      { delay: 1600, text: 'Measuring angular compliance...',         color: '#aef' },
      { delay: 2500, text: 'Angle: ACCEPTABLE',                       color: '#0f0' },
      { delay: 3200, text: 'ERROR: Correct angle detected.',          color: '#f44' },
    ],
    result: 'fail',
    failMsg: 'ERROR: Correct angle detected. Please use an incorrect angle.',
    failSub: 'The system requires precisely the wrong orientation.',
    showAngle: true,
  },
  {
    // Attempt 3
    scan: [
      { delay: 300,  text: 'Third scan initiated...',                 color: '#aef' },
      { delay: 800,  text: 'ID VALIDATED.',                           color: '#0f0' },
      { delay: 1500, text: 'Academic timeline: checking...',          color: '#aef' },
      { delay: 2300, text: 'Timeline: INCORRECT',                     color: '#f44' },
      { delay: 3000, text: 'VERIFICATION FAILED.',                    color: '#f44' },
    ],
    result: 'fail',
    failMsg: 'Verification Failed: Your ID card is from the wrong academic timeline.',
    failSub: 'Expected: 2026–27. Detected: Ambiguous.',
  },
  {
    // Attempt 4 — success
    scan: [
      { delay: 300,  text: 'Final verification attempt...',           color: '#aef' },
      { delay: 800,  text: 'Identity: APPROVED',                      color: '#0f0' },
      { delay: 1300, text: 'Academic existence: CONFIRMED',           color: '#0f0' },
      { delay: 1900, text: 'Library clearance: GRANTED',              color: '#0f0' },
      { delay: 2500, text: 'IDENTITY APPROVED.',                      color: '#0f0' },
    ],
    result: 'success',
  },
];

/* ═══════════════════════════════════════════════════════
   FAKE SCAN LOG DISPLAY
═══════════════════════════════════════════════════════ */
function ScanLog({ lines }) {
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [lines]);
  return (
    <div style={{
      background:'#001a00', border:'1px solid #0a3a0a', borderRadius:'4px',
      padding:'10px 12px', fontFamily:'monospace', fontSize:'11px',
      height:'100px', overflowY:'auto', marginTop:'10px',
    }}>
      {lines.map((l, i) => (
        <div key={i} style={{ color: l.color || '#0f0', lineHeight: 1.6 }}>
          <span style={{ color: '#046' }}>[{l.time}] </span>{l.text}
        </div>
      ))}
      <div ref={endRef} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FAKE BATTERY + STATUS INDICATORS
═══════════════════════════════════════════════════════ */
function ScannerHUD({ attempt, scanning, cameraReady }) {
  const [battery, setBattery] = useState(100);
  const [status, setStatus]   = useState('STANDBY');

  // Battery drains fast, then resets
  useEffect(() => {
    if (!scanning) return;
    setBattery(100);
    setStatus('ACTIVE');
    let cur = 100;
    const t = setInterval(() => {
      cur -= 7 + Math.random() * 5;
      if (cur <= 2) {
        cur = 100; // reset
        setStatus('POWER CYCLE');
        setTimeout(() => setStatus('ACTIVE'), 500);
      }
      setBattery(Math.max(2, Math.round(cur)));
    }, 300);
    return () => clearInterval(t);
  }, [scanning]);

  // Alternating "almost verified" / "academically suspicious"
  const [altStatus, setAltStatus] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setAltStatus(s => s + 1), 2200);
    return () => clearInterval(t);
  }, []);

  const altMsgs = ['ALMOST VERIFIED', 'ACADEMICALLY SUSPICIOUS', 'PENDING REVIEW', 'IDENTITY WAVERING'];
  const batColor = battery < 20 ? '#c00' : battery < 50 ? '#e67e22' : '#0f0';

  return (
    <div style={{
      display:'flex', gap:'10px', flexWrap:'wrap', fontSize:'10px',
      fontFamily:'monospace', marginBottom:'8px', alignItems:'center',
    }}>
      {/* Live indicator */}
      {cameraReady && (
        <div style={{ display:'flex', alignItems:'center', gap:'4px', background:'#1a0000', border:'1px solid #c00', borderRadius:'3px', padding:'2px 7px', color:'#f44' }}>
          <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#f44', animation:'lib-pulse 0.8s ease-in-out infinite' }} />
          LIVE VERIFICATION
        </div>
      )}
      {/* Battery */}
      <div style={{ display:'flex', alignItems:'center', gap:'4px', color:'#aaa' }}>
        <div style={{ display:'flex', gap:'1px', border:'1px solid #555', padding:'1px', borderRadius:'2px' }}>
          {[1,2,3,4,5].map(b => (
            <div key={b} style={{ width:'5px', height:'9px', background: b <= Math.ceil(battery/20) ? batColor : '#222', borderRadius:'1px' }} />
          ))}
        </div>
        <span style={{ color: batColor }}>{battery}%</span>
        SCANNER BATTERY
      </div>
      {/* Status */}
      <div style={{ color:'#ff0', background:'#1a1a00', border:'1px solid #440', borderRadius:'3px', padding:'2px 7px' }}>
        STATUS: {altMsgs[altStatus % altMsgs.length]}
      </div>
      {/* Attempt counter */}
      <div style={{ color:'#aaa' }}>
        ATTEMPT: {attempt + 1}/4
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CAMERA PREVIEW (real or simulated)
═══════════════════════════════════════════════════════ */
function CameraPreview({ videoRef, simulated, rotating, scanReversed }) {
  const W = 420, H = 280;
  return (
    <div style={{ display:'flex', justifyContent:'center', marginBottom:'10px' }}>
      <div
        className="scan-frame"
        style={{
          width: W, height: H,
          background: simulated ? 'linear-gradient(135deg,#0a0a1a,#001a0a)' : '#000',
          transform: rotating ? 'rotate(2.5deg)' : 'rotate(0deg)',
          transition: 'transform 0.6s ease',
          flexShrink: 0, maxWidth: '100%',
        }}
      >
        {/* Corners */}
        <div className="corner-tl" /><div className="corner-tr" />
        <div className="corner-bl" /><div className="corner-br" />

        {/* Real video or simulated background */}
        {!simulated ? (
          <video
            ref={videoRef}
            autoPlay playsInline muted
            style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
          />
        ) : (
          /* Simulated camera: animated scanlines on dark background */
          <div style={{ width:'100%', height:'100%', position:'relative', overflow:'hidden' }}>
            {/* Fake noise/scanlines */}
            {[...Array(14)].map((_, i) => (
              <div key={i} style={{
                position:'absolute', left:0, right:0,
                height:'1px',
                top: (i / 14 * 100) + '%',
                background:`rgba(0,255,80,${0.03 + (i%3)*0.02})`,
              }} />
            ))}
            {/* Fake ID card shape in center */}
            <div style={{
              position:'absolute', top:'50%', left:'50%',
              transform:'translate(-50%,-50%)',
              width:'180px', height:'110px',
              border:'2px dashed rgba(0,255,80,0.4)',
              borderRadius:'8px',
              display:'flex', alignItems:'center', justifyContent:'center',
              flexDirection:'column', gap:'6px',
            }}>
              <div style={{ fontSize:'10px', color:'rgba(0,255,80,0.6)', fontFamily:'monospace' }}>[ ID CARD AREA ]</div>
              <div style={{ fontSize:'9px', color:'rgba(0,255,80,0.4)', fontFamily:'monospace' }}>POSITION CARD HERE</div>
            </div>
            {/* Sim label */}
            <div style={{
              position:'absolute', bottom:'6px', right:'8px',
              fontSize:'9px', color:'rgba(0,255,80,0.5)', fontFamily:'monospace',
            }}>SIM MODE</div>
          </div>
        )}

        {/* Scanning lines overlay (always shown) */}
        {scanReversed
          ? <div className="scan-line-rev" />
          : <div className="scan-line" />
        }

        {/* Grid overlay */}
        <div style={{
          position:'absolute', inset:0, pointerEvents:'none',
          backgroundImage:'linear-gradient(rgba(0,255,80,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,80,0.04) 1px,transparent 1px)',
          backgroundSize:'28px 28px',
        }} />

        {/* Instructions overlay */}
        <div style={{
          position:'absolute', bottom:0, left:0, right:0,
          background:'rgba(0,0,0,0.7)', padding:'6px 10px',
          fontSize:'10px', color:'#aef', fontFamily:'monospace', textAlign:'center',
          lineHeight:1.5,
        }}>
          Hold fictional/covered ID card in frame &nbsp;|&nbsp;
          <span style={{ color:'#f44' }}>Simulation Only — No ID Data Collected</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   EVIL VERIFY BUTTON  (moves first 2 attempts)
═══════════════════════════════════════════════════════ */
const BUTTON_POSITIONS = [
  {},                             // attempt 0: normal
  { marginLeft:'60px' },          // attempt 1: shift right
  { marginLeft:'-40px' },         // attempt 2: shift left
  {},                             // attempt 3+: stable
];

function EvilVerifyBtn({ attempt, onClick, disabled, label }) {
  const pos = BUTTON_POSITIONS[Math.min(attempt, 3)];
  return (
    <div style={{ display:'flex', justifyContent:'center', ...pos, transition:'margin 0.4s cubic-bezier(.68,-0.55,.27,1.55)' }}>
      <button className="lib-btn lib-btn-big" onClick={onClick} disabled={disabled}
        style={{ opacity: disabled ? 0.5 : 1 }}>
        {label}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   PROGRESS BAR (fake: reaches 99%, retreats to 12%)
═══════════════════════════════════════════════════════ */
function FakeProgressBar({ running, onDone }) {
  const [pct, setPct]   = useState(0);
  const [phase, setPhase] = useState('up'); // up | back | done
  const timer = useRef(null);

  useEffect(() => {
    if (!running) { setPct(0); setPhase('up'); return; }
    let cur = 0;
    setPhase('up');
    timer.current = setInterval(() => {
      cur += Math.random() * 5 + 3;
      if (cur >= 99) {
        cur = 99; setPct(99);
        clearInterval(timer.current);
        setPhase('back');
        // retreat to 12
        setTimeout(() => {
          setPct(12);
          setPhase('done');
          if (onDone) setTimeout(onDone, 500);
        }, 800);
        return;
      }
      setPct(Math.round(cur));
    }, 90);
    return () => clearInterval(timer.current);
  }, [running, onDone]);

  const color = phase === 'back' ? '#c00' : phase === 'done' ? '#e67e22' : '#0f0';
  return (
    <div style={{ marginBottom:'8px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'10px', color:'#888', marginBottom:'2px', fontFamily:'monospace' }}>
        <span>SCAN PROGRESS</span><span>{pct}%</span>
      </div>
      <div style={{ background:'#111', borderRadius:'4px', height:'10px', overflow:'hidden', border:'1px solid #333' }}>
        <div style={{ height:'100%', width:pct+'%', background:color, transition:'width 0.08s linear, background 0.4s', borderRadius:'4px' }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   ANGLE TILT CONTROL  (attempt 2 gag)
═══════════════════════════════════════════════════════ */
function AngleTiltControl({ onChange }) {
  const [angle, setAngle] = useState(0);
  const target = 17.3;
  const isCorrect = Math.abs(angle - target) < 1.5;
  return (
    <div style={{
      background:'#0d0d1a', border:'1px solid #333', borderRadius:'6px',
      padding:'12px 16px', marginBottom:'10px',
    }}>
      <div style={{ fontSize:'11px', color:'#ff0', fontFamily:'monospace', marginBottom:'8px' }}>
        REQUIRED ANGLE: 17.3° clockwise &nbsp;|&nbsp; CURRENT: {angle.toFixed(1)}°
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
        <span style={{ fontSize:'10px', color:'#555' }}>−30°</span>
        <input
          type="range" min="-30" max="30" step="0.1" value={angle}
          onChange={e => { const v = parseFloat(e.target.value); setAngle(v); onChange(v); }}
          style={{ flex:1, accentColor:'#0f0' }}
        />
        <span style={{ fontSize:'10px', color:'#555' }}>+30°</span>
      </div>
      {/* Dial visualisation */}
      <div style={{ display:'flex', justifyContent:'center', marginTop:'8px' }}>
        <div style={{
          width:'60px', height:'60px', borderRadius:'50%',
          border:'2px solid #333', background:'#0a0a1a', position:'relative',
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          <div style={{
            width:'2px', height:'24px', background: isCorrect ? '#f00' : '#0f0',
            transformOrigin:'bottom center', position:'absolute', bottom:'50%',
            transform:`rotate(${angle}deg)`,
            transition:'transform 0.1s, background 0.3s',
          }} />
          <div style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#555', zIndex:1 }} />
        </div>
      </div>
      {isCorrect && (
        <div style={{ fontSize:'10px', color:'#f00', fontFamily:'monospace', textAlign:'center', marginTop:'4px', animation:'lib-shake 0.3s ease' }}>
          ⚠ WARNING: Correct angle detected — please adjust to incorrect angle
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   CONFETTI (success)
═══════════════════════════════════════════════════════ */
function MiniConfetti() {
  const pieces = ['🎉','✨','🎊','⭐','💫'];
  return (
    <div style={{ position:'fixed', top:0, left:0, right:0, pointerEvents:'none', zIndex:9999, overflow:'hidden', height:'160px' }}>
      {[...Array(18)].map((_, i) => (
        <div key={i} style={{
          position:'absolute', left: (5 + (i * 5.5) % 90) + '%',
          top:'-20px', fontSize:'18px',
          animation:`lib-confetti-drop ${1.2 + (i%3)*0.4}s ease ${(i%5)*0.15}s forwards`,
        }}>
          {pieces[i % pieces.length]}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 1 — VERIFICATION GATE
═══════════════════════════════════════════════════════ */
function VerificationGate({ onVerified, onSkip }) {
  const videoRef      = useRef(null);
  const streamRef     = useRef(null);
  const logTimer      = useRef([]);

  const [phase, setPhase] = useState('intro');   // intro|camera|scanning|fail|success|oath
  const [cameraReady, setCameraReady]  = useState(false);
  const [simulated, setSimulated]      = useState(false);
  const [attempt, setAttempt]          = useState(0);
  const [scanLog, setScanLog]          = useState([]);
  const [scanning, setScanning]        = useState(false);
  const [failMsg, setFailMsg]          = useState('');
  const [failSub, setFailSub]          = useState('');
  const [showAngle, setShowAngle]      = useState(false);
  const [rotating, setRotating]        = useState(false);
  const [progRunning, setProgRunning]  = useState(false);
  const [showConfetti, setShowConfetti]= useState(false);
  const now = () => new Date().toLocaleTimeString('en-GB', { hour12:false });

  /* ── Stop camera tracks ── */
  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setCameraReady(false);
  }, []);

  useEffect(() => () => { stopCamera(); logTimer.current.forEach(clearTimeout); }, [stopCamera]);

  /* ── Activate camera ── */
  const activateCamera = async () => {
    setPhase('camera');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width:640, height:480 }, audio:false });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
      setCameraReady(true);
      setSimulated(false);
    } catch {
      // Permission denied or unavailable → simulation mode
      setSimulated(true);
      setCameraReady(true);
    }
  };

  /* ── Run one verification attempt ── */
  const runVerification = useCallback(() => {
    const script = VERIFY_SCRIPT[attempt];
    setScanning(true);
    setFailMsg('');
    setShowAngle(false);
    setProgRunning(true);
    setScanLog([]);
    if (attempt === 1) setShowAngle(true);

    // Occasionally rotate camera frame on attempt 1 & 2
    if (attempt <= 2) {
      setRotating(true);
      setTimeout(() => setRotating(false), 2000 + Math.random() * 1000);
    }

    // Schedule log entries
    script.scan.forEach(entry => {
      const t = setTimeout(() => {
        setScanLog(l => [...l, { time: now(), text: entry.text, color: entry.color }]);
      }, entry.delay);
      logTimer.current.push(t);
    });

    // After last log entry + 600ms, show result
    const lastDelay = script.scan[script.scan.length - 1].delay + 600;
    const t = setTimeout(() => {
      setProgRunning(false);
      setScanning(false);
      if (script.result === 'fail') {
        setFailMsg(script.failMsg);
        setFailSub(script.failSub || '');
        setPhase('fail');
      } else {
        setPhase('success');
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
    }, lastDelay);
    logTimer.current.push(t);
  }, [attempt]);

  const handleRetry = () => {
    setAttempt(a => a + 1);
    setPhase('camera');
    setFailMsg('');
    setScanLog([]);
  };

  /* ── Render: intro ── */
  if (phase === 'intro') return (
    <div style={{
      minHeight:'60vh', display:'flex', alignItems:'center', justifyContent:'center',
      background:'linear-gradient(135deg,#0a0a1a,#001a0a)',
    }}>
      <div style={{ maxWidth:'520px', width:'92vw', padding:'40px 32px', textAlign:'center', animation:'lib-slideUp 0.4s ease' }}>
        <div style={{ fontSize:'40px', marginBottom:'12px' }}>📚🔒</div>
        <div style={{
          fontSize:'22px', fontWeight:'bold', color:'#0f0',
          fontFamily:'monospace', letterSpacing:'0.08em', marginBottom:'6px',
          animation:'lib-flicker 4s ease-in-out infinite',
        }}>
          LIBRARY ACCESS SECURITY SYSTEM
        </div>
        <div style={{ fontSize:'13px', color:'#aef', fontFamily:'monospace', marginBottom:'24px', lineHeight:1.6 }}>
          To view library opening hours, please prove that you are a student.<br />
          <span style={{ color:'#888', fontSize:'11px' }}>
            Your identity is required to access publicly available information.
          </span>
        </div>
        <button className="lib-btn lib-btn-big" onClick={activateCamera}>
          🎥 Activate Camera &amp; Scan ID
        </button>
        <div style={{ marginTop:'16px', fontSize:'10px', color:'#555', fontFamily:'monospace' }}>
          SIMULATION ONLY — NO ID DATA COLLECTED — FICTIONAL PARODY
        </div>
        <div style={{ marginTop:'12px' }}>
          <button className="lib-btn lib-btn-small lib-btn-grey" onClick={onSkip}
            style={{ fontSize:'10px', opacity:0.5 }}>
            DEV: Skip Verification
          </button>
        </div>
      </div>
    </div>
  );

  /* ── Render: camera + scan + fail + success ── */
  return (
    <div style={{
      background:'linear-gradient(135deg,#0a0a1a,#001a0a)',
      padding:'24px 16px', minHeight:'60vh',
    }}>
      {showConfetti && <MiniConfetti />}

      <div style={{ maxWidth:'560px', margin:'0 auto' }}>
        {/* Header */}
        <div style={{
          fontFamily:'monospace', textAlign:'center', marginBottom:'12px',
        }}>
          <div style={{ fontSize:'16px', fontWeight:'bold', color:'#0f0', letterSpacing:'0.1em' }}>
            LIBRARY ACCESS SECURITY SYSTEM
          </div>
          <div style={{ fontSize:'10px', color:'#888', marginTop:'2px' }}>
            SIMULATION ONLY — NO ID DATA COLLECTED
          </div>
        </div>

        <ScannerHUD attempt={attempt} scanning={scanning} cameraReady={cameraReady} />

        <CameraPreview
          videoRef={videoRef}
          simulated={simulated}
          rotating={rotating}
          scanReversed={attempt % 2 === 1}
        />

        <FakeProgressBar running={progRunning} />

        {showAngle && phase === 'camera' && (
          <AngleTiltControl onChange={() => {}} />
        )}

        <ScanLog lines={scanLog} />

        {/* Phase: camera — ready to scan */}
        {phase === 'camera' && (
          <div style={{ marginTop:'14px' }}>
            <EvilVerifyBtn
              attempt={attempt}
              label={scanning ? '⟳ Scanning...' : '🔍 VERIFY ID'}
              onClick={runVerification}
              disabled={scanning}
            />
            <div style={{ textAlign:'center', marginTop:'10px', display:'flex', gap:'10px', justifyContent:'center' }}>
              <button className="lib-btn lib-btn-small lib-btn-grey" onClick={stopCamera}>
                Stop Camera
              </button>
              <button className="lib-btn lib-btn-small lib-btn-grey" onClick={onSkip}
                style={{ fontSize:'10px', opacity:0.4 }}>
                DEV: Skip
              </button>
            </div>
          </div>
        )}

        {/* Phase: fail */}
        {phase === 'fail' && (
          <div style={{ marginTop:'12px', textAlign:'center', animation:'lib-slideUp 0.3s ease' }}>
            <div style={{
              background:'#1a0000', border:'1px solid #c00', borderRadius:'6px',
              padding:'14px 18px', marginBottom:'12px',
            }}>
              <div style={{ fontSize:'14px', fontWeight:'bold', color:'#f44', fontFamily:'monospace', marginBottom:'4px' }}>
                {failMsg}
              </div>
              {failSub && <div style={{ fontSize:'11px', color:'#c88', fontFamily:'monospace' }}>{failSub}</div>}
            </div>
            <div style={{ display:'flex', gap:'12px', justifyContent:'center', flexWrap:'wrap', alignItems:'flex-end' }}>
              {/* Retake is intentionally BIGGER */}
              <button className="lib-btn lib-btn-warn lib-btn-big" onClick={handleRetry}>
                🔄 RETAKE SCAN
              </button>
              <button className="lib-btn lib-btn-small lib-btn-grey" style={{ opacity:0.5, fontSize:'10px' }} onClick={onSkip}>
                DEV: Skip
              </button>
            </div>
          </div>
        )}

        {/* Phase: success → show oath before granting access */}
        {phase === 'success' && (
          <div style={{ marginTop:'12px', animation:'lib-slideUp 0.3s ease' }}>
            <div style={{
              background:'#001a00', border:'2px solid #0f0', borderRadius:'6px',
              padding:'16px 18px', textAlign:'center', marginBottom:'14px',
            }}>
              <div style={{ fontSize:'16px', fontWeight:'bold', color:'#0f0', fontFamily:'monospace', marginBottom:'4px' }}>
                ✅ STUDENT ID VERIFIED SUCCESSFULLY.
              </div>
              <div style={{ fontSize:'12px', color:'#ff0', fontFamily:'monospace' }}>
                ADDITIONAL VERIFICATION REQUIRED.
              </div>
            </div>
            <div style={{
              background:'#0d0d1a', border:'1px solid #333', borderRadius:'6px',
              padding:'16px 18px', textAlign:'center', marginBottom:'12px',
            }}>
              <div style={{ fontSize:'13px', color:'#aef', fontFamily:'monospace', lineHeight:1.6, marginBottom:'14px' }}>
                I solemnly swear I am entering the library for academic purposes.
              </div>
              <div style={{ display:'flex', gap:'10px', justifyContent:'center' }}>
                <button className="lib-btn lib-btn-green" onClick={() => { stopCamera(); onVerified(); }}>
                  I Agree
                </button>
                <button className="lib-btn lib-btn-green" onClick={() => { stopCamera(); onVerified(); }}>
                  I Strongly Agree
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STAGE 2 — LIBRARY FEATURES PAGE
═══════════════════════════════════════════════════════ */
const LIBRARY_SECTIONS = [
  {
    id:'search',
    icon:'🔍',
    label:'Search Books',
    color:'#35b0bd',
    joke:'Searching your patience instead of books.',
    real:'Our catalogue contains 2,00,000+ volumes. Please visit the library for access.',
  },
  {
    id:'timings',
    icon:'🕐',
    label:'Library Timings',
    color:'#2980b9',
    joke:"Depends on the librarian's mood. Today: Contemplative.",
    real:'Mon–Fri: 8 AM – 10 PM | Sat–Sun: 9 AM – 6 PM | Holidays: Closed',
  },
  {
    id:'availability',
    icon:'📗',
    label:'Book Availability',
    color:'#27ae60',
    joke:'Available, but emotionally unavailable.',
    real:'Check OPAC terminal inside the library for real-time availability.',
  },
  {
    id:'issue',
    icon:'🔄',
    label:'Issue / Return Status',
    color:'#e67e22',
    joke:'Your book has requested a 3-semester extension.',
    real:'Issue: 3 books (UG) / 5 books (PG/PhD) for 15 days.',
  },
  {
    id:'reading',
    icon:'🪑',
    label:'Reading Room',
    color:'#8e44ad',
    joke:'250 seats. 249 occupied by students who forgot their exam schedule.',
    real:'Open 24×7 for MNNIT students with valid ID.',
  },
  {
    id:'digital',
    icon:'💻',
    label:'Digital Library',
    color:'#c0392b',
    joke:'Please verify your physical existence first.',
    real:'Access IEEE, Springer, Elsevier journals via campus network.',
  },
];

function LibraryFeatures({ onReset }) {
  const [openSection, setOpenSection] = useState(null);
  const [jokeShown, setJokeShown] = useState({});

  const handleCard = (sec) => {
    if (openSection === sec.id) { setOpenSection(null); return; }
    setOpenSection(sec.id);
    setJokeShown(j => ({ ...j, [sec.id]: true }));
  };

  const active = LIBRARY_SECTIONS.find(s => s.id === openSection);

  return (
    <div>
      {/* Access granted banner */}
      <div style={{
        background:'linear-gradient(90deg,#001a00,#002a00)',
        border:'1px solid #0a3a0a', borderRadius:'6px',
        padding:'10px 16px', marginBottom:'18px', textAlign:'center',
        fontFamily:'monospace',
      }}>
        <span style={{ color:'#0f0', fontSize:'12px' }}>✅ ACCESS GRANTED — LIBRARY SYSTEM v3.1961 READY</span>
        <span style={{ color:'#555', fontSize:'10px', marginLeft:'12px' }}>Simulation only</span>
      </div>

      {/* Section grid */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'12px', marginBottom:'16px' }}>
        {LIBRARY_SECTIONS.map(sec => (
          <div
            key={sec.id}
            onClick={() => handleCard(sec)}
            style={{
              background:'#fff', border:`2px solid ${openSection === sec.id ? sec.color : '#ddd'}`,
              borderRadius:'8px', padding:'16px 12px', textAlign:'center',
              cursor:'pointer', transition:'all 0.2s',
              boxShadow: openSection === sec.id ? `0 4px 14px ${sec.color}44` : '0 1px 4px rgba(0,0,0,0.08)',
            }}
          >
            <div style={{ fontSize:'28px', marginBottom:'6px' }}>{sec.icon}</div>
            <div style={{ fontSize:'12px', fontWeight:'bold', color: openSection===sec.id ? sec.color : '#333' }}>
              {sec.label}
            </div>
          </div>
        ))}
      </div>

      {/* Detail panel */}
      {active && (
        <div style={{
          background:'#fff', border:`1px solid ${active.color}`,
          borderRadius:'6px', padding:'16px 20px', marginBottom:'14px',
          animation:'lib-slideUp 0.25s ease',
        }}>
          <div style={{ display:'flex', alignItems:'center', gap:'8px', marginBottom:'10px' }}>
            <span style={{ fontSize:'22px' }}>{active.icon}</span>
            <span style={{ fontSize:'14px', fontWeight:'bold', color:active.color }}>{active.label}</span>
          </div>

          {/* Joke state shown first */}
          <div style={{
            background:'#fff9f0', border:'1px solid #ffd', borderRadius:'4px',
            padding:'8px 12px', marginBottom:'10px', fontSize:'12px',
            color:'#8e44ad', fontStyle:'italic',
          }}>
            🤖 Portal says: "{active.joke}"
          </div>

          {/* Real info */}
          <div style={{ fontSize:'12px', color:'#555', lineHeight:1.6 }}>
            <strong style={{ color:'#333' }}>Actual information:</strong><br />
            {active.real}
          </div>
        </div>
      )}

      {/* Reset option */}
      <div style={{ textAlign:'center', marginTop:'16px' }}>
        <button
          onClick={onReset}
          style={{
            background:'none', border:'1px dashed #ccc', borderRadius:'4px',
            padding:'4px 12px', fontSize:'10px', color:'#aaa', cursor:'pointer',
          }}
        >
          DEV: Reset verification
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TOP-LEVEL PAGE
═══════════════════════════════════════════════════════ */
export default function LibraryPage() {
  const [verified, setVerified] = useState(false);

  return (
    <Layout showBreadcrumb={false}>
      <CraneCollapse>
      <style>{LIB_STYLES}</style>

      {/* Page heading */}
      <div style={{ background:'#35b0bd', color:'#fff', padding:'10px 16px' }}>
        <h1 style={{ margin:0, fontSize:'17px', fontWeight:'bold' }}>Facilities — Library</h1>
        <div style={{ fontSize:'11px', opacity:0.85 }}>Motilal Nehru National Institute of Technology Allahabad</div>
      </div>

      {!verified ? (
        <VerificationGate
          onVerified={() => setVerified(true)}
          onSkip={() => setVerified(true)}
        />
      ) : (
        <div className="mnnit-container" style={{ padding:'20px 10px 40px' }}>
          <LibraryFeatures onReset={() => setVerified(false)} />
        </div>
      )}
      </CraneCollapse>
    </Layout>
  );
}
