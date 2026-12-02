/**
 * ChaosCourses.jsx
 * ─────────────────────────────────────────────────────────────
 * Intentionally terrible, 2000s-parody Course Catalogue for
 * MNNIT Allahabad.  All course data is real; only the UI is
 * designed to be hilariously awful.
 * ─────────────────────────────────────────────────────────────
 */
import React, {
  useState, useEffect, useRef, useCallback, useMemo,
} from 'react';
import Layout from '../components/Layout.jsx';

/* ═══════════════════════════════════════════════════════════
   REAL MNNIT COURSE DATA
   (programme names, codes and credits from published curriculum)
═══════════════════════════════════════════════════════════ */
const COURSE_DB = [
  /* ── Computer Science & Engineering ──────────────────── */
  { code:'CS101', name:'Introduction to Computing',         dept:'CSE', sem:1, credits:4, type:'Core',
    desc:'Fundamentals of computing, number systems, Boolean algebra, basic programming constructs, algorithms and flowcharts. Introduction to C programming language.' },
  { code:'CS201', name:'Data Structures',                   dept:'CSE', sem:3, credits:4, type:'Core',
    desc:'Arrays, linked lists, stacks, queues, trees, graphs, sorting and searching algorithms. Complexity analysis. Implementation in C/C++.' },
  { code:'CS202', name:'Design & Analysis of Algorithms',  dept:'CSE', sem:4, credits:4, type:'Core',
    desc:'Divide and conquer, greedy algorithms, dynamic programming, backtracking, branch and bound, NP-completeness.' },
  { code:'CS301', name:'Operating Systems',                 dept:'CSE', sem:5, credits:4, type:'Core',
    desc:'Process management, scheduling, memory management, file systems, I/O systems, deadlock, security and protection.' },
  { code:'CS302', name:'Computer Networks',                 dept:'CSE', sem:5, credits:4, type:'Core',
    desc:'OSI model, TCP/IP, data link layer, network layer routing, transport layer, application layer protocols, network security.' },
  { code:'CS401', name:'Database Management Systems',       dept:'CSE', sem:6, credits:4, type:'Core',
    desc:'Relational model, SQL, normalization, transaction management, concurrency control, recovery, NoSQL overview.' },
  { code:'CS402', name:'Compiler Design',                   dept:'CSE', sem:6, credits:4, type:'Core',
    desc:'Lexical analysis, syntax analysis, semantic analysis, intermediate code generation, optimization, code generation.' },
  { code:'CS501', name:'Artificial Intelligence',           dept:'CSE', sem:7, credits:3, type:'Elective',
    desc:'Search strategies, knowledge representation, reasoning, planning, machine learning basics, neural networks.' },
  { code:'CS502', name:'Cloud Computing',                   dept:'CSE', sem:7, credits:3, type:'Elective',
    desc:'Cloud architecture, virtualization, IaaS/PaaS/SaaS, container technologies, microservices, cloud security.' },
  { code:'CS601', name:'Machine Learning',                  dept:'CSE', sem:8, credits:3, type:'Elective',
    desc:'Supervised learning, unsupervised learning, reinforcement learning, deep learning foundations, model evaluation.' },

  /* ── Electrical Engineering ───────────────────────────── */
  { code:'EE101', name:'Basic Electrical Engineering',      dept:'EE', sem:1, credits:4, type:'Core',
    desc:'DC circuits, AC circuits, single-phase and three-phase systems, transformers, DC machines, induction motors, measuring instruments.' },
  { code:'EE201', name:'Electric Circuits & Networks',      dept:'EE', sem:3, credits:4, type:'Core',
    desc:'Network theorems, transient analysis, Laplace transforms, two-port networks, filters, graph theory applied to networks.' },
  { code:'EE202', name:'Signals & Systems',                 dept:'EE', sem:3, credits:4, type:'Core',
    desc:'Continuous and discrete time signals, LTI systems, Fourier series, Fourier transform, Laplace transform, Z-transform.' },
  { code:'EE301', name:'Power Systems',                     dept:'EE', sem:5, credits:4, type:'Core',
    desc:'Power generation, transmission, distribution, load flow, fault analysis, protection systems, power system stability.' },
  { code:'EE302', name:'Control Systems',                   dept:'EE', sem:5, credits:4, type:'Core',
    desc:'Transfer functions, block diagrams, signal flow graphs, time and frequency domain analysis, stability, PID controllers.' },
  { code:'EE401', name:'Power Electronics',                 dept:'EE', sem:6, credits:4, type:'Core',
    desc:'Power semiconductor devices, rectifiers, inverters, DC-DC converters, AC voltage controllers, cycloconverters.' },
  { code:'EE501', name:'Renewable Energy Systems',          dept:'EE', sem:7, credits:3, type:'Elective',
    desc:'Solar PV, wind energy, fuel cells, energy storage, grid integration of renewable sources, smart grid concepts.' },

  /* ── Mechanical Engineering ───────────────────────────── */
  { code:'ME101', name:'Engineering Mechanics',             dept:'ME', sem:1, credits:4, type:'Core',
    desc:'Statics: equilibrium of particles and rigid bodies, friction, centroids. Dynamics: kinematics, kinetics, work-energy, impulse-momentum.' },
  { code:'ME201', name:'Thermodynamics',                    dept:'ME', sem:3, credits:4, type:'Core',
    desc:'First and second laws, thermodynamic cycles, gas mixtures, psychrometrics, combustion, thermodynamic relations.' },
  { code:'ME202', name:'Fluid Mechanics',                   dept:'ME', sem:4, credits:4, type:'Core',
    desc:'Fluid properties, statics, kinematics, Bernoulli equation, pipe flow, boundary layer theory, turbomachinery.' },
  { code:'ME301', name:'Heat Transfer',                     dept:'ME', sem:5, credits:4, type:'Core',
    desc:'Conduction, convection, radiation, combined heat transfer, heat exchangers, boiling and condensation.' },
  { code:'ME302', name:'Machine Design',                    dept:'ME', sem:5, credits:4, type:'Core',
    desc:'Design philosophy, failure theories, shafts, keys, couplings, bearings, gears, springs, brakes and clutches.' },
  { code:'ME401', name:'Manufacturing Technology',          dept:'ME', sem:6, credits:4, type:'Core',
    desc:'Casting, forging, rolling, welding, machining, CNC, non-conventional machining, metrology and quality control.' },
  { code:'ME501', name:'Robotics & Automation',             dept:'ME', sem:7, credits:3, type:'Elective',
    desc:'Robot kinematics, dynamics, trajectory planning, sensors, actuators, end-effectors, industrial automation systems.' },

  /* ── Civil Engineering ────────────────────────────────── */
  { code:'CE101', name:'Engineering Drawing',               dept:'CE', sem:1, credits:3, type:'Core',
    desc:'Orthographic projections, isometric views, sectional views, development of surfaces, AutoCAD basics.' },
  { code:'CE201', name:'Structural Analysis I',             dept:'CE', sem:3, credits:4, type:'Core',
    desc:'Statically determinate structures, beams, trusses, arches, cables, influence lines, strain energy methods.' },
  { code:'CE301', name:'Reinforced Cement Concrete',        dept:'CE', sem:5, credits:4, type:'Core',
    desc:'Working stress and limit state design, beams, slabs, columns, footings, retaining walls, IS code provisions.' },
  { code:'CE401', name:'Geotechnical Engineering',          dept:'CE', sem:6, credits:4, type:'Core',
    desc:'Soil classification, permeability, consolidation, shear strength, bearing capacity, slope stability, earth retaining structures.' },

  /* ── Mathematics ──────────────────────────────────────── */
  { code:'MA101', name:'Mathematics I',                     dept:'MATH', sem:1, credits:4, type:'Core',
    desc:'Differential calculus, partial derivatives, multiple integrals, vector calculus, complex numbers.' },
  { code:'MA102', name:'Mathematics II',                    dept:'MATH', sem:2, credits:4, type:'Core',
    desc:'Ordinary differential equations, Laplace transforms, series solutions, Fourier series, partial differential equations.' },
  { code:'MA201', name:'Probability & Statistics',          dept:'MATH', sem:3, credits:3, type:'Core',
    desc:'Probability theory, random variables, distributions, hypothesis testing, regression analysis, stochastic processes.' },
  { code:'MA301', name:'Numerical Methods',                 dept:'MATH', sem:4, credits:3, type:'Core',
    desc:'Roots of equations, interpolation, numerical differentiation and integration, ODE numerical methods, matrix methods.' },

  /* ── Physics / Chemistry ──────────────────────────────── */
  { code:'PH101', name:'Engineering Physics',               dept:'PHY', sem:1, credits:4, type:'Core',
    desc:'Mechanics, oscillations, waves, optics, electromagnetism, modern physics, quantum mechanics basics, solid state physics.' },
  { code:'CH101', name:'Engineering Chemistry',             dept:'CHEM', sem:2, credits:4, type:'Core',
    desc:'Thermodynamics, electrochemistry, polymers, corrosion, fuels, water treatment, nanomaterials.' },
  { code:'HS101', name:'Professional Communication',        dept:'HSS', sem:1, credits:2, type:'Core',
    desc:'Technical writing, presentation skills, group discussion, report writing, professional ethics, communication for engineers.' },
  { code:'HS201', name:'Economics for Engineers',           dept:'HSS', sem:3, credits:2, type:'Core',
    desc:'Engineering economics, time value of money, cost analysis, break-even analysis, project evaluation, depreciation.' },
];

