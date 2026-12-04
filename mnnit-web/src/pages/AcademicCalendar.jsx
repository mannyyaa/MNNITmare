import React, {
  useState, useEffect, useRef, useCallback, useReducer,
} from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';

/* ═══════════════════════════════════════════════════════════
   CONSTANTS & HELPERS
═══════════════════════════════════════════════════════════ */
const START = { year: 1961, month: 0 };   // January 1961
const TARGET = { year: 2026, month: 11 }; // December 2026

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
];
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const LOADING_MSGS = [
  'Contacting the Academic Section…',
  'Faxing the Senate…',
  'Waiting for signature from Registrar…',
  'Consulting the 1987 Academic Almanac…',
  'Buffering your academic future…',
  'Negotiating with the timetable committee…',
  'Downloading patience…',
  'Rebooting the academic year…',
  'Syncing with the solar calendar…',
  'Verifying your enthusiasm for suffering…',
];

const NEXT_BTN_LABELS = [
  'Next Month →',
  'Next Month →',
  'Next Month →',
  'Previous Month ←',   // label swap (behavior unchanged)
  'Next Month →',
  'Next Month →',
  'Proceed →',
  'Next Month →',
];

function monthDiff(a, b) {
  return (b.year - a.year) * 12 + (b.month - a.month);
}

function addMonths({ year, month }, delta) {
  let m = month + delta;
  let y = year + Math.floor(m / 12);
  m = ((m % 12) + 12) % 12;
  return { year: y, month: m };
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year, month) {
  return new Date(year, month, 1).getDay();
}

function clampToTarget(date) {
  const diff = monthDiff(date, TARGET);
  if (diff < 0) return TARGET;
  return date;
}

/* Accent colours that slowly rotate as chaos increases */
const ACCENT_CYCLE = ['#35b0bd','#e67e22','#8e44ad','#c0392b','#27ae60','#2980b9','#d35400'];

/* ═══════════════════════════════════════════════════════════
   CONFETTI
═══════════════════════════════════════════════════════════ */
function Confetti() {
  const canvasRef = useRef(null);
  const particles = useRef([]);
  const raf = useRef(null);
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    for (let i = 0; i < 160; i++) {
      particles.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        w: Math.random() * 10 + 6,
        h: Math.random() * 6 + 4,
        color: ACCENT_CYCLE[Math.floor(Math.random() * ACCENT_CYCLE.length)],
        rot: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 3 + 2,
        vr: (Math.random() - 0.5) * 0.15,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.current.forEach(p => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > canvas.height) p.y = -20;
      });
      raf.current = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf.current);
  }, [prefersReduced]);

  if (prefersReduced) return null;
  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', inset: 0,
        pointerEvents: 'none', zIndex: 9000,
      }}
    />
  );
}

