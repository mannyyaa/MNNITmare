/**
 * Departments.jsx — Intentionally terrible 2000s-parody redesign.
 * Includes the interactive CRANE-OF-DOOM physics collapse effect.
 */
import React, { useState, useRef, useEffect, useCallback } from 'react';
import Layout from '../components/Layout.jsx';
import { Link } from 'react-router-dom';

/* ─────────────────────────────────────────────────────────────
   DEPARTMENT DATA (unchanged)
───────────────────────────────────────────────────────────── */
const departments = [
  {
    category: 'Engineering',
    tabStyle: { background: 'linear-gradient(135deg,#003300,#006600)', color: '#00ff00', fontFamily: 'Impact,fantasy', fontSize: '13px', border: '3px outset #00ff00', letterSpacing: '2px' },
    activeStyle: { background: 'linear-gradient(135deg,#00ff00,#00cc00)', color: '#000', border: '3px inset #003300' },
    headerBg: 'linear-gradient(90deg,#003300,#00ff00,#003300)', headerColor: '#000',
    cardBg: '#e0ffe0', cardBorder: '#00ff00',
    nameBg: 'linear-gradient(90deg,#003300,#006600)', nameColor: '#00ff00', nameFont: 'Impact,fantasy', bodyFont: 'Courier New,monospace',
    linkBg: '#00ff00', linkColor: '#000', linkHoverBg: '#ff00ff', linkHoverColor: '#fff',
    extraBorder: '5px ridge #00ff00', boxShadow: '4px 4px 0 #ff00ff,8px 8px 0 #0000ff',
    depts: [
      { name: 'Applied Mechanics',          path: '/department/applied-mechanics', programs: 'B.Tech.(ECM), M.Tech., Ph.D.', established: '1961' },
      { name: 'Biotechnology',              path: '/department/biotechnology',     programs: 'B.Tech., M.Tech., Ph.D.',      established: '2005' },
      { name: 'Chemical Engineering',       path: '/department/chemical',          programs: 'B.Tech., M.Tech., Ph.D.',      established: '1988' },
      { name: 'Civil Engineering',          path: '/department/civil',             programs: 'B.Tech., M.Tech., Ph.D.',      established: '1961' },
      { name: 'Computer Science & Engg.',   path: '/department/cse',               programs: 'B.Tech., M.Tech., MCA, Ph.D.', established: '1976' },
      { name: 'Electrical Engineering',     path: '/department/electrical',        programs: 'B.Tech., M.Tech., Ph.D.',      established: '1961' },
      { name: 'Electronics & Comm. Engg.',  path: '/department/ece',               programs: 'B.Tech., M.Tech., Ph.D.',      established: '1982' },
      { name: 'Mechanical Engineering',     path: '/department/mechanical',        programs: 'B.Tech., M.Tech., Ph.D.',      established: '1961' },
      { name: 'Production & Industrial Engg.', path: '/department/mechanical',    programs: 'B.Tech., M.Tech., Ph.D.',      established: '1982' },
    ],
  },
  {
    category: 'Sciences',
    tabStyle: { background: 'linear-gradient(135deg,#000066,#0000cc)', color: '#00ffff', fontFamily: 'Courier New,monospace', fontSize: '10px', border: '3px outset #00ffff', fontStyle: 'italic' },
    activeStyle: { background: 'linear-gradient(135deg,#00ffff,#0088ff)', color: '#000', border: '3px inset #000066' },
    headerBg: 'linear-gradient(90deg,#000066,#0000ff,#000066)', headerColor: '#00ffff',
    cardBg: '#e0e0ff', cardBorder: '#0000ff',
    nameBg: '#000066', nameColor: '#00ffff', nameFont: 'Courier New,monospace', bodyFont: 'Times New Roman,serif',
    linkBg: '#0000cc', linkColor: '#00ffff', linkHoverBg: '#00ffff', linkHoverColor: '#000066',
    extraBorder: '4px double #0000ff', boxShadow: '6px 6px 0 #ff00ff',
    depts: [
      { name: 'Chemistry',   path: '/department/chemistry',   programs: 'M.Tech., Ph.D.', established: '1961' },
      { name: 'Mathematics', path: '/department/mathematics', programs: 'M.Sc., Ph.D.',   established: '1961' },
      { name: 'Physics',     path: '/department/physics',     programs: 'M.Tech., Ph.D.', established: '1961' },
    ],
  },
  {
    category: 'Management & Humanities',
    tabStyle: { background: 'linear-gradient(135deg,#660000,#cc0000)', color: '#ffff00', fontFamily: 'Comic Sans MS,cursive', fontSize: '15px', border: '3px outset #ff6600' },
    activeStyle: { background: 'linear-gradient(135deg,#ff6600,#ffcc00)', color: '#660000', border: '3px inset #660000' },
    headerBg: 'linear-gradient(90deg,#ff6600,#ffff00,#ff6600)', headerColor: '#660000',
    cardBg: '#fff0cc', cardBorder: '#ff6600',
    nameBg: '#660000', nameColor: '#ff6600', nameFont: 'Comic Sans MS,cursive', bodyFont: 'Georgia,serif',
    linkBg: '#ff6600', linkColor: '#fff', linkHoverBg: '#9900cc', linkHoverColor: '#ffff00',
    extraBorder: '5px outset #ff6600', boxShadow: '5px 5px 0 #9900cc',
    depts: [
      { name: 'School of Management Studies', path: '/department/sms', programs: 'MBA, Ph.D.', established: '2000' },
      { name: 'Humanities & Social Science',  path: '/department/hss', programs: 'Ph.D.',      established: '1961' },
    ],
  },
  {
    category: 'Cells & SNFCE',
    tabStyle: { background: '#110011', color: '#00ff00', fontFamily: 'Courier New,monospace', fontSize: '11px', border: '3px solid #00ff00', letterSpacing: '1px' },
    activeStyle: { background: '#00ff00', color: '#000', border: '3px solid #110011' },
    headerBg: '#000', headerColor: '#00ff00',
    cardBg: '#0a000a', cardBorder: '#00ff00',
    nameBg: '#110011', nameColor: '#00ff00', nameFont: 'Courier New,monospace', bodyFont: 'Courier New,monospace',
    linkBg: '#00ff00', linkColor: '#000', linkHoverBg: '#ff00ff', linkHoverColor: '#000',
    extraBorder: '4px solid #00ff00', boxShadow: '0 0 20px #00ff00',
    depts: [
      { name: 'GIS Cell', path: '/department/gis-cell', programs: 'M.Tech., Ph.D.',              established: '2003' },
      { name: 'III Cell', path: '/department/iii-cell', programs: 'Various',                      established: '2005' },
      { name: 'SNFCE',    path: '/department/snfce',    programs: 'M.Tech. Part-Time, MBA Part-Time', established: '2008' },
    ],
  },
];