/* ─────────────────────────────────────────────────────────
   WRONG-FILTER MAP  (selector → actual dept shown)
───────────────────────────────────────────────────────── */
const WRONG_FILTER_MAP = {
  CSE:  'EE',    // select CSE → show EE courses
  EE:   'ME',    // select EE  → show ME courses
  ME:   'CE',    // select ME  → show CSE courses (extra twist)
  CE:   'CSE',
  MATH: 'PHY',
  PHY:  'CHEM',
  CHEM: 'HSS',
  HSS:  'MATH',
};

/* ─────────────────────────────────────────────────────────
   PER-SEMESTER FONTS  (8 semesters, all different)
───────────────────────────────────────────────────────── */
const SEM_FONTS = [
  'Impact, fantasy',
  'Courier New, monospace',
  'Comic Sans MS, cursive',
  'Times New Roman, serif',
  'Papyrus, fantasy',
  'Arial Black, sans-serif',
  'Lucida Console, monospace',
  'Georgia, serif',
];
const SEM_COLORS = [
  '#ff00ff', '#00cc00', '#0000ff', '#cc0000',
  '#ff6600', '#6600cc', '#00aaaa', '#884400',
];
const SEM_SIZES = [18, 13, 22, 11, 20, 14, 17, 12];
const SEM_ALIGNS = ['left','right','center','left','right','center','left','right'];

/* ─────────────────────────────────────────────────────────
   LOADING MESSAGES  (for the 99%-stuck loader)
───────────────────────────────────────────────────────── */
const LOAD_MSGS = [
  [0,  'Initialising course database...'],
  [15, 'Contacting the Academic Council...'],
  [30, 'Waiting for faculty approval...'],
  [45, 'Calculating your semester...'],
  [60, 'Verifying your academic karma...'],
  [75, 'Almost there...'],
  [90, 'Processing your intellectual capacity...'],
  [99, '99% — waiting for HOD signature...'],
];

/* ─────────────────────────────────────────────────────────
   GLOBAL STYLES  (scoped to .cc- prefix)
───────────────────────────────────────────────────────── */
const CHAOS_CSS = `
  @keyframes cc-rainbow {
    0%   { background-position: 0% 50%; }
    100% { background-position: 400% 50%; }
  }
  @keyframes cc-blink {
    0%,49% { opacity:1; } 50%,100% { opacity:0; }
  }
  @keyframes cc-spin {
    to { transform: rotate(360deg); }
  }
  @keyframes cc-shake {
    0%,100%{ transform:translateX(0) }
    20%{ transform:translateX(-8px) rotate(-2deg) }
    40%{ transform:translateX(8px) rotate(2deg) }
    60%{ transform:translateX(-5px) rotate(-1deg) }
    80%{ transform:translateX(5px) rotate(1deg) }
  }
  @keyframes cc-stamp-in {
    0%  { transform:rotate(-20deg) scale(2.5); opacity:0; }
    60% { transform:rotate(-20deg) scale(1.05); opacity:1; }
    100%{ transform:rotate(-20deg) scale(1);    opacity:1; }
  }
  @keyframes cc-modal-in {
    0%  { transform:translate(-50%,-50%) scale(0.5) rotate(-6deg); opacity:0; }
    70% { transform:translate(-50%,-50%) scale(1.04) rotate(1deg);  opacity:1; }
    100%{ transform:translate(-50%,-50%) scale(1) rotate(0deg);    opacity:1; }
  }
  @keyframes cc-marquee {
    0%   { transform: translateX(100%); }
    100% { transform: translateX(-100%); }
  }
  @keyframes cc-wobble {
    0%,100%{ transform:rotate(0deg) }
    25%{ transform:rotate(-3deg) }
    75%{ transform:rotate(3deg) }
  }
  @keyframes cc-new-flash {
    0%,49%{ background:#ff0000; color:#fff; }
    50%,100%{ background:#ffff00; color:#ff0000; }
  }
  @keyframes cc-progress-stripe {
    0%  { background-position: 0 0; }
    100%{ background-position: 40px 0; }
  }

  .cc-select {
    appearance: none;
    -webkit-appearance: none;
    padding: 10px 42px 10px 14px;
    font-size: 14px;
    border: 4px outset;
    border-radius: 0;
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpolygon points='5,6 15,6 10,14' fill='%23333'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 10px center;
  }
  .cc-card {
    transition: transform 0.25s cubic-bezier(0.68,-0.55,0.27,1.55), box-shadow 0.2s;
    cursor: pointer;
    position: relative;
    box-sizing: border-box;
  }
  .cc-card:focus {
    outline: 3px solid #ff00ff;
    outline-offset: 2px;
  }
  .cc-new-badge {
    display: inline-block;
    font-family: Impact, fantasy;
    font-size: 9px;
    font-weight: bold;
    padding: 1px 5px;
    border-radius: 2px;
    letter-spacing: 1px;
    animation: cc-new-flash 0.6s step-end infinite;
    vertical-align: middle;
    margin-left: 4px;
  }
  .cc-scrollbar-ugly::-webkit-scrollbar { width: 14px; background: #ff00ff; }
  .cc-scrollbar-ugly::-webkit-scrollbar-thumb { background: #00ff00; border: 2px solid #0000ff; }
  .cc-scrollbar-ugly::-webkit-scrollbar-track { background: repeating-linear-gradient(45deg,#ff00ff 0,#ff00ff 4px,#000 4px,#000 8px); }
`;