/* ═══════════════════════════════════════════════════════════
   PROGRESS BAR MODAL  (fake jump)
═══════════════════════════════════════════════════════════ */
function ProgressModal({ onDone }) {
  const [pct, setPct] = useState(0);
  const [msg, setMsg] = useState(LOADING_MSGS[0]);
  const [phase, setPhase] = useState('loading'); // loading | denied
  const timerRef = useRef(null);

  useEffect(() => {
    let cur = 0;
    let msgIdx = 0;

    const tick = () => {
      cur += Math.random() * 4 + 1;
      if (cur >= 99) {
        cur = 99;
        setPct(99);
        clearInterval(timerRef.current);
        // pause at 99%, then deny
        setTimeout(() => setPhase('denied'), 1800);
        return;
      }
      setPct(Math.round(cur));
      if (Math.random() < 0.25) {
        msgIdx = (msgIdx + 1) % LOADING_MSGS.length;
        setMsg(LOADING_MSGS[msgIdx]);
      }
    };
    timerRef.current = setInterval(tick, 120);
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <ModalOverlay>
      {phase === 'loading' ? (
        <div style={{ textAlign: 'center', padding: '30px 24px' }}>
          <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '10px', color: '#35b0bd' }}>
            🏛️ Academic Section Portal
          </div>
          <div style={{ fontSize: '13px', color: '#555', marginBottom: '20px', minHeight: '20px' }}>
            {msg}
          </div>
          {/* Progress bar */}
          <div style={{ background: '#e0e0e0', borderRadius: '8px', height: '18px', overflow: 'hidden', marginBottom: '8px' }}>
            <div style={{
              height: '100%', background: '#35b0bd',
              width: pct + '%', transition: 'width 0.1s linear',
              borderRadius: '8px',
            }} />
          </div>
          <div style={{ fontSize: '12px', color: '#888' }}>{pct}% complete</div>
          <div style={{ fontSize: '11px', color: '#aaa', marginTop: '12px' }}>
            Please do not close this window or the Senate may be displeased.
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '30px 24px' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>🚫</div>
          <div style={{ fontSize: '17px', fontWeight: 'bold', color: '#c00', marginBottom: '10px' }}>
            Permission Denied
          </div>
          <div style={{ fontSize: '13px', color: '#444', marginBottom: '6px' }}>
            Time travel requires Dean approval.
          </div>
          <div style={{ fontSize: '11px', color: '#888', marginBottom: '20px' }}>
            Your application has been forwarded to the committee.<br />
            Expected response: Next academic year.
          </div>
          <button className="cal-btn" onClick={onDone}>
            Fine. I'll do it the hard way.
          </button>
        </div>
      )}
    </ModalOverlay>
  );
}

/* ═══════════════════════════════════════════════════════════
   VERIFICATION MODAL  (every 12 clicks)
═══════════════════════════════════════════════════════════ */
function VerificationModal({ onYes, onNo }) {
  return (
    <ModalOverlay>
      <div style={{ textAlign: 'center', padding: '28px 24px' }}>
        <div style={{ fontSize: '28px', marginBottom: '10px' }}>📋</div>
        <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>
          Academic Journey Checkpoint
        </div>
        <div style={{ fontSize: '13px', color: '#555', marginBottom: '20px', lineHeight: 1.6 }}>
          Are you sure you wish to continue your academic journey?<br />
          <span style={{ fontSize: '11px', color: '#888' }}>
            (This verification is mandatory as per Circular No. AC/42/1987)
          </span>
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button className="cal-btn" onClick={onYes}>
            Yes, I love suffering
          </button>
          <button className="cal-btn cal-btn-danger" onClick={onNo}>
            No, take me back
          </button>
        </div>
      </div>
    </ModalOverlay>
  );
}

