import React, {
  useState, useEffect, useRef, useCallback, useReducer,
} from 'react';
import Layout from '../components/Layout.jsx';

/* ═══════════════════════════════════════════════════════
   SHARED STYLES INJECTED ONCE
═══════════════════════════════════════════════════════ */
const PORTAL_STYLES = `
  @keyframes ap-slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to   { transform: translateY(0);    opacity: 1; }
  }
  @keyframes ap-spin { to { transform: rotate(360deg); } }
  @keyframes ap-shake {
    0%,100% { transform: translateX(0); }
    20%     { transform: translateX(-6px); }
    40%     { transform: translateX(6px); }
    60%     { transform: translateX(-4px); }
    80%     { transform: translateX(4px); }
  }
  @keyframes ap-pulse {
    0%,100% { opacity: 1; }
    50%     { opacity: 0.5; }
  }
  @keyframes ap-countdown {
    from { transform: scale(2.5); opacity: 0; }
    30%  { opacity: 1; }
    to   { transform: scale(0.8); opacity: 0; }
  }
  .ap-btn {
    display: inline-flex; align-items: center; gap: 5px;
    background: #35b0bd; color: #fff;
    border: none; border-radius: 4px;
    padding: 8px 20px; font-size: 13px;
    cursor: pointer; font-family: Arial, sans-serif;
    box-shadow: 0 2px 5px rgba(0,0,0,0.18);
    transition: filter 0.15s, transform 0.1s;
    white-space: nowrap;
  }
  .ap-btn:hover { filter: brightness(0.9); transform: scale(1.02); }
  .ap-btn:active { transform: scale(0.97); }
  .ap-btn-danger { background: #c00 !important; }
  .ap-btn-warn   { background: #e67e22 !important; }
  .ap-btn-green  { background: #27ae60 !important; }
  .ap-btn-grey   { background: #666 !important; }
  .ap-card {
    background: #fff; border: 1px solid #ddd; border-radius: 6px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.08);
    padding: 28px 32px;
    animation: ap-slideUp 0.3s ease;
  }
`;

/* ═══════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════ */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ═══════════════════════════════════════════════════════
   MODAL OVERLAY
═══════════════════════════════════════════════════════ */
function ModalOverlay({ children, zIndex = 8000 }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex,
    }}>
      <div style={{
        background: '#fff', borderRadius: '8px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        minWidth: '300px', maxWidth: '440px', width: '90vw',
        animation: 'ap-slideUp 0.25s ease',
      }}>
        {children}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STEP 1 — SHUFFLING KEYPAD