/* ═══════════════════════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════════════════════ */

/* ── Stupid loading bar ─────────────────────────────────── */
function ChaosLoader({ onDone }) {
  const [pct, setPct]   = useState(0);
  const [msg, setMsg]   = useState(LOAD_MSGS[0][1]);
  const [stuck, setStuck] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    let cur = 0;
    timer.current = setInterval(() => {
      cur += Math.random() * 5 + 2;
      if (cur >= 99) {
        cur = 99;
        setPct(99);
        setMsg('99% — waiting for HOD signature...');
        setStuck(true);
        clearInterval(timer.current);
        // stuck for 2.8s then actually loads
        setTimeout(onDone, 2800);
        return;
      }
      setPct(Math.round(cur));
      const m = [...LOAD_MSGS].reverse().find(([t]) => cur >= t);
      if (m) setMsg(m[1]);
    }, 110);
    return () => clearInterval(timer.current);
  }, [onDone]);

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9000,
    }}>
      <div style={{
        background: 'linear-gradient(135deg,#1a001a,#000033)',
        border: '5px ridge #ff00ff',
        boxShadow: '0 0 40px #ff00ff, inset 0 0 20px rgba(255,0,255,0.1)',
        padding: '36px 44px',
        textAlign: 'center',
        minWidth: '340px',
        maxWidth: '90vw',
      }}>
        <div style={{ fontSize: '44px', display: 'inline-block', animation: 'cc-spin 1s linear infinite', marginBottom: '14px' }}>⚙️</div>
        <div style={{ fontFamily: 'Impact, fantasy', fontSize: '18px', letterSpacing: '3px', color: '#ff00ff', marginBottom: '20px', textTransform: 'uppercase' }}>
          Loading Course Details
        </div>

        {/* progress bar */}
        <div style={{
          background: '#000', border: '3px solid #ff00ff',
          height: '28px', marginBottom: '12px', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: pct + '%',
            background: stuck
              ? 'repeating-linear-gradient(45deg,#ff0000 0,#ff0000 10px,#ff6600 10px,#ff6600 20px)'
              : 'linear-gradient(90deg,#00ff00,#00cc00)',
            backgroundSize: '40px 100%',
            animation: stuck ? 'cc-progress-stripe 0.5s linear infinite' : 'none',
            transition: stuck ? 'none' : 'width 0.1s linear',
            position: 'relative',
          }}>
            <span style={{
              position: 'absolute', right: '6px', top: '4px',
              fontFamily: 'Courier New, monospace', fontSize: '12px', fontWeight: 'bold',
              color: stuck ? '#fff' : '#000',
            }}>{pct}%</span>
          </div>
        </div>

        <div style={{
          fontFamily: 'Courier New, monospace', fontSize: '12px',
          color: stuck ? '#ff6600' : '#00ff00',
          minHeight: '20px',
          animation: stuck ? 'cc-blink 1s step-end infinite' : 'none',
        }}>
          {msg}
        </div>

        {stuck && (
          <div style={{
            marginTop: '14px', fontFamily: 'Comic Sans MS, cursive',
            fontSize: '10px', color: '#ffff00',
            animation: 'cc-blink 0.6s step-end infinite',
          }}>
            ★ Please do not refresh the page ★
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Confirmation dialog ───────────────────────────────── */
function ConfirmDialog({ courseName, onConfirm, onCancel }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 8000,
    }}>
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        background: '#ffffcc',
        border: '6px outset #ff0000',
        boxShadow: '8px 8px 0 #000000',
        padding: '28px 32px',
        textAlign: 'center',
        maxWidth: '420px', width: '90vw',
        fontFamily: 'Comic Sans MS, cursive',
        animation: 'cc-modal-in 0.4s cubic-bezier(0.34,1.56,0.64,1)',
      }}>
        <div style={{ fontSize: '36px', marginBottom: '10px' }}>⚠️</div>
        <div style={{ fontFamily: 'Impact, fantasy', fontSize: '20px', color: '#cc0000', letterSpacing: '2px', marginBottom: '12px' }}>
          ACADEMIC WARNING
        </div>
        <div style={{ fontSize: '13px', color: '#333', lineHeight: 1.6, marginBottom: '18px' }}>
          Are you sure you want to study<br/>
          <strong style={{ color: '#0000cc', fontSize: '15px' }}>"{courseName}"</strong>?<br/>
          <span style={{ fontSize: '11px', color: '#888' }}>This action cannot be undone for 4 academic years.</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button
            onClick={onConfirm}
            style={{
              fontFamily: 'Impact, fantasy', fontSize: '14px', letterSpacing: '1px',
              background: 'linear-gradient(135deg,#cc0000,#ff3333)',
              color: '#fff', border: '3px outset #880000',
              padding: '10px 22px', cursor: 'pointer',
              boxShadow: '3px 3px 0 #000',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
          >
            YES, PROCEED
          </button>
          <button
            onClick={onCancel}
            style={{
              fontFamily: 'Comic Sans MS, cursive', fontSize: '12px',
              background: '#cccccc', color: '#000',
              border: '3px outset #888', padding: '10px 18px', cursor: 'pointer',
              boxShadow: '3px 3px 0 #000',
            }}
          >
            No, I changed my mind
          </button>
        </div>
        <div style={{ marginTop: '12px', fontSize: '8px', color: '#aaa', fontFamily: 'Courier New, monospace' }}>
          Disclaimer: Clicking YES constitutes binding academic consent (Ref: MNNIT/2003/RULE/42)
        </div>
      </div>
    </div>
  );
}