const cardFontSizes = [14, 10, 13, 9, 15, 11, 12, 8, 16];

/* ─────────────────────────────────────────────────────────────
   CRANE SVG  (construction crane, all inline so no asset needed)
───────────────────────────────────────────────────────────── */
const CraneSvg = () => (
  <svg viewBox="0 0 120 140" width="80" height="96" aria-hidden="true" style={{ display: 'block' }}>
    {/* mast */}
    <rect x="52" y="40" width="16" height="90" fill="#f5a623" stroke="#c47d0e" strokeWidth="2" rx="2"/>
    {/* horizontal jib */}
    <rect x="10" y="38" width="100" height="10" fill="#f5a623" stroke="#c47d0e" strokeWidth="2" rx="2"/>
    {/* counter-jib */}
    <rect x="10" y="38" width="30" height="8" fill="#e08c10" stroke="#c47d0e" strokeWidth="1.5" rx="1"/>
    {/* diagonal support cables */}
    <line x1="60" y1="10" x2="110" y2="43" stroke="#888" strokeWidth="1.5"/>
    <line x1="60" y1="10" x2="20"  y2="43" stroke="#888" strokeWidth="1.5"/>
    {/* apex */}
    <polygon points="60,2 48,40 72,40" fill="#f5a623" stroke="#c47d0e" strokeWidth="1.5"/>
    {/* hook cable */}
    <line x1="95" y1="48" x2="95" y2="78" stroke="#555" strokeWidth="1.5" strokeDasharray="3,2"/>
    {/* hook */}
    <path d="M91,78 Q91,88 98,88 Q105,88 105,80" fill="none" stroke="#333" strokeWidth="2.5" strokeLinecap="round"/>
    {/* wrecking ball */}
    <circle cx="95" cy="92" r="8" fill="#444" stroke="#222" strokeWidth="1.5"/>
    {/* base */}
    <rect x="44" y="128" width="32" height="8" fill="#c47d0e" rx="2"/>
    {/* wheels */}
    <circle cx="52" cy="136" r="4" fill="#333"/>
    <circle cx="68" cy="136" r="4" fill="#333"/>
    {/* warning stripes */}
    <rect x="52" y="90" width="16" height="6" fill="url(#stripe)"/>
    <defs>
      <pattern id="stripe" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
        <rect width="3" height="6" fill="#f5a623"/>
        <rect x="3" width="3" height="6" fill="#222"/>
      </pattern>
    </defs>
  </svg>
);

/* ─────────────────────────────────────────────────────────────
   PHYSICS HELPERS
───────────────────────────────────────────────────────────── */