═══════════════════════════════════════════════════════ */
function ShufflingKeypad({ value, onChange }) {
  const [keys, setKeys] = useState(() => shuffle('0123456789'.split('')));
  const [shakeIdx, setShakeIdx] = useState(null);

  const reshuffle = () => setKeys(k => shuffle(k));

  const handleDigit = (d) => {
    if (value.length >= 8) return;
    onChange(value + d);
    reshuffle();
  };

  const handleBack = () => {
    onChange(value.slice(0, -1));
    reshuffle();
  };

  const handleClear = () => {
    onChange('');
    reshuffle();
  };

  // 3×4 grid: 10 digits + backspace + clear
  const layout = [...keys, 'BACK', 'CLR'];

  return (
    <div>
      {/* Display */}
      <div style={{
        fontFamily: 'monospace', fontSize: '22px', letterSpacing: '0.3em',
        textAlign: 'center', border: '1px solid #ccc', borderRadius: '4px',
        padding: '8px 12px', marginBottom: '10px', background: '#f9f9f9',
        minHeight: '44px',
      }}>
        {'●'.repeat(value.length)}
        <span style={{ opacity: 0.3 }}>{'_'.repeat(Math.max(0, 8 - value.length))}</span>
      </div>
      <div style={{ fontSize: '11px', color: '#888', textAlign: 'center', marginBottom: '8px' }}>
        {value.length}/8 digits entered
        {value.length === 8 && <span style={{ color: '#27ae60', fontWeight: 'bold' }}> ✓ Complete</span>}
      </div>

      {/* Keypad grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
        {layout.map((k, i) => (
          <button
            key={i}
            onMouseEnter={() => setShakeIdx(i)}
            onMouseLeave={() => setShakeIdx(null)}
            onClick={() => {
              if (k === 'BACK') handleBack();
              else if (k === 'CLR') handleClear();
              else handleDigit(k);
            }}
            style={{
              padding: '11px 6px', fontSize: k === 'BACK' || k === 'CLR' ? '11px' : '15px',
              fontWeight: k === 'BACK' || k === 'CLR' ? 'normal' : 'bold',
              border: '1px solid #ccc', borderRadius: '4px', cursor: 'pointer',
              background: k === 'BACK' ? '#fee' : k === 'CLR' ? '#ffeedd' : '#fff',
              color: k === 'BACK' ? '#c00' : k === 'CLR' ? '#e67e22' : '#333',
              animation: shakeIdx === i ? 'ap-shake 0.3s ease' : 'none',
              transition: 'background 0.1s, transform 0.05s',
            }}
          >
            {k === 'BACK' ? '⌫' : k === 'CLR' ? 'C' : k}
          </button>
        ))}
      </div>

      <div style={{ fontSize: '10px', color: '#aaa', textAlign: 'center', marginTop: '8px' }}>
        💡 Hint: Try <strong>12345678</strong> (the keys move but the numbers don't)
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STEP 2 — PASSWORD FIELD
═══════════════════════════════════════════════════════ */
function PasswordField({ value, onChange, attempts }) {
  const [showPass, setShowPass] = useState(false);
  // Swap icon appearance every 3rd toggle — cosmetic only
  const [iconFlipped, setIconFlipped] = useState(false);
  const toggleCount = useRef(0);

  const toggleVis = () => {
    toggleCount.current += 1;
    if (toggleCount.current % 3 === 0) setIconFlipped(f => !f);
    setShowPass(s => !s);
  };

  // Fake strength: MORE characters = WEAKER
  const strength = Math.max(0, 5 - value.length);
  const strengthLabels = ['', 'Critical', 'Weak', 'Okay-ish', 'Decent', 'Strong'];
  const strengthColors = ['', '#c00', '#e67e22', '#f1c40f', '#27ae60', '#27ae60'];

  const fillDemoPassword = () => onChange('demo123');

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #ccc', borderRadius: '4px', overflow: 'hidden', marginBottom: '6px' }}>
        <input
          type={showPass ? 'text' : 'password'}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder="Enter password"
          style={{
            flex: 1, padding: '9px 12px', fontSize: '13px',
            border: 'none', outline: 'none', fontFamily: 'monospace',
          }}
        />
        <button
          onClick={toggleVis}
          title={iconFlipped ? 'You\'ve confused the icon' : 'Toggle visibility'}
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            padding: '0 10px', fontSize: '16px',
            transform: iconFlipped ? 'scaleX(-1)' : 'none',
          }}
        >
          {showPass ? '🙈' : '👁️'}
        </button>
      </div>

      {/* Fake strength meter */}
      {value.length > 0 && (
        <div style={{ marginBottom: '6px' }}>
          <div style={{ display: 'flex', gap: '3px', marginBottom: '2px' }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{
                height: '4px', flex: 1, borderRadius: '2px',
                background: i <= strength ? strengthColors[strength] : '#e0e0e0',
                transition: 'background 0.3s',
              }} />
            ))}
          </div>
          <div style={{ fontSize: '10px', color: strengthColors[strength] || '#aaa' }}>
            {strength === 0 ? 'No strength (perfect)' : strengthLabels[strength]}
            {value.length >= 4 && ' — more characters = more vulnerable'}
          </div>
        </div>
      )}

      {/* Demo hint */}
      <div style={{ fontSize: '10px', color: '#888', marginBottom: '4px' }}>
        Demo password: <code style={{ background: '#f5f5f5', padding: '1px 4px' }}>demo123</code>
      </div>

      {/* After 2 wrong attempts, show autofill */}
      {attempts >= 2 && (
        <button className="ap-btn ap-btn-warn" style={{ fontSize: '11px', padding: '5px 12px', marginTop: '4px' }} onClick={fillDemoPassword}>
          Use Demo Password
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STEP 3 — CAPTCHA
═══════════════════════════════════════════════════════ */
const CAPTCHA_ITEMS = [
  { emoji: '📚', label: 'Books' },
  { emoji: '☕', label: 'Coffee' },
  { emoji: '😴', label: 'Sleep' },
  { emoji: '📝', label: 'Assignments' },
  { emoji: '⏰', label: 'Deadlines' },
  { emoji: '💡', label: 'Motivation' },
  { emoji: '📋', label: 'Exams' },
  { emoji: '🪑', label: 'Attendance' },
  { emoji: '📺', label: 'Procrastination' },
];
// Correct answer: "Motivation" (index 5) — but we also accept Coffee (arguable)
const CORRECT_IDX = 5; // Motivation

function CaptchaStep({ onPass }) {
  const [selected, setSelected] = useState(new Set());
  const [attempts, setAttempts] = useState(0);
  const [error, setError] = useState('');

  const toggle = (i) => {
    setSelected(s => {
      const n = new Set(s);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
    setError('');
  };

  const submit = () => {
    // Only "Motivation" is unambiguously correct
    if (selected.has(CORRECT_IDX) && selected.size === 1) {
      onPass();
      return;
    }
    // Coffee is debatable — still fail but softer message
    if (selected.has(5) && selected.size > 1) {
      setError('Too many squares selected. Academic motivation cannot coexist with other items.');
    } else if (selected.has(1)) {
      setError('Coffee is a coping mechanism, not motivation. Please reconsider.');
    } else {
      setError('Incorrect. The committee disagrees with your definition of motivation.');
    }
    setAttempts(a => a + 1);
  };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '20px', marginBottom: '6px' }}>🤖</div>
      <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '4px' }}>
        Prove that you are academically alive.
      </div>
      <div style={{ fontSize: '12px', color: '#555', marginBottom: '14px', lineHeight: 1.5 }}>
        Select <strong>all squares containing academic motivation.</strong>
        <br /><span style={{ fontSize: '10px', color: '#aaa' }}>(The committee has strong opinions about this.)</span>
      </div>

      {/* 3×3 grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px', maxWidth: '300px', margin: '0 auto 14px' }}>
        {CAPTCHA_ITEMS.map((item, i) => (
          <button
            key={i}
            onClick={() => toggle(i)}
            style={{
              padding: '12px 6px',
              border: selected.has(i) ? '2px solid #35b0bd' : '1px solid #ccc',
              borderRadius: '6px',
              background: selected.has(i) ? '#e8f9fb' : '#fff',
              cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
              transition: 'all 0.15s',
              // Chaos: randomly misalign labels after 1 attempt
              transform: attempts > 0 && i % 3 === 1 ? 'rotate(1.5deg)' : 'none',
            }}
          >
            <span style={{ fontSize: '24px' }}>{item.emoji}</span>
            <span style={{ fontSize: '10px', color: '#555' }}>{item.label}</span>
          </button>
        ))}
      </div>

      {error && (
        <div style={{ color: '#c00', fontSize: '12px', marginBottom: '10px', animation: 'ap-shake 0.3s ease' }}>
          {error}
        </div>
      )}

      <button className="ap-btn" onClick={submit} style={{ marginBottom: '8px' }}>
        I am not a robot
      </button>

      {attempts >= 2 && (
        <div style={{ marginTop: '10px' }}>
          <button className="ap-btn ap-btn-warn" style={{ fontSize: '12px' }} onClick={onPass}>
            I am a student. Please believe me.
          </button>
        </div>
      )}

      <div style={{ fontSize: '10px', color: '#aaa', marginTop: '8px' }}>
        Attempt {attempts + 1} of ∞
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STEP 4 — EMOTIONAL READINESS DIALOGS
═══════════════════════════════════════════════════════ */
const DIALOGS = [
  {
    q: 'Are you emotionally prepared to view your CGPA?',
    opts: ['Yes', 'Absolutely Not'],
  },
  {
    q: 'Have you informed your parents?',
    opts: ['Unfortunately', 'Not Yet'],
  },
  {
    q: 'Do you accept full responsibility for your academic decisions?',
    opts: ['I Accept', 'Blame the Wi-Fi'],
  },
  {
    q: 'Final confirmation: Are you sure you want to know?',
    opts: ['Reveal My Fate', 'Return to Ignorance'],
  },
];

function EmotionalDialogs({ onComplete }) {
  const [step, setStep] = useState(0);

  if (step >= DIALOGS.length) return null;

  const d = DIALOGS[step];

  return (
    <ModalOverlay>
      <div style={{ padding: '28px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '28px', marginBottom: '10px' }}>
          {['😰', '😬', '🤔', '😱'][step]}
        </div>
        <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '20px', lineHeight: 1.5 }}>
          {d.q}
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            className="ap-btn"
            onClick={() => {
              if (step + 1 >= DIALOGS.length) onComplete();
              else setStep(s => s + 1);
            }}
          >
            {d.opts[0]}
          </button>
          <button
            className="ap-btn ap-btn-grey"
            onClick={() => {
              // "Negative" answer still advances — no escape
              if (step + 1 >= DIALOGS.length) onComplete();
              else setStep(s => s + 1);
            }}
          >
            {d.opts[1]}
          </button>
        </div>
        <div style={{ fontSize: '10px', color: '#aaa', marginTop: '12px' }}>
          Step {step + 1} of {DIALOGS.length} — All answers lead to the same place.
        </div>
      </div>
    </ModalOverlay>
  );
}

/* ═══════════════════════════════════════════════════════
   STEP 5 — FAKE LOADING BAR
═══════════════════════════════════════════════════════ */
const LOAD_MSGS = [
  [0,  'Retrieving academic records...'],
  [20, 'Consulting the examination department...'],
  [40, "Calculating your parents' expectations..."],
  [60, 'Reconsidering your life choices...'],
  [80, 'Processing academic trauma...'],
  [99, 'Almost there...'],
];

function FakeLoader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [msg, setMsg] = useState(LOAD_MSGS[0][1]);
  const [phase, setPhase] = useState('up'); // up | pause | back | final
  const timerRef = useRef(null);

  useEffect(() => {
    // Phase: up to 99 in ~6s
    let cur = 0;
    const up = () => {
      cur += Math.random() * 3.5 + 1.5;
      if (cur >= 99) {
        cur = 99;
        setPct(99);
        setMsg('Almost there...');
        clearInterval(timerRef.current);
        // pause at 99 for 2s, then retreat
        setTimeout(() => {
          setPhase('back');
          let back = 99;
          timerRef.current = setInterval(() => {
            back -= 2.5;
            if (back <= 72) {
              back = 72;
              clearInterval(timerRef.current);
              setPct(72);
              setMsg('Oops. Your CGPA escaped.');
              setPhase('escaped');
              // then complete after 1.8s
              setTimeout(() => { setPhase('final'); onDone(); }, 1800);
              return;
            }
            setPct(Math.round(back));
          }, 80);
        }, 1900);
        return;
      }
      setPct(Math.round(cur));
      // Update message
      const m = [...LOAD_MSGS].reverse().find(([t]) => cur >= t);
      if (m) setMsg(m[1]);
    };
    timerRef.current = setInterval(up, 130);
    return () => clearInterval(timerRef.current);
  }, [onDone]);

  const barColor = phase === 'escaped' ? '#c00' : phase === 'back' ? '#e67e22' : '#35b0bd';

  return (
    <div style={{ textAlign: 'center', padding: '32px 24px' }}>
      <div style={{ fontSize: '36px', marginBottom: '12px', animation: 'ap-spin 1.2s linear infinite' }}>⚙️</div>
      <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '20px' }}>
        Loading Academic Records
      </div>
      <div style={{ background: '#e0e0e0', borderRadius: '8px', height: '20px', overflow: 'hidden', marginBottom: '8px' }}>
        <div style={{
          height: '100%', width: pct + '%', background: barColor,
          transition: 'width 0.1s linear, background 0.4s',
          borderRadius: '8px', position: 'relative',
        }}>
          {pct > 10 && (
            <span style={{ position: 'absolute', right: '6px', top: '2px', fontSize: '11px', color: '#fff', fontWeight: 'bold' }}>
              {pct}%
            </span>
          )}
        </div>
      </div>
      <div style={{
        fontSize: '13px', color: phase === 'escaped' ? '#c00' : '#555',
        minHeight: '20px', fontWeight: phase === 'escaped' ? 'bold' : 'normal',
        animation: phase === 'escaped' ? 'ap-pulse 0.8s ease infinite' : 'none',
      }}>
        {msg}
      </div>
      {phase === 'escaped' && (
        <div style={{ fontSize: '11px', color: '#888', marginTop: '8px' }}>
          Attempting recovery... please hold.
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   STEP 6 — RESULTS PAGE
═══════════════════════════════════════════════════════ */
function ResultsPage({ onReset }) {
  const [revealed, setRevealed] = useState(false);    // clicked "REVEAL"
  const [countdown, setCountdown] = useState(null);   // 3,2,1,null
  const [blurred, setBlurred] = useState(false);      // blur after reveal
  const [popupVisible, setPopupVisible] = useState(false);
  const [chaos, setChaos] = useState(0);
  const timerRef = useRef(null);

  const startReveal = () => {
    if (revealed) return;
    setCountdown(3);
    setChaos(c => Math.min(c + 1, 4));
    let n = 3;
    timerRef.current = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        clearInterval(timerRef.current);
        setCountdown(null);
        setRevealed(true);
        // blur after 1.2s, show popup
        setTimeout(() => {
          setBlurred(true);
          setPopupVisible(true);
          setChaos(c => Math.min(c + 2, 5));
        }, 1200);
      } else {
        setCountdown(n);
      }
    }, 900);
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  const downloadGradeCard = () => {
    const content = `
MNNITmare — Academic Performance Report
════════════════════════════════════════

Student Name   : Demo Student
Reg. Number    : 12345678
Semester       : 4
Academic Year  : 2026–27

────────────────────────────────────────
CGPA           : Classified
────────────────────────────────────────

Academic Status  : Surviving
Attendance       : Spiritually Present
Assignment Status: Perpetually Pending
Result           : Under Emotional Review
Mental Health    : Negotiating

────────────────────────────────────────
REMARKS

Your academic performance has been received,
processed, and placed under emotional review.
The committee has feelings about it.

────────────────────────────────────────
DISCLAIMER

This is an UNOFFICIAL competition parody document.
It is NOT an official grade card of MNNIT Allahabad.
The official portal is at: https://www.mnnit.ac.in

════════════════════════════════════════
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MNNITmare_Grade_Card_Demo_Student_2026-27.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Chaos styles
  const headingRotate = chaos >= 2 ? `rotate(${chaos * -1.2}deg)` : 'none';
  const tableSkew = chaos >= 3 ? `skewX(${chaos * 0.5}deg)` : 'none';

  return (
    <div>
      {/* Chaos popup */}
      {popupVisible && (
        <ModalOverlay>
          <div style={{ padding: '28px 24px', textAlign: 'center' }}>
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>📊</div>
            <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#c00', marginBottom: '8px' }}>
              Result Withheld
            </div>
            <div style={{ fontSize: '13px', color: '#555', marginBottom: '16px', lineHeight: 1.6 }}>
              Due to <em>excessive curiosity</em>.
              <br />Your CGPA is currently under emotional review.
              <br /><span style={{ fontSize: '11px', color: '#888' }}>
                (The numbers are fine. The committee has concerns.)
              </span>
            </div>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="ap-btn ap-btn-green" onClick={downloadGradeCard}>
                📄 Download Grade Card
              </button>
              <button className="ap-btn ap-btn-grey" onClick={() => { setPopupVisible(false); onReset(); }}>
                🔄 Start Over
              </button>
            </div>
          </div>
        </ModalOverlay>
      )}

      {/* Countdown overlay */}
      {countdown !== null && (
        <div style={{
          position: 'fixed', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none', zIndex: 7000,
          background: 'rgba(0,0,0,0.3)',
        }}>
          <div style={{
            fontSize: '120px', fontWeight: '900', color: '#35b0bd',
            textShadow: '0 4px 20px rgba(0,0,0,0.5)',
            animation: 'ap-countdown 0.85s ease forwards',
          }}>
            {countdown}
          </div>
        </div>
      )}

      {/* Results card */}
      <div className="ap-card" style={{ maxWidth: '560px', margin: '0 auto' }}>
        <div style={{ transform: headingRotate, transition: 'transform 0.4s', marginBottom: '16px' }}>
          <div style={{ background: '#35b0bd', color: '#fff', padding: '10px 14px', borderRadius: '4px 4px 0 0', marginBottom: '0' }}>
            <div style={{ fontSize: '15px', fontWeight: 'bold' }}>📊 Academic Results Dashboard</div>
            <div style={{ fontSize: '11px', opacity: 0.8 }}>Unofficial Competition Parody — Fictional Data Only</div>
          </div>
        </div>

        {/* Student info table */}
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px', marginBottom: '16px', transform: tableSkew, transition: 'transform 0.4s' }}>
          {[
            ['Student Name', 'Demo Student'],
            ['Registration No.', '12345678'],
            ['Semester', '4'],
            ['Academic Year', '2026–27'],
            ['Department', 'Definitely Engineering'],
          ].map(([k, v], i) => (
            <tr key={i} style={{ background: i % 2 ? '#f9f9f9' : '#fff', borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '7px 12px', fontWeight: 'bold', color: '#555', width: '45%' }}>{k}</td>
              <td style={{ padding: '7px 12px', color: '#333' }}>{v}</td>
            </tr>
          ))}
        </table>

        {/* CGPA box */}
        <div style={{
          border: '2px solid #35b0bd', borderRadius: '6px',
          padding: '20px', textAlign: 'center', marginBottom: '16px',
          background: '#f0fbfc',
        }}>
          <div style={{ fontSize: '12px', color: '#888', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Cumulative Grade Point Average
          </div>
          <div style={{
            fontSize: '52px', fontWeight: '900', color: '#35b0bd',
            filter: revealed && blurred ? 'blur(8px)' : 'none',
            transition: 'filter 0.5s',
            userSelect: 'none',
            letterSpacing: '0.05em',
          }}>
            {revealed ? '8.7' : '***'}
          </div>
          {blurred && (
            <div style={{ fontSize: '12px', color: '#c00', marginTop: '6px', fontWeight: 'bold' }}>
              Your CGPA is currently under emotional review.
            </div>
          )}
        </div>

        {/* Reveal button or already revealed */}
        {!revealed ? (
          <button
            className="ap-btn"
            onClick={startReveal}
            style={{ width: '100%', justifyContent: 'center', fontSize: '15px', padding: '12px' }}
          >
            👁️ REVEAL MY CGPA
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button className="ap-btn ap-btn-green" onClick={downloadGradeCard} style={{ flex: 1, justifyContent: 'center' }}>
              📄 Download Grade Card
            </button>
            <button className="ap-btn ap-btn-grey" onClick={onReset} style={{ flex: 1, justifyContent: 'center' }}>
              🔄 Reset Portal
            </button>
          </div>
        )}

        <div style={{ fontSize: '10px', color: '#bbb', textAlign: 'center', marginTop: '10px' }}>
          Results are subject to revision, emotional processing, and committee meetings.
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   TOP-LEVEL PORTAL STATE MACHINE
═══════════════════════════════════════════════════════ */
const STAGE = {
  LOGIN:     'LOGIN',
  CAPTCHA:   'CAPTCHA',
  EMOTIONAL: 'EMOTIONAL',
  LOADING:   'LOADING',
  RESULTS:   'RESULTS',
};

const DEMO_REG = '12345678';
const DEMO_PASS = 'demo123';

export default function AcademicPortal() {
  const [stage, setStage] = useState(STAGE.LOGIN);
  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [wrongAttempts, setWrongAttempts] = useState(0);
  // chaos level increases per stage
  const [chaos, setChaos] = useState(0);

  const reset = () => {
    setStage(STAGE.LOGIN);
    setRegNo(''); setPassword('');
    setLoginError(''); setWrongAttempts(0);
    setChaos(0);
  };

  const handleLogin = () => {
    if (regNo.length < 8) {
      setLoginError('Error: Your identity is insufficiently numerical.');
      return;
    }
    if (regNo !== DEMO_REG || password !== DEMO_PASS) {
      setWrongAttempts(a => a + 1);
      setLoginError('Incorrect password. Have you considered remembering it?');
      return;
    }
    setLoginError('');
    setChaos(1);
    setStage(STAGE.CAPTCHA);
  };

  // Progressive chaos: label misalignment & rotation
  const labelShift = chaos >= 2 ? `${chaos * 2}px` : '0';
  const cardRotate = chaos >= 3 ? `rotate(${Math.sin(chaos) * 1.5}deg)` : 'none';

  return (
    <Layout showBreadcrumb={false}>
      <style>{PORTAL_STYLES}</style>

      <div className="mnnit-container" style={{ padding: '20px 10px 40px' }}>
        {/* Page heading */}
        <div style={{ background: '#35b0bd', color: '#fff', padding: '10px 16px', marginBottom: '20px', borderRadius: '4px' }}>
          <h1 style={{ margin: 0, fontSize: '17px', fontWeight: 'bold' }}>
            Student Academic Portal
          </h1>
          <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '2px' }}>
            Your grades. Our entertainment.
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          background: '#fff3cd', border: '1px solid #ffc107',
          borderRadius: '4px', padding: '8px 14px', marginBottom: '20px',
          fontSize: '11px', color: '#664d03',
        }}>
          ⚠️ <strong>Unofficial competition parody</strong> — use demo credentials only.
          No real data is collected or transmitted.
          Demo credentials: Reg. No. <strong>12345678</strong> / Password: <strong>demo123</strong>
        </div>

        {/* ── STAGE: LOGIN ── */}
        {stage === STAGE.LOGIN && (
          <div style={{ transform: cardRotate, transition: 'transform 0.4s', display: 'flex', justifyContent: 'center' }}>
            <div className="ap-card" style={{ width: '100%', maxWidth: '480px' }}>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '20px', textAlign: 'center' }}>
                🔐 Student Login
              </div>

              {/* Registration number */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block', fontSize: '12px', fontWeight: 'bold',
                  color: '#555', marginBottom: '6px',
                  marginLeft: labelShift, transition: 'margin 0.3s',
                }}>
                  Registration Number (8 digits)
                </label>
                <ShufflingKeypad value={regNo} onChange={setRegNo} />
              </div>

              {/* Password */}
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block', fontSize: '12px', fontWeight: 'bold',
                  color: '#555', marginBottom: '6px',
                  marginRight: chaos >= 1 ? labelShift : '0',
                  transition: 'margin 0.3s',
                }}>
                  Password
                </label>
                <PasswordField
                  value={password}
                  onChange={setPassword}
                  attempts={wrongAttempts}
                />
              </div>

              {loginError && (
                <div style={{
                  color: '#c00', fontSize: chaos >= 2 ? '11px' : '13px',
                  marginBottom: '12px', animation: 'ap-shake 0.3s ease',
                  transition: 'font-size 0.3s',
                }}>
                  {loginError}
                </div>
              )}

              <button
                className="ap-btn"
                onClick={handleLogin}
                style={{ width: '100%', justifyContent: 'center', fontSize: '14px', padding: '11px' }}
              >
                Login to Portal
              </button>
            </div>
          </div>
        )}

        {/* ── STAGE: CAPTCHA ── */}
        {stage === STAGE.CAPTCHA && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="ap-card" style={{ width: '100%', maxWidth: '420px' }}>
              <CaptchaStep onPass={() => { setChaos(2); setStage(STAGE.EMOTIONAL); }} />
            </div>
          </div>
        )}

        {/* ── STAGE: EMOTIONAL DIALOGS ── */}
        {stage === STAGE.EMOTIONAL && (
          <EmotionalDialogs onComplete={() => { setChaos(3); setStage(STAGE.LOADING); }} />
        )}

        {/* ── STAGE: LOADING ── */}
        {stage === STAGE.LOADING && (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="ap-card" style={{ width: '100%', maxWidth: '420px' }}>
              <FakeLoader onDone={() => { setChaos(4); setStage(STAGE.RESULTS); }} />
            </div>
          </div>
        )}

        {/* ── STAGE: RESULTS ── */}
        {stage === STAGE.RESULTS && (
          <ResultsPage onReset={reset} />
        )}

        {/* Developer reset */}
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            onClick={reset}
            style={{
              background: 'none', border: '1px dashed #ccc', borderRadius: '4px',
              padding: '4px 12px', fontSize: '10px', color: '#aaa', cursor: 'pointer',
            }}
          >
            DEV: Reset Portal
          </button>
        </div>
      </div>
    </Layout>
  );
}