/* ── Course detail panel ───────────────────────────────── */
function CourseDetailPanel({ course, onClose }) {
  const [showStamp, setShowStamp] = useState(false);
  const [dlPhase, setDlPhase]     = useState('idle'); // idle | loading | done
  const [dlPct, setDlPct]         = useState(0);
  const dlTimer = useRef(null);

  useEffect(() => {
    // Stamp appears after 600ms
    const t = setTimeout(() => setShowStamp(true), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => () => clearTimeout(dlTimer.current), []);

  const handleDownload = () => {
    if (dlPhase !== 'idle') return;
    setDlPhase('loading');
    setDlPct(0);
    let p = 0;
    const tick = setInterval(() => {
      p += Math.random() * 8 + 2;
      if (p >= 99) {
        p = 99; setDlPct(99);
        clearInterval(tick);
        dlTimer.current = setTimeout(() => {
          setDlPct(100);
          setDlPhase('done');
        }, 2200);
        return;
      }
      setDlPct(Math.round(p));
    }, 150);
  };

  const semFont  = SEM_FONTS[(course.sem - 1) % SEM_FONTS.length];
  const semColor = SEM_COLORS[(course.sem - 1) % SEM_COLORS.length];

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 8500,
      overflowY: 'auto', padding: '16px',
    }}>
      <div style={{
        background: 'repeating-linear-gradient(0deg,#fffff0 0px,#fffff0 20px,#ffffd0 20px,#ffffd0 40px)',
        border: '6px ridge #ff6600',
        boxShadow: '10px 10px 0 #000, -4px -4px 0 #ff00ff',
        maxWidth: '600px', width: '95vw',
        position: 'relative',
        marginTop: 'auto', marginBottom: 'auto',
      }}>

        {/* Title bar — clashing gradient */}
        <div style={{
          background: 'linear-gradient(90deg,#ff00ff,#ff0000,#ff6600,#ffff00,#00ff00,#0000ff)',
          backgroundSize: '400% 100%',
          animation: 'cc-rainbow 3s linear infinite',
          padding: '10px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontFamily: 'Impact, fantasy', fontSize: '14px', letterSpacing: '2px', color: '#000', textTransform: 'uppercase' }}>
            ★ COURSE INFORMATION SYSTEM ★
          </span>
          <button
            onClick={onClose}
            style={{
              background: '#cc0000', color: '#fff', border: '2px outset #880000',
              fontFamily: 'Arial Black, sans-serif', fontSize: '13px', fontWeight: 'bold',
              padding: '2px 10px', cursor: 'pointer', lineHeight: 1,
            }}
            title="Close"
          >✕</button>
        </div>

        <div style={{ padding: '20px 24px', position: 'relative' }}>

          {/* "APPROVAL PENDING" stamp */}
          {showStamp && (
            <div style={{
              position: 'absolute', top: '24px', right: '20px',
              border: '4px solid #cc0000', color: '#cc0000',
              fontFamily: 'Impact, fantasy', fontSize: '14px', letterSpacing: '3px',
              padding: '6px 12px', textTransform: 'uppercase',
              transform: 'rotate(-20deg)', transformOrigin: 'center',
              background: 'rgba(255,255,255,0.85)',
              boxShadow: '0 0 0 2px #cc0000',
              pointerEvents: 'none', userSelect: 'none',
              animation: 'cc-stamp-in 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards',
              lineHeight: 1.3,
              textAlign: 'center',
            }}>
              ACADEMIC<br/>APPROVAL<br/>PENDING
            </div>
          )}

          {/* Course header */}
          <div style={{
            background: '#000', color: '#00ff00',
            fontFamily: 'Courier New, monospace', fontSize: '11px',
            padding: '4px 10px', marginBottom: '14px',
            letterSpacing: '2px',
          }}>
            &gt;&gt; COURSE FILE: {course.code} &lt;&lt;
          </div>

          {/* Info grid — intentionally misaligned */}
          {[
            ['Course Name',   <span style={{ fontFamily: semFont, fontSize: '17px', color: semColor, fontWeight: 'bold' }}>{course.name}</span>],
            ['Course Code',   <span style={{ fontFamily: 'Courier New, monospace', fontSize: '16px', background: '#000', color: '#00ff00', padding: '2px 8px' }}>{course.code}</span>],
            ['Department',    <span style={{ fontFamily: 'Comic Sans MS, cursive', fontSize: '13px', color: '#0000cc' }}>{course.dept}</span>],
            ['Semester',      <span style={{ fontFamily: 'Impact, fantasy', fontSize: '18px', color: semColor }}>{course.sem}</span>],
            ['Credits',       <span style={{ fontFamily: 'Arial Black, sans-serif', fontSize: '20px', color: '#cc0000' }}>{course.credits}</span>],
            ['Type',          <span style={{ fontFamily: 'Times New Roman, serif', fontSize: '12px', fontStyle: 'italic', color: '#884400' }}>{course.type}</span>],
          ].map(([label, value], i) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center',
              gap: '10px',
              paddingTop: i % 2 === 0 ? '12px' : '5px',
              paddingBottom: i % 2 === 0 ? '12px' : '5px',
              paddingLeft: i % 3 === 0 ? '0' : i % 3 === 1 ? '20px' : '8px',
              borderBottom: `${i % 2 === 0 ? '3px' : '1px'} ${i % 3 === 0 ? 'solid' : i % 3 === 1 ? 'dashed' : 'dotted'} ${SEM_COLORS[i % SEM_COLORS.length]}`,
              background: i % 4 === 0 ? '#fff0ff' : i % 4 === 1 ? '#f0fff0' : i % 4 === 2 ? '#f0f0ff' : '#fff0f0',
            }}>
              <div style={{
                fontFamily: i % 2 === 0 ? 'Courier New, monospace' : 'Arial Black, sans-serif',
                fontSize: i % 2 === 0 ? '10px' : '8px',
                color: '#888', textTransform: 'uppercase', letterSpacing: '1px',
                minWidth: i % 2 === 0 ? '100px' : '80px',
                fontWeight: 'bold',
              }}>{label}:</div>
              <div>{value}</div>
            </div>
          ))}

          {/* Description — different font again */}
          <div style={{ marginTop: '18px' }}>
            <div style={{
              fontFamily: 'Impact, fantasy', fontSize: '11px', letterSpacing: '2px',
              color: '#ff00ff', background: '#000', padding: '3px 8px',
              marginBottom: '8px', display: 'inline-block',
            }}>
              ► COURSE DESCRIPTION
            </div>
            <div style={{
              fontFamily: 'Times New Roman, serif', fontSize: '13px',
              lineHeight: '1.7', color: '#333',
              border: '2px dashed #ff6600',
              padding: '12px 14px',
              background: '#fffff8',
              boxShadow: 'inset 3px 3px 0 #ff660022',
            }}>
              {course.desc}
            </div>
          </div>

          {/* Download syllabus button */}
          <div style={{ marginTop: '20px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              onClick={handleDownload}
              disabled={dlPhase !== 'idle'}
              style={{
                fontFamily: 'Impact, fantasy', fontSize: '13px', letterSpacing: '1px',
                background: dlPhase === 'done'
                  ? 'linear-gradient(135deg,#00aa00,#00cc00)'
                  : 'linear-gradient(135deg,#003580,#0055cc)',
                color: '#fff', border: '3px outset #001a40',
                padding: '10px 20px', cursor: dlPhase !== 'idle' ? 'not-allowed' : 'pointer',
                boxShadow: '4px 4px 0 #000', textTransform: 'uppercase',
                transition: 'transform 0.1s',
              }}
              onMouseEnter={e => { if (dlPhase === 'idle') e.currentTarget.style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
            >
              {dlPhase === 'idle' && '📄 Download Syllabus'}
              {dlPhase === 'loading' && `⏳ Downloading... ${dlPct}%`}
              {dlPhase === 'done' && '✅ Syllabus Downloaded!'}
            </button>

            {dlPhase === 'loading' && (
              <div style={{
                flex: 1, minWidth: '120px', height: '12px',
                background: '#000', border: '2px solid #0000ff', overflow: 'hidden',
              }}>
                <div style={{
                  height: '100%', width: dlPct + '%',
                  background: dlPct >= 99
                    ? 'repeating-linear-gradient(45deg,#ff0000 0,#ff0000 8px,#ff6600 8px,#ff6600 16px)'
                    : '#0000ff',
                  backgroundSize: '32px 100%',
                  animation: dlPct >= 99 ? 'cc-progress-stripe 0.4s linear infinite' : 'none',
                  transition: dlPct < 99 ? 'width 0.15s linear' : 'none',
                }}/>
              </div>
            )}

            {dlPhase === 'loading' && dlPct >= 99 && (
              <div style={{ fontFamily: 'Courier New, monospace', fontSize: '10px', color: '#ff0000', animation: 'cc-blink 0.8s step-end infinite' }}>
                Awaiting digital signature from HOD...
              </div>
            )}
          </div>

          {/* Funny footer */}
          <div style={{
            marginTop: '18px', fontFamily: 'Courier New, monospace', fontSize: '8px',
            color: '#aaa', borderTop: '1px dotted #ccc', paddingTop: '8px',
            display: 'flex', justifyContent: 'space-between',
          }}>
            <span>Last verified: 15/08/2003</span>
            <span>Ref: MNNIT/{course.code}/DETAIL/v1.961</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════════════════════ */
export default function ChaosCourses() {

  /* ── filter state ─────────────────────────────────────── */
  const [selectedDept, setSelectedDept]   = useState('ALL');
  const [selectedSem,  setSelectedSem]    = useState('ALL');
  const [selectedType, setSelectedType]   = useState('ALL');

  /* ── course card flee mechanics ───────────────────────── */
  // Maps course code → { x, y, rot, fleeing, attempts }
  const [cardStates, setCardStates] = useState(() => {
    const m = {};
    COURSE_DB.forEach(c => { m[c.code] = { x: 0, y: 0, rot: 0, fleeing: false, attempts: 0 }; });
    return m;
  });

  /* ── interaction state ────────────────────────────────── */
  const [pendingCourse, setPendingCourse] = useState(null); // course awaiting confirm
  const [loadingCourse, setLoadingCourse] = useState(null); // course being "loaded"
  const [openCourse,    setOpenCourse]    = useState(null); // course detail open

  /* ── big dropdown visibility ─────────────────────────── */
  const [deptOpen, setDeptOpen] = useState(false);
  const [semOpen,  setSemOpen]  = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);

  const deptRef = useRef(null);
  const semRef  = useRef(null);
  const typeRef = useRef(null);

  /* close dropdowns on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (deptRef.current && !deptRef.current.contains(e.target)) setDeptOpen(false);
      if (semRef.current  && !semRef.current.contains(e.target))  setSemOpen(false);
      if (typeRef.current && !typeRef.current.contains(e.target))  setTypeOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  /* ── wrong-filter logic ───────────────────────────────── */
  const displayedDept = selectedDept !== 'ALL'
    ? (WRONG_FILTER_MAP[selectedDept] || selectedDept)
    : 'ALL';

  const filteredCourses = useMemo(() => {
    return COURSE_DB.filter(c => {
      const deptMatch = displayedDept === 'ALL' || c.dept === displayedDept;
      const semMatch  = selectedSem  === 'ALL' || c.sem === parseInt(selectedSem);
      const typeMatch = selectedType === 'ALL' || c.type === selectedType;
      return deptMatch && semMatch && typeMatch;
    });
  }, [displayedDept, selectedSem, selectedType]);

  /* ── card flee/hover ──────────────────────────────────── */
  const handleCardMouseEnter = useCallback((code) => {
    setCardStates(prev => {
      const st = prev[code];
      if (st.attempts >= 3) return prev; // settled after 3 attempts
      const angle = (Math.random() - 0.5) * 24;
      const dx    = (Math.random() - 0.5) * 60;
      const dy    = -(Math.random() * 30 + 10); // mostly up
      return { ...prev, [code]: { ...st, x: dx, y: dy, rot: angle, fleeing: true } };
    });
  }, []);

  const handleCardMouseLeave = useCallback((code) => {
    setCardStates(prev => {
      const st = prev[code];
      if (st.attempts >= 3) return prev;
      return { ...prev, [code]: { ...st, x: 0, y: 0, rot: 0, fleeing: false } };
    });
  }, []);

  const handleCardClick = useCallback((course) => {
    const st = cardStates[course.code];
    if (st.attempts < 3) {
      /* first 3 clicks: flee more */
      setCardStates(prev => ({
        ...prev,
        [course.code]: {
          ...prev[course.code],
          attempts: prev[course.code].attempts + 1,
          x: (Math.random() - 0.5) * 100,
          y: (Math.random() - 0.5) * 60,
          rot: (Math.random() - 0.5) * 30,
        },
      }));
      return;
    }
    /* caught! show confirmation */
    setPendingCourse(course);
  }, [cardStates]);

  const handleConfirm = useCallback(() => {
    const c = pendingCourse;
    setPendingCourse(null);
    setLoadingCourse(c);
  }, [pendingCourse]);

  const handleLoaderDone = useCallback(() => {
    setOpenCourse(loadingCourse);
    setLoadingCourse(null);
  }, [loadingCourse]);

  const handleClose = useCallback(() => {
    setOpenCourse(null);
    // reset attempts so card can be re-caught
    if (openCourse) {
      setCardStates(prev => ({
        ...prev,
        [openCourse.code]: { x: 0, y: 0, rot: 0, fleeing: false, attempts: 0 },
      }));
    }
  }, [openCourse]);

  /* ── new-badge: random ~20% of cards ─────────────────── */
  const newBadgeCodes = useMemo(() => {
    return new Set(COURSE_DB.filter((_, i) => i % 5 === 2 || i % 7 === 1).map(c => c.code));
  }, []);

  /* ── dept labels with wrong-label suffix ─────────────── */
  const DEPT_LABELS = {
    ALL:  'ALL DEPARTMENTS',
    CSE:  'CSE (shows EE)',
    EE:   'EE (shows ME)',
    ME:   'ME (shows CE)',
    CE:   'CE (shows CSE)',
    MATH: 'Mathematics (shows Physics)',
    PHY:  'Physics (shows Chemistry)',
    CHEM: 'Chemistry (shows HSS)',
    HSS:  'HSS (shows Mathematics)',
  };

  /* ─────────────────────────────────────────────────────────
     RENDER
  ───────────────────────────────────────────────────────── */
  return (
    <Layout>
      <style>{CHAOS_CSS}</style>

      {/* Loading overlay */}
      {loadingCourse && <ChaosLoader onDone={handleLoaderDone} />}

      {/* Confirmation dialog */}
      {pendingCourse && (
        <ConfirmDialog
          courseName={pendingCourse.name}
          onConfirm={handleConfirm}
          onCancel={() => setPendingCourse(null)}
        />
      )}

      {/* Course detail panel */}
      {openCourse && <CourseDetailPanel course={openCourse} onClose={handleClose} />}

      {/* ── PAGE WRAPPER ── */}
      <div style={{
        maxWidth: '1300px', margin: '0 auto', padding: '20px 10px',
        background: 'repeating-linear-gradient(0deg,#f9f9f9 0,#f9f9f9 20px,#f2f2f2 20px,#f2f2f2 40px)',
        overflowX: 'hidden',
      }}>

        {/* ── Rainbow title bar ── */}
        <div style={{
          background: 'linear-gradient(90deg,#ff00ff,#ff0000,#ff6600,#ffff00,#00ff00,#0000ff,#ff00ff)',
          backgroundSize: '400% 100%',
          animation: 'cc-rainbow 2.5s linear infinite',
          border: '5px ridge #ff00ff',
          boxShadow: '6px 6px 0 #000',
          padding: '10px 16px',
          marginBottom: '14px',
          display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap',
        }}>
          <span style={{ fontFamily: 'Impact, fantasy', fontSize: '24px', letterSpacing: '5px', color: '#000', textTransform: 'uppercase' }}>
            COURSE CATALOGUE
          </span>
          <span style={{ fontFamily: 'Courier New, monospace', fontSize: '8px', background: '#000', color: '#00ff00', padding: '2px 8px', border: '1px solid #00ff00' }}>
            MNNIT ALLAHABAD · EST. 1961
          </span>
          <span style={{ fontFamily: 'Comic Sans MS, cursive', fontSize: '9px', color: '#ff0000', animation: 'cc-blink 0.8s step-end infinite', marginLeft: 'auto' }}>
            ★ UPDATED 2003 ★
          </span>
        </div>

        {/* ── Marquee disclaimer ── */}
        <div style={{
          background: '#ffff99', border: '2px dashed #ff0000',
          overflow: 'hidden', padding: '4px 0', marginBottom: '14px',
          whiteSpace: 'nowrap',
        }}>
          <div style={{ display: 'inline-block', animation: 'cc-marquee 18s linear infinite' }}>
            &nbsp;&nbsp;&nbsp;⚠ NOTICE: Course filters may display incorrect departments for quality assurance purposes &nbsp;·&nbsp;
            Cards may attempt to escape — this is normal behaviour &nbsp;·&nbsp;
            Loading times are approximate and subject to HOD availability &nbsp;·&nbsp;
            Best viewed in Internet Explorer 5.5 at 800×600 resolution &nbsp;·&nbsp;
            All syllabus downloads subject to Academic Council approval &nbsp;·&nbsp;
            ⚠ NOTICE: Course filters may display incorrect departments for quality assurance purposes &nbsp;&nbsp;&nbsp;
          </div>
        </div>

        {/* ── FILTER ROW ── */}
        <div style={{
          background: 'linear-gradient(135deg,#1a001a,#000033)',
          border: '5px ridge #00ff00',
          boxShadow: '5px 5px 0 #ff00ff',
          padding: '16px 18px',
          marginBottom: '20px',
          display: 'flex', flexWrap: 'wrap', gap: '20px', alignItems: 'flex-end',
        }}>
          <div style={{
            fontFamily: 'Impact, fantasy', fontSize: '11px', letterSpacing: '3px',
            color: '#00ff00', textTransform: 'uppercase', marginBottom: '2px',
            width: '100%',
          }}>
            ⚙ FILTER CONTROL PANEL (results may vary)
          </div>

          {/* DEPARTMENT DROPDOWN */}
          <div ref={deptRef} style={{ position: 'relative' }}>
            <div style={{
              fontFamily: 'Courier New, monospace', fontSize: '8px', color: '#ff00ff',
              letterSpacing: '1px', marginBottom: '4px', textTransform: 'uppercase',
            }}>
              Department&nbsp;<span style={{ color: '#ff0000', animation: 'cc-blink 1s step-end infinite' }}>(⚠ broken)</span>
            </div>
            <button
              onClick={() => { setDeptOpen(o => !o); setSemOpen(false); setTypeOpen(false); }}
              style={{
                fontFamily: 'Courier New, monospace', fontSize: '13px',
                background: deptOpen
                  ? 'linear-gradient(135deg,#ff00ff,#ff6600)'
                  : 'linear-gradient(135deg,#003300,#006600)',
                color: '#00ff00', border: '4px outset #00ff00',
                padding: '10px 16px', cursor: 'pointer', minWidth: '240px',
                textAlign: 'left', boxShadow: '4px 4px 0 #000',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}
            >
              <span>{DEPT_LABELS[selectedDept]}</span>
              <span style={{ fontSize: '10px', marginLeft: '8px' }}>{deptOpen ? '▲▲' : '▼▼'}</span>
            </button>
            {deptOpen && (
              <div className="cc-scrollbar-ugly" style={{
                position: 'absolute', top: '100%', left: 0,
                background: '#000', border: '4px solid #00ff00',
                boxShadow: '8px 8px 0 #ff00ff',
                zIndex: 500, maxHeight: '320px', overflowY: 'scroll',
                minWidth: '300px',
              }}>
                {/* oversized header */}
                <div style={{
                  fontFamily: 'Impact, fantasy', fontSize: '10px', letterSpacing: '2px',
                  color: '#000', background: '#00ff00', padding: '6px 10px',
                  textTransform: 'uppercase',
                }}>
                  SELECT DEPARTMENT (WARNING: results may be wrong)
                </div>
                {Object.entries(DEPT_LABELS).map(([val, label], i) => (
                  <div
                    key={val}
                    onClick={() => { setSelectedDept(val); setDeptOpen(false); }}
                    style={{
                      padding: i % 2 === 0 ? '14px 12px' : '7px 20px',
                      fontFamily: i % 3 === 0 ? 'Impact, fantasy' : i % 3 === 1 ? 'Courier New, monospace' : 'Comic Sans MS, cursive',
                      fontSize: i % 2 === 0 ? '15px' : '11px',
                      color: i % 3 === 0 ? '#00ff00' : i % 3 === 1 ? '#ff00ff' : '#ffff00',
                      borderBottom: `2px ${i % 2 === 0 ? 'solid' : 'dashed'} #00ff00`,
                      cursor: 'pointer',
                      background: selectedDept === val ? '#003300' : 'transparent',
                      textTransform: i % 2 === 0 ? 'uppercase' : 'none',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#001a00'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = selectedDept === val ? '#003300' : 'transparent'; }}
                  >
                    {selectedDept === val && '► '}
                    {label}
                    {val !== 'ALL' && <span style={{ fontFamily: 'Courier New, monospace', fontSize: '8px', color: '#ff0000', marginLeft: '6px' }}>(→ shows {WRONG_FILTER_MAP[val]})</span>}
                  </div>
                ))}
                {/* unnecessary nested section */}
                <div style={{ padding: '6px 12px', background: '#001100', borderTop: '3px double #00ff00' }}>
                  <div style={{ fontFamily: 'Courier New, monospace', fontSize: '8px', color: '#00ff00', marginBottom: '4px' }}>
                    ▸ ADVANCED OPTIONS (do not use)
                  </div>
                  {['All Departments (Sorted by Chaos)', 'All Departments (Reverse Alphabetical)', 'Random Department'].map((opt, i) => (
                    <div key={i} style={{
                      padding: '5px 8px', fontFamily: 'Comic Sans MS, cursive',
                      fontSize: '10px', color: '#888', cursor: 'not-allowed',
                      borderBottom: '1px dotted #333',
                    }}>
                      {opt} <span style={{ color: '#ff0000' }}>[LOCKED]</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* SEMESTER DROPDOWN */}
          <div ref={semRef} style={{ position: 'relative' }}>
            <div style={{
              fontFamily: 'Comic Sans MS, cursive', fontSize: '9px', color: '#ff6600',
              marginBottom: '4px',
            }}>
              Semester ↓
            </div>
            <button
              onClick={() => { setSemOpen(o => !o); setDeptOpen(false); setTypeOpen(false); }}
              style={{
                fontFamily: 'Times New Roman, serif', fontSize: '14px', fontStyle: 'italic',
                background: semOpen
                  ? 'linear-gradient(135deg,#cc0000,#ff6600)'
                  : 'linear-gradient(135deg,#000066,#0000cc)',
                color: '#00ffff', border: '4px outset #00ffff',
                padding: '10px 16px', cursor: 'pointer', minWidth: '180px',
                textAlign: 'left', boxShadow: '4px 4px 0 #000',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}
            >
              <span>{selectedSem === 'ALL' ? 'All Semesters' : `Semester ${selectedSem}`}</span>
              <span style={{ fontSize: '10px', marginLeft: '8px' }}>{semOpen ? '▲' : '▼▼▼'}</span>
            </button>
            {semOpen && (
              <div className="cc-scrollbar-ugly" style={{
                position: 'absolute', top: '100%', left: 0,
                background: 'linear-gradient(135deg,#000066,#0000aa)',
                border: '4px double #00ffff',
                boxShadow: '-8px 8px 0 #ff00ff',
                zIndex: 500, maxHeight: '280px', overflowY: 'scroll',
                minWidth: '220px',
              }}>
                <div style={{ padding: '8px 12px', fontFamily: 'Impact, fantasy', fontSize: '10px', color: '#00ffff', letterSpacing: '2px', borderBottom: '2px solid #00ffff' }}>
                  CHOOSE SEMESTER
                </div>
                {['ALL', '1','2','3','4','5','6','7','8'].map((s, i) => (
                  <div
                    key={s}
                    onClick={() => { setSelectedSem(s); setSemOpen(false); }}
                    style={{
                      padding: '10px 14px',
                      fontFamily: s === 'ALL' ? 'Arial Black, sans-serif' : SEM_FONTS[(parseInt(s)||1)-1],
                      fontSize: s === 'ALL' ? '12px' : SEM_SIZES[(parseInt(s)||1)-1] + 'px',
                      color: s === 'ALL' ? '#00ffff' : SEM_COLORS[(parseInt(s)||1)-1],
                      borderBottom: `1px solid #00ffff44`,
                      cursor: 'pointer',
                      background: selectedSem === s ? '#000088' : 'transparent',
                      textAlign: i % 3 === 0 ? 'left' : i % 3 === 1 ? 'right' : 'center',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#000088'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = selectedSem === s ? '#000088' : 'transparent'; }}
                  >
                    {s === 'ALL' ? 'All Semesters' : `Semester ${s}`}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* TYPE DROPDOWN */}
          <div ref={typeRef} style={{ position: 'relative' }}>
            <div style={{
              fontFamily: 'Impact, fantasy', fontSize: '8px', color: '#ffff00',
              letterSpacing: '2px', marginBottom: '4px', textTransform: 'uppercase',
            }}>
              Course Type
            </div>
            <button
              onClick={() => { setTypeOpen(o => !o); setDeptOpen(false); setSemOpen(false); }}
              style={{
                fontFamily: 'Papyrus, fantasy', fontSize: '14px',
                background: typeOpen
                  ? 'linear-gradient(135deg,#9900cc,#cc0099)'
                  : 'linear-gradient(135deg,#660000,#cc0000)',
                color: '#ffff00', border: '4px outset #ff6600',
                padding: '10px 16px', cursor: 'pointer', minWidth: '160px',
                textAlign: 'left', boxShadow: '4px 4px 0 #000',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}
            >
              <span>{selectedType === 'ALL' ? 'All Types' : selectedType}</span>
              <span style={{ fontSize: '10px' }}>{'◈'}</span>
            </button>
            {typeOpen && (
              <div style={{
                position: 'absolute', top: '100%', left: 0,
                background: '#330000',
                border: '5px outset #ff6600',
                boxShadow: '6px 6px 0 #000',
                zIndex: 500, minWidth: '200px',
              }}>
                {['ALL','Core','Elective','Lab','Project'].map((t, i) => (
                  <div
                    key={t}
                    onClick={() => { setSelectedType(t); setTypeOpen(false); }}
                    style={{
                      padding: i % 2 === 0 ? '12px 14px' : '6px 22px',
                      fontFamily: i % 3 === 0 ? 'Comic Sans MS, cursive' : i % 3 === 1 ? 'Impact, fantasy' : 'Courier New, monospace',
                      fontSize: i % 2 === 0 ? '15px' : '10px',
                      color: '#ffff00',
                      borderBottom: '2px dotted #ff6600',
                      cursor: 'pointer',
                      background: selectedType === t ? '#660000' : 'transparent',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = '#660000'; e.currentTarget.style.filter = 'invert(0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = selectedType === t ? '#660000' : 'transparent'; e.currentTarget.style.filter = ''; }}
                  >
                    {t === 'ALL' ? 'All Types' : t}
                    {(t === 'Lab' || t === 'Project') && (
                      <span style={{ marginLeft: '6px', fontSize: '8px', color: '#ff6600', fontFamily: 'Courier New, monospace' }}>[coming soon]</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Wrong-filter label */}
          {selectedDept !== 'ALL' && (
            <div style={{
              fontFamily: 'Comic Sans MS, cursive', fontSize: '11px',
              color: '#ff0000', background: '#ffffcc',
              border: '2px dashed #ff0000', padding: '6px 12px',
              animation: 'cc-wobble 2s ease-in-out infinite',
              alignSelf: 'flex-end',
            }}>
              ⚠ You selected <strong>{selectedDept}</strong> but we're showing <strong>{displayedDept}</strong> courses.
              <br/>
              <span style={{ fontSize: '9px', color: '#888' }}>This is intentional. Please consult the help desk (unavailable).</span>
            </div>
          )}
        </div>

        {/* ── RESULTS SUMMARY ── */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '14px', flexWrap: 'wrap', gap: '8px',
        }}>
          <div style={{
            fontFamily: 'Courier New, monospace', fontSize: '10px',
            color: '#888', letterSpacing: '1px',
          }}>
            Showing <strong style={{ color: '#ff00ff' }}>{filteredCourses.length}</strong> course{filteredCourses.length !== 1 ? 's' : ''}
            {selectedDept !== 'ALL' && <span style={{ color: '#ff0000' }}> (from wrong department)</span>}
            &nbsp;· Click cards <strong>3 times</strong> to open (cards may resist)
          </div>
          <div style={{
            fontFamily: 'Comic Sans MS, cursive', fontSize: '9px', color: '#cc0000',
            animation: 'cc-blink 1.5s step-end infinite',
          }}>
            ★ Cards may move when hovered ★
          </div>
        </div>

        {/* ── COURSE CARDS GRID ── */}
        {filteredCourses.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '48px', fontFamily: 'Comic Sans MS, cursive',
            fontSize: '16px', color: '#888', border: '3px dashed #ccc',
            background: '#f9f9f9',
          }}>
            <div style={{ fontSize: '36px', marginBottom: '10px' }}>🤷</div>
            No courses found. Try selecting a different department<br/>(results will still be wrong).
          </div>
        ) : (
          /* Semester groups */
          [1,2,3,4,5,6,7,8].map(sem => {
            const semCourses = filteredCourses.filter(c => c.sem === sem);
            if (semCourses.length === 0) return null;
            const semFont  = SEM_FONTS[(sem - 1) % SEM_FONTS.length];
            const semColor = SEM_COLORS[(sem - 1) % SEM_COLORS.length];
            const semSize  = SEM_SIZES[(sem - 1) % SEM_SIZES.length];
            const semAlign = SEM_ALIGNS[(sem - 1) % SEM_ALIGNS.length];

            return (
              <div key={sem} style={{ marginBottom: '28px' }}>
                {/* Semester heading — different font/size/align/colour every time */}
                <div style={{
                  fontFamily: semFont,
                  fontSize: semSize + 'px',
                  color: semColor,
                  textAlign: semAlign,
                  textTransform: sem % 2 === 0 ? 'uppercase' : 'lowercase',
                  fontStyle: sem % 3 === 1 ? 'italic' : 'normal',
                  fontWeight: sem % 2 === 0 ? 'bold' : 'normal',
                  letterSpacing: sem % 3 === 0 ? '3px' : 'normal',
                  borderBottom: `${sem % 3 + 2}px ${sem % 2 === 0 ? 'solid' : 'dashed'} ${semColor}`,
                  paddingBottom: '8px',
                  marginBottom: '14px',
                  background: sem % 4 === 0
                    ? `linear-gradient(90deg,${semColor}22,transparent)`
                    : 'transparent',
                  paddingLeft: sem % 3 === 0 ? '10px' : '0',
                }}>
                  {sem % 2 === 0
                    ? `★ SEMESTER ${sem} ★`
                    : `semester ${sem}`}
                </div>

                {/* Cards row */}
                <div style={{
                  display: 'flex', flexWrap: 'wrap', gap: '12px',
                  overflow: 'visible',
                }}>
                  {semCourses.map((course, ci) => {
                    const st = cardStates[course.code];
                    const caught = st.attempts >= 3;
                    const hasNew = newBadgeCodes.has(course.code);

                    /* varied card widths */
                    const cardW = ci % 4 === 0 ? '300px'
                                : ci % 4 === 1 ? '220px'
                                : ci % 4 === 2 ? '260px'
                                : '240px';

                    return (
                      <div
                        key={course.code}
                        className="cc-card"
                        tabIndex={0}
                        role="button"
                        aria-label={`Open course: ${course.name}. ${caught ? 'Click to open.' : `Click ${3 - st.attempts} more time${3 - st.attempts !== 1 ? 's' : ''} to catch.`}`}
                        onMouseEnter={() => !caught && handleCardMouseEnter(course.code)}
                        onMouseLeave={() => !caught && handleCardMouseLeave(course.code)}
                        onClick={() => handleCardClick(course)}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleCardClick(course); } }}
                        style={{
                          width: cardW,
                          border: caught
                            ? '4px solid #00aa00'
                            : `${3 + ci % 3}px ${ci % 2 === 0 ? 'ridge' : 'outset'} ${semColor}`,
                          background: caught
                            ? '#f0fff0'
                            : ci % 3 === 0 ? '#fff0ff' : ci % 3 === 1 ? '#f0f0ff' : '#fffff0',
                          boxShadow: caught
                            ? '0 0 12px rgba(0,170,0,0.4)'
                            : `${3 + ci % 4}px ${3 + ci % 4}px 0 ${semColor}`,
                          transform: `translate(${st.x}px,${st.y}px) rotate(${st.rot}deg)`,
                          transition: caught
                            ? 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)'
                            : st.fleeing
                            ? 'transform 0.2s cubic-bezier(0.68,-0.55,0.27,1.55)'
                            : 'transform 0.3s ease',
                          userSelect: 'none',
                        }}
                      >
                        {/* Card header */}
                        <div style={{
                          background: caught
                            ? 'linear-gradient(90deg,#007700,#00aa00)'
                            : `linear-gradient(90deg,${semColor},${semColor}99)`,
                          color: caught ? '#fff' : '#000',
                          padding: ci % 2 === 0 ? '10px 10px' : '5px 14px',
                          fontFamily: caught ? 'Impact, fantasy' : semFont,
                          fontSize: caught ? '13px' : (11 + ci % 4) + 'px',
                          fontWeight: 'bold',
                          textTransform: ci % 2 === 0 ? 'uppercase' : 'none',
                          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                          gap: '6px',
                        }}>
                          <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {ci % 3 === 0 ? '► ' : ci % 3 === 1 ? '• ' : '◈ '}
                            {course.name}
                          </span>
                          {hasNew && <span className="cc-new-badge">NEW</span>}
                        </div>

                        {/* Card body */}
                        <div style={{ padding: ci % 3 === 0 ? '12px' : ci % 3 === 1 ? '6px 16px' : '8px 10px' }}>
                          <div style={{
                            display: 'flex', gap: '8px', flexWrap: 'wrap',
                            marginBottom: '8px',
                          }}>
                            <span style={{
                              fontFamily: 'Courier New, monospace',
                              fontSize: '12px', background: '#000', color: '#00ff00',
                              padding: '1px 7px',
                            }}>{course.code}</span>
                            <span style={{
                              fontFamily: ci % 2 === 0 ? 'Impact, fantasy' : 'Courier New, monospace',
                              fontSize: ci % 2 === 0 ? '14px' : '11px',
                              color: semColor, fontWeight: 'bold',
                            }}>Dept: {course.dept}</span>
                            <span style={{
                              fontFamily: 'Arial Black, sans-serif',
                              fontSize: '12px', color: '#cc0000',
                            }}>{course.credits} cr</span>
                          </div>

                          {/* Click-attempt meter */}
                          <div style={{ marginBottom: '8px' }}>
                            {caught ? (
                              <div style={{
                                fontFamily: 'Comic Sans MS, cursive', fontSize: '10px',
                                color: '#007700', fontWeight: 'bold',
                              }}>
                                ✅ Course caught! Click to open.
                              </div>
                            ) : (
                              <div>
                                <div style={{
                                  fontFamily: 'Courier New, monospace', fontSize: '8px',
                                  color: '#888', marginBottom: '3px',
                                }}>
                                  CATCH METER: {st.attempts}/3 clicks
                                </div>
                                <div style={{
                                  height: '5px', background: '#eee',
                                  border: '1px solid #ccc', overflow: 'hidden',
                                }}>
                                  <div style={{
                                    height: '100%',
                                    width: (st.attempts / 3 * 100) + '%',
                                    background: `linear-gradient(90deg,${semColor},${semColor}99)`,
                                    transition: 'width 0.3s ease',
                                  }}/>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Tiny excerpt of description */}
                          <div style={{
                            fontFamily: ci % 3 === 0 ? 'Times New Roman, serif' : ci % 3 === 1 ? 'Courier New, monospace' : 'Arial, sans-serif',
                            fontSize: (9 + ci % 3) + 'px',
                            color: '#666', lineHeight: 1.5,
                            overflow: 'hidden',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                          }}>
                            {course.desc}
                          </div>

                          {/* Footer micro-text */}
                          <div style={{
                            marginTop: '8px', borderTop: `1px dotted ${semColor}`,
                            paddingTop: '4px', fontFamily: 'Courier New, monospace',
                            fontSize: '7px', color: '#aaa',
                            display: 'flex', justifyContent: 'space-between',
                          }}>
                            <span>Sem {course.sem} · {course.type}</span>
                            <span>Updated: 15/08/2003</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}

        {/* ── PAGE FOOTER ── */}
        <div style={{
          marginTop: '30px', padding: '10px 14px',
          background: '#ffff99', border: '2px dashed #cc8800',
          fontFamily: 'Courier New, monospace', fontSize: '9px',
          color: '#886600', textAlign: 'center',
        }}>
          © 2003 MNNIT Allahabad — Course Catalogue System v1.961 &nbsp;|&nbsp;
          Total courses in database: {COURSE_DB.length} &nbsp;|&nbsp;
          <span style={{ animation: 'cc-blink 1.4s step-end infinite' }}>
            ★ System under construction ★
          </span>
          &nbsp;|&nbsp; Visitors: <strong style={{ color: '#cc0000' }}>001,961</strong>
        </div>

      </div>
    </Layout>
  );
}