/* ═══════════════════════════════════════════════════════════
   EXPRESS TIME TRAVEL MODAL
═══════════════════════════════════════════════════════════ */
function ExpressModal({ onDone }) {
  const [phase, setPhase] = useState('warp');   // warp | captcha | denied | success
  const [captchaVal, setCaptchaVal] = useState('');
  const [captchaErr, setCaptchaErr] = useState('');
  const [warpMsg, setWarpMsg] = useState('Warping through academic history…');
  const raf = useRef(null);

  const warpMsgs = [
    'Warping through academic history…',
    'Passing through the 1990s semester crisis…',
    'Skipping the MNREC to MNNIT transition…',
    'Avoiding the 2003 syllabus revision storm…',
    'Almost through the 2020 online exam vortex…',
    'Surfacing near 2025…',
  ];

  useEffect(() => {
    if (phase !== 'warp') return;
    let i = 0;
    const t = setInterval(() => {
      i++;
      setWarpMsg(warpMsgs[Math.min(i, warpMsgs.length - 1)]);
      if (i >= warpMsgs.length) {
        clearInterval(t);
        setTimeout(() => setPhase('captcha'), 600);
      }
    }, 700);
    return () => clearInterval(t);
  }, [phase]);

  const checkCaptcha = () => {
    const ans = captchaVal.trim();
    if (ans === '2026' || ans.toLowerCase() === 'twenty twenty-six' || ans.toLowerCase() === 'twenty-twenty-six') {
      setPhase('success');
      setTimeout(() => onDone('success'), 1200);
    } else {
      setCaptchaErr('Incorrect. Hint: it rhymes with "twenty twenty-six".');
    }
  };

  return (
    <ModalOverlay>
      {phase === 'warp' && (
        <div style={{ textAlign: 'center', padding: '32px 24px' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px', animation: 'spin 1s linear infinite' }}>🌀</div>
          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#35b0bd', marginBottom: '8px' }}>
            EXPRESS TIME TRAVEL ACTIVE
          </div>
          <div style={{ fontSize: '13px', color: '#555', minHeight: '20px' }}>{warpMsg}</div>
          <div style={{ fontSize: '11px', color: '#aaa', marginTop: '16px' }}>
            Please keep your hands inside the vehicle at all times.
          </div>
        </div>
      )}

      {phase === 'captcha' && (
        <div style={{ textAlign: 'center', padding: '28px 24px' }}>
          <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔐</div>
          <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#333', marginBottom: '6px' }}>
            Final Verification Required
          </div>
          <div style={{ fontSize: '13px', color: '#555', marginBottom: '16px', lineHeight: 1.6 }}>
            Almost there! Please complete the final verification.<br />
            <span style={{ fontSize: '11px', color: '#888' }}>
              (For security. Definitely not because we enjoy this.)
            </span>
          </div>
          <div style={{
            background: '#f5f5f5', border: '2px dashed #35b0bd',
            borderRadius: '8px', padding: '16px 20px', marginBottom: '14px',
            display: 'inline-block',
          }}>
            <div style={{ fontSize: '12px', color: '#888', marginBottom: '6px' }}>
              ACADEMIC CAPTCHA v3.1
            </div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', letterSpacing: '0.08em' }}>
              What comes after <span style={{ color: '#35b0bd' }}>2025</span>?
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '8px' }}>
            <input
              type="text"
              value={captchaVal}
              onChange={e => { setCaptchaVal(e.target.value); setCaptchaErr(''); }}
              onKeyDown={e => e.key === 'Enter' && checkCaptcha()}
              placeholder="Your answer…"
              style={{
                border: '1px solid #ccc', borderRadius: '4px',
                padding: '7px 12px', fontSize: '14px', width: '160px',
                outline: 'none',
              }}
              autoFocus
            />
            <button className="cal-btn" onClick={checkCaptcha}>Submit</button>
          </div>
          {captchaErr && (
            <div style={{ fontSize: '11px', color: '#c00', marginTop: '4px' }}>{captchaErr}</div>
          )}
        </div>
      )}

      {phase === 'success' && (
        <div style={{ textAlign: 'center', padding: '32px 24px' }}>
          <div style={{ fontSize: '40px', marginBottom: '10px' }}>✅</div>
          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#27ae60' }}>
            Verification complete! Arriving…
          </div>
        </div>
      )}
    </ModalOverlay>
  );
}