/** seeded pseudo-random so each element gets consistent chaos */
const seededRand = (seed) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

/**
 * For each element, compute:
 *   - fallDuration    (how long to reach the bottom, ms)
 *   - delay           (stagger, ms)
 *   - rotationEnd     (final rotation angle, deg)
 *   - driftX          (horizontal drift, px — clamped later)
 *   - bounceHeight    (how much it bounces back up, px)
 */
const computePhysics = (index, total) => {
  const r = seededRand(index * 7.3 + 1.1);
  const r2 = seededRand(index * 3.1 + 5.7);
  const r3 = seededRand(index * 11.9 + 2.3);
  const r4 = seededRand(index * 5.5 + 8.1);
  return {
    fallDuration:  600 + r  * 700,          // 600–1300 ms
    delay:         index * 60 + r2 * 120,   // stagger 0–(total*60+120) ms
    rotationEnd:   (r3 - 0.5) * 180,        // -90 to +90 deg
    driftX:        (r4 - 0.5) * 160,        // -80 to +80 px
    bounceHeight:  20 + r * 40,             // 20–60 px
  };
};

/* ─────────────────────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────────────────────── */
const Departments = () => {
  const [activeCategory, setActiveCategory]   = useState('Engineering');
  const [phase, setPhase]                      = useState('idle');
  // 'idle' | 'crane-shake' | 'falling' | 'fallen' | 'rebuilding'

  const activeCat   = departments.find(d => d.category === activeCategory);
  const activeDepts = activeCat?.depts || [];

  /* refs */
  const contentRef   = useRef(null);   // wrapper around all fallable content
  const craneRef     = useRef(null);
  const animFrameRef = useRef(null);
  const phaseRef     = useRef('idle'); // shadow ref to avoid stale closures

  const setPhaseSync = (p) => { phaseRef.current = p; setPhase(p); };

  /* ── screen-shake the page wrapper ─────────────────────── */
  const shakeScreen = useCallback(() => {
    const main = document.getElementById('maincontent');
    if (!main) return;
    main.style.animation = 'dept-screen-shake 0.4s ease';
    main.addEventListener('animationend', () => { main.style.animation = ''; }, { once: true });
  }, []);

  /* ── apply dust-puff at element bottom ──────────────────── */
  const puffAt = useCallback((el) => {
    const rect = el.getBoundingClientRect();
    const puff = document.createElement('div');
    puff.style.cssText = `
      position:fixed;left:${rect.left + rect.width/2 - 20}px;top:${rect.bottom - 10}px;
      width:40px;height:20px;border-radius:50%;
      background:radial-gradient(ellipse,rgba(180,140,80,0.7) 0%,transparent 70%);
      pointer-events:none;z-index:9000;
      animation:dept-puff 0.6s ease-out forwards;
    `;
    document.body.appendChild(puff);
    setTimeout(() => puff.remove(), 700);
  }, []);

  /* ── THE BIG DROP ───────────────────────────────────────── */
  const triggerCollapse = useCallback(() => {
    if (phaseRef.current !== 'idle') return;
    setPhaseSync('crane-shake');

    setTimeout(() => {
      if (!contentRef.current) return;
      setPhaseSync('falling');
      shakeScreen();

      /* Collect all direct children of the content wrapper */
      const children = Array.from(contentRef.current.children);
      const viewportH = window.innerHeight;

      children.forEach((el, i) => {
        const rect    = el.getBoundingClientRect();
        const startY  = rect.top;             // current top relative to viewport
        const ph      = computePhysics(i, children.length);

        /* How far does it need to fall to be just off-screen bottom? */
        const targetY = viewportH - rect.height + 10; // land just below fold
        const travelY = Math.max(targetY - startY, 60);

        /* Freeze element in its current flow position, then animate */
        el.style.position    = 'relative';
        el.style.willChange  = 'transform,opacity';
        el.style.zIndex      = String(100 - i);  // foreground items on top

        /* Phase 1: free-fall with easeIn curve (gravity) */
        const fallKeyframes = [
          { transform: 'translateY(0px) translateX(0px) rotate(0deg)', offset: 0 },
          { transform: `translateY(${travelY * 0.6}px) translateX(${ph.driftX * 0.4}px) rotate(${ph.rotationEnd * 0.4}deg)`, offset: 0.6 },
          /* overshoot — bounce */
          { transform: `translateY(${travelY + ph.bounceHeight}px) translateX(${ph.driftX}px) rotate(${ph.rotationEnd}deg)`, offset: 0.85 },
          /* settle */
          { transform: `translateY(${travelY - ph.bounceHeight * 0.3}px) translateX(${ph.driftX}px) rotate(${ph.rotationEnd * 0.9}deg)`, offset: 0.93 },
          { transform: `translateY(${travelY}px) translateX(${ph.driftX}px) rotate(${ph.rotationEnd}deg)`, offset: 1 },
        ];

        const anim = el.animate(fallKeyframes, {
          duration:  ph.fallDuration,
          delay:     ph.delay,
          fill:      'forwards',
          easing:    'cubic-bezier(0.55,0,1,1)',  // gravity-like ease-in
        });

        anim.addEventListener('finish', () => { puffAt(el); }, { once: true });
      });

      /* After the last element finishes, show the rebuild prompt */
      const lastDelay = children.reduce((max, _, i) => {
        const ph = computePhysics(i, children.length);
        return Math.max(max, ph.delay + ph.fallDuration);
      }, 0);

      setTimeout(() => setPhaseSync('fallen'), lastDelay + 200);
    }, 600);  // wait for crane-shake animation to finish
  }, [shakeScreen, puffAt]);

  /* ── REBUILD ─────────────────────────────────────────────── */
  const triggerRebuild = useCallback(() => {
    if (!contentRef.current) return;
    setPhaseSync('rebuilding');

    const children = Array.from(contentRef.current.children);
    children.forEach((el, i) => {
      /* Cancel any ongoing forward animation */
      el.getAnimations().forEach(a => a.cancel());

      /* Spring back — slight overshoot upward then settle */
      const rebuildKeyframes = [
        { transform: el.style.transform || 'translateY(80px) rotate(10deg)', opacity: '0.3', offset: 0 },
        { transform: 'translateY(-8px) rotate(-1deg)',                        opacity: '1',   offset: 0.75 },
        { transform: 'translateY(3px) rotate(0.3deg)',                        opacity: '1',   offset: 0.9 },
        { transform: 'translateY(0px) rotate(0deg)',                          opacity: '1',   offset: 1 },
      ];
      el.animate(rebuildKeyframes, {
        duration: 500 + i * 60,
        delay:    i * 50,
        fill:     'forwards',
        easing:   'cubic-bezier(0.34,1.56,0.64,1)',   // spring overshoot
      }).addEventListener('finish', () => {
        /* Clean up inline styles so layout is fully restored */
        el.style.transform  = '';
        el.style.position   = '';
        el.style.willChange = '';
        el.style.zIndex     = '';
        el.style.opacity    = '';
      }, { once: true });
    });

    const totalRebuildMs = 500 + (children.length - 1) * 60 + (children.length - 1) * 50 + 100;
    setTimeout(() => setPhaseSync('idle'), totalRebuildMs);
  }, []);

  /* ── Keyboard accessibility for crane ───────────────────── */
  const handleCraneKey = useCallback((e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerCollapse();
    }
  }, [triggerCollapse]);

  /* cleanup on unmount */
  useEffect(() => () => cancelAnimationFrame(animFrameRef.current), []);

  /* ─────────────────────────────────────────────────────────
     RENDER
  ───────────────────────────────────────────────────────── */
  return (
    <Layout>
      {/* ── CRANE TRIGGER ZONE ── */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '18px 0 4px',
        background: 'repeating-linear-gradient(45deg,#f9f9f9 0px,#f9f9f9 8px,#f0f0f0 8px,#f0f0f0 16px)',
        borderBottom: '3px dashed #f5a623',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* hazard tape stripe */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: '6px',
          background: 'repeating-linear-gradient(90deg,#f5a623 0px,#f5a623 20px,#111 20px,#111 40px)',
        }}/>

        {/* label above crane */}
        <div style={{
          fontFamily: 'Courier New,monospace',
          fontSize: '9px',
          color: '#c47d0e',
          marginBottom: '4px',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          opacity: phase === 'idle' ? 1 : 0.4,
          transition: 'opacity 0.3s',
        }}>
          {phase === 'idle' ? '⬇ Click crane to demolish page ⬇' :
           phase === 'crane-shake' ? '⚠ STRUCTURAL INTEGRITY FAILING ⚠' :
           phase === 'falling' ? '💥 TIMBER!!! 💥' :
           phase === 'fallen' ? '🏗 Department under construction... literally.' :
           '🔧 Rebuilding...'}
        </div>

        {/* THE CRANE */}
        <div
          ref={craneRef}
          role="button"
          tabIndex={0}
          aria-label="Click crane to trigger physics collapse effect"
          onKeyDown={handleCraneKey}
          onClick={triggerCollapse}
          onTouchStart={(e) => { e.preventDefault(); triggerCollapse(); }}
          style={{
            cursor: phase === 'idle' ? 'pointer' : 'not-allowed',
            userSelect: 'none',
            display: 'inline-block',
            /* idle: gentle sway; crane-shake: violent shudder */
            animation:
              phase === 'idle'        ? 'dept-crane-idle 3s ease-in-out infinite' :
              phase === 'crane-shake' ? 'dept-crane-shake 0.12s ease-in-out infinite' :
              'none',
            filter: phase === 'idle'
              ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))'
              : phase === 'crane-shake'
              ? 'drop-shadow(0 0 12px rgba(255,100,0,0.9)) brightness(1.3)'
              : 'grayscale(0.5) opacity(0.5)',
            transition: 'filter 0.2s, transform 0.2s',
            transformOrigin: 'bottom center',
          }}
          onMouseEnter={e => {
            if (phase !== 'idle') return;
            e.currentTarget.style.filter = 'drop-shadow(0 0 12px rgba(245,166,35,0.9)) brightness(1.15)';
            e.currentTarget.style.transform = 'scale(1.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.filter = 'drop-shadow(0 4px 8px rgba(0,0,0,0.25))';
            e.currentTarget.style.transform = '';
          }}
        >
          <CraneSvg />
        </div>

        {/* hint text below crane */}
        {phase === 'idle' && (
          <div style={{
            fontFamily: 'Comic Sans MS,cursive',
            fontSize: '8px',
            color: '#888',
            marginTop: '2px',
            animation: 'blink-chaos 2s step-end infinite',
          }}>
            ☞ hover me ☜
          </div>
        )}

        {/* hazard tape stripe bottom */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '6px',
          background: 'repeating-linear-gradient(90deg,#f5a623 0px,#f5a623 20px,#111 20px,#111 40px)',
        }}/>
      </div>

      {/* ── POST-COLLAPSE OVERLAY ── */}
      {phase === 'fallen' && (
        <div style={{
          position: 'fixed',
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          zIndex: 9999,
          background: 'linear-gradient(135deg,#1a0a00,#3d1f00)',
          border: '5px ridge #f5a623',
          boxShadow: '0 0 60px rgba(245,166,35,0.6), inset 0 0 20px rgba(0,0,0,0.5)',
          padding: '32px 40px',
          textAlign: 'center',
          maxWidth: '480px',
          width: '90vw',
          borderRadius: '4px',
          animation: 'dept-modal-in 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        }}>
          <div style={{ fontSize: '52px', marginBottom: '10px' }}>🏗️💥</div>
          <div style={{
            fontFamily: 'Impact,fantasy',
            fontSize: '22px',
            letterSpacing: '3px',
            color: '#f5a623',
            textTransform: 'uppercase',
            marginBottom: '8px',
            textShadow: '0 0 20px rgba(245,166,35,0.8)',
          }}>
            Department under construction...
          </div>
          <div style={{
            fontFamily: 'Comic Sans MS,cursive',
            fontSize: '15px',
            color: '#ffdd88',
            marginBottom: '6px',
          }}>
            literally.
          </div>
          <div style={{
            fontFamily: 'Courier New,monospace',
            fontSize: '10px',
            color: '#888',
            marginBottom: '24px',
            lineHeight: '1.6',
          }}>
            Structural damage report: 100%<br/>
            Estimated repair time: 3–5 academic years<br/>
            Casualties: 0 (the crane is fine)
          </div>
          <button
            onClick={triggerRebuild}
            style={{
              fontFamily: 'Impact,fantasy',
              fontSize: '16px',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              color: '#000',
              background: 'linear-gradient(135deg,#f5a623,#f0c040)',
              border: '3px outset #c47d0e',
              padding: '12px 32px',
              cursor: 'pointer',
              borderRadius: '2px',
              boxShadow: '4px 4px 0 #000',
              transition: 'transform 0.1s,box-shadow 0.1s',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform='translateY(-2px)'; e.currentTarget.style.boxShadow='4px 6px 0 #000'; }}
            onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='4px 4px 0 #000'; }}
            onMouseDown={e => { e.currentTarget.style.transform='translateY(2px)'; e.currentTarget.style.boxShadow='2px 2px 0 #000'; }}
            onMouseUp={e => { e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='4px 4px 0 #000'; }}
          >
            🔧 Rebuild Department
          </button>
        </div>
      )}

      {/* ── ALL FALLABLE PAGE CONTENT ── */}
      <div
        ref={contentRef}
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '20px 10px',
          background: 'repeating-linear-gradient(0deg,#f9f9f9 0px,#f9f9f9 20px,#f2f2f2 20px,#f2f2f2 40px)',
          overflow: 'hidden',
          /* During falling, let children escape the container vertically */
          ...(phase === 'falling' || phase === 'fallen' ? { overflow: 'visible' } : {}),
        }}
      >

        {/* ── [FALLABLE 1] Rainbow heading bar ── */}
        <div data-fallable="heading" style={{
          background: 'linear-gradient(90deg,#ff00ff,#ff0000,#ff6600,#ffff00,#00ff00,#0000ff)',
          backgroundSize: '400% 100%',
          animation: 'rainbow-shift 3s linear infinite',
          color: '#000',
          padding: '8px 12px',
          marginBottom: '16px',
          border: '4px ridge #ff00ff',
          boxShadow: '5px 5px 0 #000',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          <span style={{ fontFamily: 'Impact,fantasy', fontSize: '20px', letterSpacing: '4px', textTransform: 'uppercase' }}>
            DEPARTMENTS
          </span>
          <span style={{ fontFamily: 'Courier New,monospace', fontSize: '8px', color: '#fff', background: '#000', padding: '2px 6px', border: '1px solid #fff' }}>
            MNNIT ALLAHABAD
          </span>
          <span style={{ fontFamily: 'Comic Sans MS,cursive', fontSize: '9px', color: '#ff0000', animation: 'blink-chaos 1s step-end infinite', marginLeft: 'auto' }}>
            ★ NEW ★ UPDATED ★
          </span>
        </div>

        {/* ── [FALLABLE 2] IE notice banner ── */}
        <div data-fallable="notice" style={{
          background: '#ffff99', border: '2px dashed #ff0000', padding: '5px 10px', marginBottom: '14px',
          fontFamily: 'Comic Sans MS,cursive', fontSize: '10px', color: '#cc0000',
          display: 'flex', alignItems: 'center', gap: '6px',
        }}>
          <span style={{ animation: 'blink-chaos 0.8s step-end infinite', fontWeight: 'bold' }}>⚠ NOTE:</span>
          <span>
            This page is best viewed in Internet Explorer 5.5 or above at 800×600 resolution with 256 colours.
            Please enable JavaScript and ActiveX controls for the best experience.
          </span>
        </div>

        {/* ── [FALLABLE 3] Category tabs ── */}
        <div data-fallable="tabs" style={{
          display: 'flex', flexWrap: 'wrap', gap: '3px', marginBottom: '0',
          alignItems: 'flex-end', borderBottom: '5px ridge #ff00ff',
        }}>
          {departments.map((cat, ci) => {
            const isActive = activeCategory === cat.category;
            return (
              <button
                key={cat.category}
                className="chaos-dept-tab"
                onClick={() => setActiveCategory(cat.category)}
                style={{
                  ...cat.tabStyle,
                  ...(isActive ? cat.activeStyle : {}),
                  padding: ci % 2 === 0 ? '10px 18px' : '5px 10px',
                  cursor: 'pointer',
                  textTransform: ci % 2 === 0 ? 'uppercase' : 'none',
                  marginBottom: ci % 3 === 0 ? '0' : ci % 3 === 1 ? '4px' : '2px',
                  outline: 'none',
                  transition: 'transform 0.05s',
                  minHeight: ci === 2 ? '48px' : 'auto',
                }}
              >
                {cat.category}
                {ci === 0 && ' ⬇'}{ci === 1 && ' ↓↓'}{ci === 2 && ' 🔽'}{ci === 3 && ' ▼'}
              </button>
            );
          })}
        </div>

        {/* ── [FALLABLE 4] Category banner ── */}
        <div data-fallable="banner" style={{
          background: activeCat?.headerBg || '#333',
          color: activeCat?.headerColor || '#fff',
          padding: '7px 14px',
          fontFamily: activeCat?.nameFont || 'Arial,sans-serif',
          fontSize: '15px', fontWeight: 'bold', letterSpacing: '2px',
          border: activeCat?.extraBorder || '2px solid #ccc',
          marginBottom: '16px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span>
            {activeCategory === 'Engineering' && '⚙ '}
            {activeCategory === 'Sciences' && '⚗ '}
            {activeCategory === 'Management & Humanities' && '💼 '}
            {activeCategory === 'Cells & SNFCE' && '◈ '}
            {activeCategory.toUpperCase()}
          </span>
          <span style={{ fontFamily: 'Courier New,monospace', fontSize: '8px', opacity: 0.8, fontWeight: 'normal' }}>
            {activeDepts.length} department{activeDepts.length !== 1 ? 's' : ''} found
          </span>
        </div>

        {/* ── [FALLABLE 5+] Department cards — each is its own fallable ── */}
        {activeDepts.map((dept, i) => {
          const cardFontSize = cardFontSizes[i % cardFontSizes.length];
          const cardPadding  = i % 3 === 0 ? '14px' : i % 3 === 1 ? '6px' : '10px';
          const cardWidth    = i % 4 === 0 ? 'calc(50% - 5px)'
                             : i % 4 === 1 ? 'calc(25% - 8px)'
                             : i % 4 === 2 ? 'calc(33.33% - 7px)'
                             : 'calc(40% - 5px)';
          return (
            <div
              key={i}
              data-fallable={`card-${i}`}
              style={{
                width: cardWidth, minWidth: '200px',
                border: activeCat?.extraBorder || '2px solid #ccc',
                background: activeCat?.cardBg || '#fff',
                boxShadow: activeCat?.boxShadow || '2px 2px 4px rgba(0,0,0,0.1)',
                transform: i % 5 === 0 ? 'rotate(0.5deg)' : i % 5 === 2 ? 'rotate(-0.3deg)' : 'none',
                transition: 'box-shadow 0.5s ease',
                /* pull cards out of the flex wrapper so each falls independently */
                display: 'inline-block',
                verticalAlign: 'top',
                marginRight: '10px',
                marginBottom: '10px',
              }}
              onMouseEnter={e => {
                if (phase !== 'idle') return;
                e.currentTarget.style.boxShadow = '0 0 30px ' + (activeCat?.linkHoverBg || '#ccc');
                e.currentTarget.style.transform = i % 3 === 0 ? 'scale(1.02) rotate(0.5deg)' : 'scale(1.01)';
              }}
              onMouseLeave={e => {
                if (phase !== 'idle') return;
                e.currentTarget.style.boxShadow = activeCat?.boxShadow || '2px 2px 4px rgba(0,0,0,0.1)';
                e.currentTarget.style.transform = i % 5 === 0 ? 'rotate(0.5deg)' : i % 5 === 2 ? 'rotate(-0.3deg)' : 'none';
              }}
            >
              <div style={{
                background: activeCat?.nameBg || '#003580', color: activeCat?.nameColor || '#fff',
                padding: i % 2 === 0 ? '10px 10px' : '5px 15px',
                fontFamily: activeCat?.nameFont || 'Arial,sans-serif',
                fontSize: cardFontSize + 'px',
                fontWeight: i % 3 === 0 ? 'bold' : 'normal',
                fontStyle: i % 4 === 1 ? 'italic' : 'normal',
                textTransform: i % 2 === 0 ? 'uppercase' : 'lowercase',
                letterSpacing: i % 3 === 0 ? '1px' : 'normal',
                borderBottom: `3px ${i % 2 === 0 ? 'solid' : 'dashed'} ${activeCat?.linkBg || '#ccc'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <span>{i % 3 === 0 ? '► ' : i % 3 === 1 ? '• ' : '◈ '}{dept.name}</span>
                <span style={{ fontSize: '8px', opacity: 0.7 }}>
                  {i % 4 === 0 ? '★★★' : i % 4 === 1 ? '♦' : i % 4 === 2 ? '●' : '▲'}
                </span>
              </div>
              <div style={{
                padding: cardPadding,
                fontFamily: activeCat?.bodyFont || 'Arial,sans-serif',
                fontSize: i % 2 === 0 ? '11px' : '13px',
                color: activeCategory === 'Cells & SNFCE' ? '#00ff00' : '#444',
                background: activeCategory === 'Cells & SNFCE' ? '#0a000a' : 'transparent',
              }}>
                <div style={{ marginBottom: i % 2 === 0 ? '8px' : '3px' }}>
                  <strong style={{ color: activeCat?.linkBg || '#003580', fontFamily: i % 2 === 0 ? 'Impact,fantasy' : 'inherit', fontSize: i % 2 === 0 ? '13px' : '11px' }}>Programmes:</strong>{' '}
                  <span style={{ fontStyle: i % 3 === 1 ? 'italic' : 'normal' }}>{dept.programs}</span>
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong style={{ color: activeCat?.linkBg || '#003580', fontFamily: i % 2 === 0 ? 'Courier New,monospace' : 'inherit' }}>Estd.:</strong>{' '}{dept.established}
                </div>
                <div style={{
                  height: '3px', margin: '6px 0',
                  background: i % 3 === 0
                    ? `linear-gradient(to right,${activeCat?.linkBg || '#ccc'},transparent)`
                    : i % 3 === 1
                    ? `repeating-linear-gradient(90deg,${activeCat?.linkBg || '#ccc'} 0px,${activeCat?.linkBg || '#ccc'} 4px,transparent 4px,transparent 8px)`
                    : activeCat?.cardBorder || '#ccc',
                }}/>
                <div style={{ marginTop: '8px', display: 'flex', gap: i % 2 === 0 ? '4px' : '8px', flexWrap: 'wrap', flexDirection: i % 3 === 2 ? 'column' : 'row' }}>
                  {['Courses','Faculty','Research','Labs'].map((link, li) => (
                    <Link key={link} to={dept.path} style={{
                      fontSize: li % 2 === 0 ? '13px' : '9px',
                      color: activeCat?.linkColor || '#fff',
                      background: activeCat?.linkBg || '#003580',
                      padding: li % 2 === 0 ? '4px 10px' : '2px 5px',
                      textDecoration: 'none', display: 'inline-block',
                      fontFamily: li % 3 === 0 ? 'Impact,fantasy' : li % 3 === 1 ? 'Courier New,monospace' : 'Arial,sans-serif',
                      fontWeight: li % 2 === 0 ? 'bold' : 'normal',
                      border: li % 2 === 0 ? `2px outset ${activeCat?.cardBorder || '#ccc'}` : `1px solid ${activeCat?.cardBorder || '#ccc'}`,
                      textTransform: li === 0 ? 'uppercase' : 'none',
                      letterSpacing: li === 0 ? '1px' : 'normal',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.background = activeCat?.linkHoverBg || '#c00'; e.currentTarget.style.color = activeCat?.linkHoverColor || '#fff'; e.currentTarget.style.transform = li % 2 === 0 ? 'translateY(-2px)' : 'translateX(3px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = activeCat?.linkBg || '#003580'; e.currentTarget.style.color = activeCat?.linkColor || '#fff'; e.currentTarget.style.transform = ''; }}
                    >
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
              <div style={{
                borderTop: `1px dotted ${activeCat?.cardBorder || '#ccc'}`, padding: '3px 8px',
                fontFamily: 'Courier New,monospace', fontSize: '7px',
                color: activeCategory === 'Cells & SNFCE' ? '#00ff00aa' : '#aaa',
                background: activeCategory === 'Cells & SNFCE' ? '#000' : 'transparent',
                textAlign: 'right',
              }}>
                Dept. #{i + 1} · Last updated: 15/08/2003
              </div>
            </div>
          );
        })}

        {/* ── [FALLABLE last] Footer disclaimer ── */}
        <div data-fallable="footer-disc" style={{
          marginTop: '24px', padding: '8px 12px', background: '#ffff99',
          border: '2px dashed #cc8800', fontFamily: 'Courier New,monospace',
          fontSize: '9px', color: '#886600', textAlign: 'center',
          /* ensure it's on its own line */
          display: 'block', clear: 'both',
        }}>
          © 2003 MNNIT Allahabad. All rights reserved. | Designed by Web Committee |
          Visitors: <span style={{ fontWeight: 'bold', color: '#cc0000' }}>003,142</span> |
          <span style={{ animation: 'blink-chaos 1.2s step-end infinite', marginLeft: '4px' }}>
            ★ Website under construction ★
          </span>
        </div>

      </div>{/* /contentRef */}

      {/* ── INLINE KEYFRAMES (injected once) ── */}
      <style>{`
        @keyframes dept-crane-idle {
          0%,100% { transform: rotate(-2deg) translateX(-2px); }
          50%      { transform: rotate( 2deg) translateX( 2px); }
        }
        @keyframes dept-crane-shake {
          0%  { transform: rotate(-6deg) translateX(-6px) translateY(-3px); }
          20% { transform: rotate( 7deg) translateX( 7px) translateY( 2px); }
          40% { transform: rotate(-5deg) translateX(-5px) translateY(-4px); }
          60% { transform: rotate( 8deg) translateX( 8px) translateY( 1px); }
          80% { transform: rotate(-4deg) translateX(-4px) translateY(-2px); }
          100%{ transform: rotate( 5deg) translateX( 5px) translateY( 3px); }
        }
        @keyframes dept-screen-shake {
          0%  { transform: translateX(0); }
          10% { transform: translateX(-8px) translateY(-4px); }
          20% { transform: translateX( 7px) translateY( 3px); }
          30% { transform: translateX(-6px) translateY(-2px); }
          40% { transform: translateX( 5px) translateY( 4px); }
          50% { transform: translateX(-4px) translateY(-1px); }
          60% { transform: translateX( 3px) translateY( 2px); }
          70% { transform: translateX(-2px) translateY(-3px); }
          80% { transform: translateX( 2px) translateY( 1px); }
          90% { transform: translateX(-1px) translateY(-1px); }
          100%{ transform: translateX(0); }
        }
        @keyframes dept-puff {
          0%   { transform: scale(1) translateY(0);    opacity: 0.8; }
          60%  { transform: scale(2.5) translateY(-10px); opacity: 0.5; }
          100% { transform: scale(4) translateY(-20px);  opacity: 0;   }
        }
        @keyframes dept-modal-in {
          0%   { transform: translate(-50%,-50%) scale(0.5) rotate(-5deg); opacity: 0; }
          70%  { transform: translate(-50%,-50%) scale(1.05) rotate(1deg);  opacity: 1; }
          100% { transform: translate(-50%,-50%) scale(1) rotate(0deg);    opacity: 1; }
        }
      `}</style>

    </Layout>
  );
};

export default Departments;