/* ═══════════════════════════════════════════════════════════
   FINAL BETRAYAL MODAL
═══════════════════════════════════════════════════════════ */
function FinalBetrayalModal({ onDownload, onRestart }) {
  const [phase, setPhase] = useState('congrats');  // congrats | betrayal

  useEffect(() => {
    const t = setTimeout(() => setPhase('betrayal'), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <ModalOverlay zIndex={9100}>
      {phase === 'congrats' && (
        <div style={{ textAlign: 'center', padding: '32px 24px' }}>
          <div style={{ fontSize: '44px', marginBottom: '10px' }}>🎉</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#27ae60', marginBottom: '8px' }}>
            CONGRATULATIONS!
          </div>
          <div style={{ fontSize: '14px', color: '#444' }}>
            You have successfully reached the current academic year.
          </div>
        </div>
      )}

      {phase === 'betrayal' && (
        <div style={{ textAlign: 'center', padding: '28px 24px', maxWidth: '420px' }}>
          <div style={{ fontSize: '36px', marginBottom: '10px' }}>📜</div>
          <div style={{ fontSize: '17px', fontWeight: 'bold', color: '#c00', marginBottom: '10px' }}>
            Unfortunately, the Academic Calendar has been revised.
          </div>
          <div style={{ fontSize: '13px', color: '#555', marginBottom: '8px', lineHeight: 1.6 }}>
            Please check again after the next Senate meeting.
          </div>
          <div style={{ fontSize: '11px', color: '#888', marginBottom: '20px' }}>
            (Expected date of Senate meeting: TBD. It will be notified on the website.
            Please check the website for the notification. This is the website.)
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="cal-btn" onClick={onDownload}>
              📄 Download Academic Calendar
            </button>
            <button className="cal-btn cal-btn-secondary" onClick={onRestart}>
              🔄 Start Over (Please)
            </button>
          </div>
        </div>
      )}
    </ModalOverlay>
  );
}

/* ═══════════════════════════════════════════════════════════
   GENERIC MODAL OVERLAY
═══════════════════════════════════════════════════════════ */
function ModalOverlay({ children, zIndex = 8000 }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex,
    }}>
      <div style={{
        background: '#fff',
        borderRadius: '8px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        minWidth: '320px',
        maxWidth: '480px',
        width: '90vw',
        animation: 'slideUp 0.25s ease',
      }}>
        {children}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   CALENDAR GRID
═══════════════════════════════════════════════════════════ */
function CalendarGrid({ year, month, chaosLevel }) {
  const days = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month);
  const cells = [];

  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const accent = ACCENT_CYCLE[chaosLevel % ACCENT_CYCLE.length];

  // Chaos: randomly vary cell sizes after level 3
  const getSize = (d) => {
    if (chaosLevel < 3 || d === null) return '14px';
    const seed = (d || 0) + chaosLevel;
    const sizes = ['11px','12px','14px','14px','14px','16px','10px'];
    return sizes[seed % sizes.length];
  };

  return (
    <div style={{ width: '100%' }}>
      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', marginBottom: '2px' }}>
        {DAY_NAMES.map(d => (
          <div key={d} style={{
            textAlign: 'center', fontWeight: 'bold', fontSize: '12px',
            padding: '5px 2px', color: '#fff', background: accent,
          }}>{d}</div>
        ))}
      </div>
      {/* Date rows */}
      {Array.from({ length: cells.length / 7 }, (_, row) => (
        <div key={row} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)' }}>
          {cells.slice(row * 7, row * 7 + 7).map((d, ci) => (
            <div key={ci} style={{
              textAlign: 'center',
              padding: '7px 2px',
              fontSize: getSize(d),
              color: d ? '#333' : 'transparent',
              borderBottom: '1px solid #f0f0f0',
              borderRight: ci < 6 ? '1px solid #f0f0f0' : 'none',
              background: d && (ci === 0 || ci === 6) ? '#fff8f8' : '#fff',
              cursor: d ? 'default' : 'default',
              transition: 'font-size 0.3s',
            }}>
              {d || '.'}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   EVIL NEXT BUTTON — moves position every 4 clicks
═══════════════════════════════════════════════════════════ */
function EvilNextButton({ onClick, clickCount, pendingApproval }) {
  // 9 possible positions we cycle through
  const positions = [
    { justifyContent: 'flex-end', marginLeft: '0',   marginRight: '0' },
    { justifyContent: 'center',   marginLeft: '60px', marginRight: '0' },
    { justifyContent: 'flex-start',marginLeft: '0',   marginRight: '0' },
    { justifyContent: 'center',   marginLeft: '0',    marginRight: '80px' },
    { justifyContent: 'flex-end', marginLeft: '0',    marginRight: '40px' },
    { justifyContent: 'center',   marginLeft: '100px',marginRight: '0' },
    { justifyContent: 'flex-start',marginLeft: '50px',marginRight: '0' },
    { justifyContent: 'flex-end', marginLeft: '0',    marginRight: '100px' },
    { justifyContent: 'center',   marginLeft: '0',    marginRight: '0' },
  ];

  const posIdx = Math.floor(clickCount / 4) % positions.length;
  const { justifyContent, marginLeft, marginRight } = positions[posIdx];
  const label = NEXT_BTN_LABELS[clickCount % NEXT_BTN_LABELS.length];

  return (
    <div style={{ display: 'flex', justifyContent, marginLeft, marginRight, transition: 'all 0.4s cubic-bezier(.68,-0.55,.27,1.55)' }}>
      <button
        className="cal-btn"
        onClick={onClick}
        style={{ opacity: pendingApproval ? 0.5 : 1 }}
      >
        {pendingApproval ? '⏳ Academic Committee Approval Pending' : label}
      </button>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════════ */

// Modal type constants
const MODAL = {
  NONE: 'NONE',
  FAKE_JUMP: 'FAKE_JUMP',
  VERIFICATION: 'VERIFICATION',
  EXPRESS: 'EXPRESS',
  FINAL: 'FINAL',
};

const initState = {
  date: { ...START },
  clickCount: 0,       // next-month clicks
  verifyCheckpoint: 0, // last checkpoint at this click count
  modal: MODAL.NONE,
  pendingApproval: false,
  expressUnlocked: false,
  finalReached: false,
  showConfetti: false,
  chaosLevel: 0,       // 0-6, drives visual degradation
  rotation: 0,         // degrees
  devResetVisible: false,
};

function reducer(state, action) {
  switch (action.type) {

    case 'NEXT': {
      const { clickCount } = state;
      const newCount = clickCount + 1;

      // Every 7th click: advance 2 then back 1 = net +1
      // We handle the net advance externally; here track count
      let advance = 1;
      if (newCount % 7 === 0) advance = 1; // net same after +2 -1

      // Every 4th click (but not 7th), show brief approval pending
      const pendingApproval = newCount % 4 === 0 && newCount % 7 !== 0;

      let newDate = addMonths(state.date, advance);
      // Don't overshoot TARGET
      if (monthDiff(newDate, TARGET) < 0) newDate = TARGET;

      const chaosLevel = Math.min(6, Math.floor(newCount / 20));
      const rotation = chaosLevel >= 2 ? (Math.sin(newCount * 0.4) * chaosLevel * 1.2) : 0;

      // Express unlock after 15 clicks
      const expressUnlocked = newCount >= 15;

      // Check if verification needed: every 12 clicks
      const hitVerification =
        Math.floor(newCount / 12) > Math.floor(state.verifyCheckpoint / 12) &&
        state.modal === MODAL.NONE;

      return {
        ...state,
        date: newDate,
        clickCount: newCount,
        verifyCheckpoint: hitVerification ? newCount : state.verifyCheckpoint,
        modal: hitVerification ? MODAL.VERIFICATION : state.modal,
        pendingApproval,
        expressUnlocked,
        chaosLevel,
        rotation,
      };
    }

    case 'PREV':
      return { ...state, date: addMonths(state.date, -1) };

    case 'OPEN_FAKE_JUMP':
      return { ...state, modal: MODAL.FAKE_JUMP };

    case 'FAKE_JUMP_DONE':
      // Send to Jan 1962 instead of 2026
      return { ...state, modal: MODAL.NONE, date: { year: 1962, month: 0 } };

    case 'VERIFY_YES':
      return { ...state, modal: MODAL.NONE };

    case 'VERIFY_NO':
      return { ...state, modal: MODAL.NONE, date: addMonths(state.date, -3) };

    case 'OPEN_EXPRESS':
      return { ...state, modal: MODAL.EXPRESS };

    case 'EXPRESS_SUCCESS':
      return {
        ...state,
        modal: MODAL.FINAL,
        date: TARGET,
        finalReached: true,
        showConfetti: true,
      };

    case 'CLEAR_MODAL':
      return { ...state, modal: MODAL.NONE };

    case 'CHECK_FINAL':
      if (
        state.date.year === TARGET.year &&
        state.date.month === TARGET.month &&
        !state.finalReached
      ) {
        return { ...state, finalReached: true, showConfetti: true, modal: MODAL.FINAL };
      }
      return state;

    case 'OPEN_FINAL':
      return { ...state, modal: MODAL.FINAL };

    case 'STOP_CONFETTI':
      return { ...state, showConfetti: false };

    case 'CLEAR_PENDING':
      return { ...state, pendingApproval: false };

    case 'TOGGLE_DEV':
      return { ...state, devResetVisible: !state.devResetVisible };

    case 'RESET':
      return { ...initState };

    default:
      return state;
  }
}

/* ─── download the fictional calendar ─── */
function downloadFakeCalendar() {
  const content = `MOTILAL NEHRU NATIONAL INSTITUTE OF TECHNOLOGY ALLAHABAD
ACADEMIC CALENDAR 2026–27
(REVISED — FINAL — PROVISIONAL — SUBJECT TO FURTHER REVISION)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

WEEKLY SCHEDULE (APPLICABLE TO ALL DAYS SIMULTANEOUSLY)

Monday      : Academic uncertainty (refer to Tuesday)
Tuesday     : Committee meeting to discuss Monday
Wednesday   : Revised timetable (supersedes all previous timetables)
Thursday    : Revised revision of Wednesday's revision
Friday      : Refer to previous notice
Saturday    : Surprise evaluation (surprise: you weren't told)
Sunday      : Portal under scheduled maintenance

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

KEY DATES

Semester start          : To be announced
Mid-semester break      : Already over (you missed it)
End-semester exams      : Sometime before or after the exams
Result declaration      : When the system is ready
Next revision           : Immediately after this one

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

IMPORTANT NOTICES

1. This calendar supersedes all previous calendars.
2. All previous calendars supersede this one where applicable.
3. In case of conflict, refer to the calendar that creates maximum confusion.
4. For exact dates, please visit the website.
5. This is the website.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

DISCLAIMER

This is a FICTIONAL document created for a UI/UX competition parody.
It is NOT an official academic calendar of MNNIT Allahabad.
The official calendar is available at www.mnnit.ac.in (if the portal is up).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'MNNIT_Academic_Calendar_2026-27_OFFICIAL_FINAL_v3_REVISED.txt';
  a.click();
  URL.revokeObjectURL(url);
}

/* ═══════════════════════════════════════════════════════════
   TOP-LEVEL PAGE
═══════════════════════════════════════════════════════════ */
export default function AcademicCalendar() {
  const [state, dispatch] = useReducer(reducer, initState);
  const pendingTimer = useRef(null);

  const {
    date, clickCount, modal, pendingApproval,
    expressUnlocked, finalReached, showConfetti,
    chaosLevel, rotation, devResetVisible,
  } = state;

  const remaining = monthDiff(date, TARGET);
  const accent = ACCENT_CYCLE[chaosLevel % ACCENT_CYCLE.length];

  /* Auto-clear pendingApproval after 1.4s */
  useEffect(() => {
    if (pendingApproval) {
      pendingTimer.current = setTimeout(() => dispatch({ type: 'CLEAR_PENDING' }), 1400);
    }
    return () => clearTimeout(pendingTimer.current);
  }, [pendingApproval]);

  /* Check if user has manually navigated to December 2026 */
  useEffect(() => {
    if (
      date.year === TARGET.year &&
      date.month === TARGET.month &&
      !finalReached &&
      modal === MODAL.NONE
    ) {
      dispatch({ type: 'CHECK_FINAL' });
    }
  }, [date, finalReached, modal]);

  /* Stop confetti after 6s */
  useEffect(() => {
    if (showConfetti) {
      const t = setTimeout(() => dispatch({ type: 'STOP_CONFETTI' }), 6000);
      return () => clearTimeout(t);
    }
  }, [showConfetti]);

  const handleNext = () => {
    if (pendingApproval || modal !== MODAL.NONE) return;
    dispatch({ type: 'NEXT' });
  };

  const handlePrev = () => {
    if (modal !== MODAL.NONE) return;
    dispatch({ type: 'PREV' });
  };

  /* ── Express: on 7th click advance 2 then back 1 ── */
  // The reducer already handles net +1; we add an extra intermediate
  // flash by doing a quick double dispatch with a small timeout.
  // For simplicity the net result is +1 (spec §3).

  return (
    <Layout showBreadcrumb={false}>
      <CraneCollapse>
      {/* Global keyframe injection */}
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(24px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes bounce-new {
          0%,100% { transform: translateY(0); }
          50%     { transform: translateY(-4px); }
        }
        .cal-btn {
          display: inline-flex; align-items: center; gap: 5px;
          background: ${accent};
          color: #fff;
          border: none;
          border-radius: 4px;
          padding: 8px 18px;
          font-size: 13px;
          cursor: pointer;
          box-shadow: 0 2px 5px rgba(0,0,0,0.18);
          transition: background 0.2s, transform 0.1s;
          white-space: nowrap;
        }
        .cal-btn:hover { filter: brightness(0.9); transform: scale(1.02); }
        .cal-btn:active { transform: scale(0.97); }
        .cal-btn-danger { background: #c00; }
        .cal-btn-secondary { background: #666; }
        .cal-btn-green { background: #27ae60; }
        .cal-btn-express {
          background: linear-gradient(90deg,#27ae60,#35b0bd);
          font-weight: bold;
          font-size: 14px;
          padding: 10px 22px;
          animation: pulse-express 1.5s ease-in-out infinite;
        }
        @keyframes pulse-express {
          0%,100% { box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
          50%     { box-shadow: 0 4px 18px rgba(53,176,189,0.6); }
        }
        .bounce-new {
          display: inline-block;
          background: #c00;
          color: #fff;
          font-size: 9px;
          font-weight: bold;
          padding: 1px 4px;
          border-radius: 2px;
          margin-left: 6px;
          animation: bounce-new 0.9s ease-in-out infinite;
          vertical-align: middle;
        }
      `}</style>

      {/* Confetti layer */}
      {showConfetti && <Confetti />}

      {/* ── Modals ── */}
      {modal === MODAL.FAKE_JUMP && (
        <ProgressModal onDone={() => dispatch({ type: 'FAKE_JUMP_DONE' })} />
      )}
      {modal === MODAL.VERIFICATION && (
        <VerificationModal
          onYes={() => dispatch({ type: 'VERIFY_YES' })}
          onNo={() => dispatch({ type: 'VERIFY_NO' })}
        />
      )}
      {modal === MODAL.EXPRESS && (
        <ExpressModal
          onDone={(result) => {
            if (result === 'success') dispatch({ type: 'EXPRESS_SUCCESS' });
            else dispatch({ type: 'CLEAR_MODAL' });
          }}
        />
      )}
      {modal === MODAL.FINAL && (
        <FinalBetrayalModal
          onDownload={() => { downloadFakeCalendar(); }}
          onRestart={() => dispatch({ type: 'RESET' })}
        />
      )}

      {/* ── Page body ── */}
      <div className="mnnit-container" style={{ padding: '18px 10px 32px' }}>

        {/* Page heading */}
        <div style={{
          background: accent,
          color: '#fff',
          padding: '10px 16px',
          marginBottom: '16px',
          transition: 'background 0.6s',
        }}>
          <h1 style={{ margin: 0, fontSize: '17px', fontWeight: 'bold' }}>
            Academic Calendar — Academic Year 2026–27
          </h1>
          <div style={{ fontSize: '11px', opacity: 0.85, marginTop: '3px' }}>
            Finding your academic future since 1961.
          </div>
        </div>

        {/* Stats row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '10px',
          marginBottom: '14px', fontSize: '12px', color: '#555',
          alignItems: 'center',
        }}>
          <div style={{
            background: '#fff', border: '1px solid #ddd',
            borderRadius: '4px', padding: '5px 12px',
          }}>
            🗓️ <strong>Months travelled:</strong> {clickCount}
          </div>
          {remaining > 0 && (
            <div style={{
              background: '#fff3cd', border: '1px solid #ffc107',
              borderRadius: '4px', padding: '5px 12px', color: '#664d03',
            }}>
              ⏳ Only <strong>{remaining}</strong> month{remaining !== 1 ? 's' : ''} remaining!
            </div>
          )}
          {remaining === 0 && (
            <div style={{
              background: '#d4edda', border: '1px solid #28a745',
              borderRadius: '4px', padding: '5px 12px', color: '#155724',
            }}>
              🎯 You are finally here!
            </div>
          )}

          {/* Dev reset — hidden, triple-click title to reveal */}
          <div
            style={{ marginLeft: 'auto', cursor: 'default', fontSize: '11px', color: '#ccc' }}
            onClick={() => dispatch({ type: 'TOGGLE_DEV' })}
            title="Triple-click to reveal dev options"
          >
            ···
          </div>
          {devResetVisible && (
            <button
              style={{ background: '#333', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 10px', fontSize: '11px', cursor: 'pointer' }}
              onClick={() => dispatch({ type: 'RESET' })}
            >
              DEV: Reset
            </button>
          )}
        </div>

        {/* Action buttons row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px', alignItems: 'center' }}>
          {/* Fake jump button */}
          <button
            className="cal-btn"
            onClick={() => dispatch({ type: 'OPEN_FAKE_JUMP' })}
            style={{ background: accent }}
          >
            🚀 Jump to Current Academic Year
          </button>

          {/* Express Time Travel — only shown after 15 clicks */}
          {expressUnlocked && !finalReached && (
            <button
              className="cal-btn cal-btn-express"
              onClick={() => dispatch({ type: 'OPEN_EXPRESS' })}
            >
              ⚡ EXPRESS TIME TRAVEL — 2026
            </button>
          )}

          {/* If already at target, show final modal trigger */}
          {finalReached && modal === MODAL.NONE && (
            <button
              className="cal-btn"
              style={{ background: '#27ae60' }}
              onClick={() => dispatch({ type: 'OPEN_FINAL' })}
            >
              📄 Download Academic Calendar
            </button>
          )}
        </div>

        {/* ── Calendar card ── */}
        <div style={{
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)',
          transformOrigin: 'center top',
          maxWidth: '560px',
          margin: '0 auto',
        }}>
          <div style={{
            background: '#fff',
            border: '1px solid #ddd',
            borderRadius: '6px',
            overflow: 'hidden',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          }}>
            {/* Month / year header */}
            <div style={{
              background: accent,
              color: '#fff',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'background 0.6s',
            }}>
              <button
                onClick={handlePrev}
                style={{
                  background: 'rgba(255,255,255,0.2)',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '5px 12px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
              >
                ‹ Prev
              </button>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '18px', fontWeight: 'bold', letterSpacing: '0.03em' }}>
                  {MONTH_NAMES[date.month]} {date.year}
                  {chaosLevel >= 1 && (
                    <span className="bounce-new">NEW</span>
                  )}
                </div>
                {pendingApproval && (
                  <div style={{ fontSize: '10px', background: '#fff', color: '#c00', borderRadius: '3px', padding: '1px 6px', marginTop: '3px', display: 'inline-block' }}>
                    ⏳ Academic Committee Approval Pending
                  </div>
                )}
              </div>

              {/* Evil Next Button is below; prev is here for symmetry */}
              <div style={{ width: '80px' }} /> {/* spacer to balance prev btn */}
            </div>

            {/* Calendar grid */}
            <div style={{ padding: '0' }}>
              <CalendarGrid year={date.year} month={date.month} chaosLevel={chaosLevel} />
            </div>

            {/* Footer / next button area */}
            <div style={{ padding: '12px 16px', borderTop: '1px solid #f0f0f0', background: '#fafafa' }}>
              <EvilNextButton
                onClick={handleNext}
                clickCount={clickCount}
                pendingApproval={pendingApproval}
              />
            </div>
          </div>
        </div>

        {/* Fine print */}
        <div style={{ textAlign: 'center', marginTop: '14px', fontSize: '10px', color: '#aaa' }}>
          Academic Year 2026–27 · Dates subject to change without prior notice · Or with prior notice · Or both
        </div>

      </div>
      </CraneCollapse>
    </Layout>
  );
}
