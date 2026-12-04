/**
 * CraneCollapse.jsx
 * ─────────────────────────────────────────────────────────────
 * Drop-in component that wraps any page content and adds an
 * interactive construction crane at the top.
 *
 * Click / touch / press Enter on the crane → all direct children
 * of the content wrapper fall down with physics, then a
 * "Rebuild" button spring-restores everything.
 *
 * Usage:
 *   <CraneCollapse>
 *     <div>... page content ...</div>
 *   </CraneCollapse>
 *
 * The children are wrapped in a div (contentRef). Keep the page's
 * own max-width wrapper INSIDE as a single child so only it falls.
 * ─────────────────────────────────────────────────────────────
 */
import React, { useState, useRef, useEffect, useCallback } from 'react';

/* ── Inline SVG crane (no external asset needed) ─────────── */
const CraneSvg = () => (
  <svg viewBox="0 0 120 140" width="72" height="86" aria-hidden="true" style={{ display:'block' }}>
    <defs>
      <pattern id="cc-stripe" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
        <rect width="3" height="6" fill="#f5a623"/>
        <rect x="3" width="3" height="6" fill="#222"/>
      </pattern>
    </defs>
    {/* mast */}
    <rect x="52" y="40" width="16" height="90" fill="#f5a623" stroke="#c47d0e" strokeWidth="2" rx="2"/>
    {/* jib */}
    <rect x="10" y="38" width="100" height="10" fill="#f5a623" stroke="#c47d0e" strokeWidth="2" rx="2"/>
    {/* counter-jib */}
    <rect x="10" y="38" width="30" height="8" fill="#e08c10" stroke="#c47d0e" strokeWidth="1.5" rx="1"/>
    {/* cables */}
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
    {/* base + wheels */}
    <rect x="44" y="128" width="32" height="8" fill="#c47d0e" rx="2"/>
    <circle cx="52" cy="136" r="4" fill="#333"/>
    <circle cx="68" cy="136" r="4" fill="#333"/>
    {/* stripe */}
    <rect x="52" y="90" width="16" height="6" fill="url(#cc-stripe)"/>
  </svg>
);

/* ── Seeded pseudo-random for consistent per-element physics ─ */
const sr = (seed) => { const x = Math.sin(seed+1)*10000; return x-Math.floor(x); };

const physics = (i) => ({
  fallDuration: 600 + sr(i*7.3+1.1)*700,
  delay:        i*55 + sr(i*3.1+5.7)*110,
  rotEnd:       (sr(i*11.9+2.3)-0.5)*180,
  driftX:       (sr(i*5.5+8.1)-0.5)*150,
  bounce:       20 + sr(i*4.2+3.3)*40,
});

const KEYFRAMES = `
  @keyframes cc-idle  { 0%,100%{transform:rotate(-2deg) translateX(-2px)} 50%{transform:rotate(2deg) translateX(2px)} }
  @keyframes cc-shake { 0%{transform:rotate(-6deg) translateX(-6px)} 20%{transform:rotate(7deg) translateX(7px)} 40%{transform:rotate(-5deg) translateX(-5px)} 60%{transform:rotate(8deg) translateX(8px)} 80%{transform:rotate(-4deg) translateX(-4px)} 100%{transform:rotate(5deg) translateX(5px)} }
  @keyframes cc-screen{ 0%{transform:translateX(0)} 10%{transform:translateX(-8px) translateY(-4px)} 20%{transform:translateX(7px) translateY(3px)} 30%{transform:translateX(-6px) translateY(-2px)} 40%{transform:translateX(5px) translateY(4px)} 60%{transform:translateX(3px) translateY(2px)} 80%{transform:translateX(2px) translateY(1px)} 100%{transform:translateX(0)} }
  @keyframes cc-puff  { 0%{transform:scale(1) translateY(0);opacity:.8} 60%{transform:scale(2.5) translateY(-10px);opacity:.5} 100%{transform:scale(4) translateY(-20px);opacity:0} }
  @keyframes cc-modal { 0%{transform:translate(-50%,-50%) scale(0.5) rotate(-6deg);opacity:0} 70%{transform:translate(-50%,-50%) scale(1.04) rotate(1deg);opacity:1} 100%{transform:translate(-50%,-50%) scale(1) rotate(0);opacity:1} }
`;

export default function CraneCollapse({ children }) {
  const [phase, setPhase] = useState('idle');
  // 'idle' | 'shaking' | 'falling' | 'fallen' | 'rebuilding'
  const phaseRef   = useRef('idle');
  const contentRef = useRef(null);

  const setP = (p) => { phaseRef.current = p; setPhase(p); };

  /* Screen shake */
  const shakeScreen = useCallback(() => {
    const main = document.getElementById('maincontent');
    if (!main) return;
    main.style.animation = 'cc-screen 0.4s ease';
    main.addEventListener('animationend', () => { main.style.animation = ''; }, { once:true });
  }, []);

  /* Dust puff */
  const puff = useCallback((el) => {
    const r = el.getBoundingClientRect();
    const d = document.createElement('div');
    d.style.cssText = `position:fixed;left:${r.left+r.width/2-20}px;top:${r.bottom-10}px;width:40px;height:20px;border-radius:50%;background:radial-gradient(ellipse,rgba(180,140,80,.7) 0%,transparent 70%);pointer-events:none;z-index:9000;animation:cc-puff .6s ease-out forwards;`;
    document.body.appendChild(d);
    setTimeout(() => d.remove(), 700);
  }, []);

  /* ── DROP ── */
  const drop = useCallback(() => {
    if (phaseRef.current !== 'idle') return;
    setP('shaking');
    setTimeout(() => {
      if (!contentRef.current) return;
      setP('falling');
      shakeScreen();
      const kids = Array.from(contentRef.current.children);
      const vh   = window.innerHeight;
      kids.forEach((el, i) => {
        const rect  = el.getBoundingClientRect();
        const ph    = physics(i);
        const tY    = Math.max(vh - rect.height + 10 - rect.top, 60);
        el.style.position   = 'relative';
        el.style.willChange = 'transform,opacity';
        el.style.zIndex     = String(100 - i);
        const anim = el.animate([
          { transform:'translateY(0) translateX(0) rotate(0deg)', offset:0 },
          { transform:`translateY(${tY*.6}px) translateX(${ph.driftX*.4}px) rotate(${ph.rotEnd*.4}deg)`, offset:.6 },
          { transform:`translateY(${tY+ph.bounce}px) translateX(${ph.driftX}px) rotate(${ph.rotEnd}deg)`, offset:.85 },
          { transform:`translateY(${tY-ph.bounce*.3}px) translateX(${ph.driftX}px) rotate(${ph.rotEnd*.9}deg)`, offset:.93 },
          { transform:`translateY(${tY}px) translateX(${ph.driftX}px) rotate(${ph.rotEnd}deg)`, offset:1 },
        ], { duration:ph.fallDuration, delay:ph.delay, fill:'forwards', easing:'cubic-bezier(.55,0,1,1)' });
        anim.addEventListener('finish', () => puff(el), { once:true });
      });
      const last = kids.reduce((m,_,i) => { const ph=physics(i); return Math.max(m, ph.delay+ph.fallDuration); }, 0);
      setTimeout(() => setP('fallen'), last + 200);
    }, 550);
  }, [shakeScreen, puff]);

  /* ── REBUILD ── */
  const rebuild = useCallback(() => {
    if (!contentRef.current) return;
    setP('rebuilding');
    const kids = Array.from(contentRef.current.children);
    kids.forEach((el, i) => {
      el.getAnimations().forEach(a => a.cancel());
      el.animate([
        { transform: 'translateY(80px) rotate(10deg)', opacity:'0.3', offset:0 },
        { transform: 'translateY(-8px) rotate(-1deg)',  opacity:'1',   offset:.75 },
        { transform: 'translateY(3px) rotate(.3deg)',   opacity:'1',   offset:.9 },
        { transform: 'translateY(0) rotate(0)',          opacity:'1',   offset:1 },
      ], { duration:500+i*60, delay:i*50, fill:'forwards', easing:'cubic-bezier(.34,1.56,.64,1)' })
        .addEventListener('finish', () => {
          el.style.transform = el.style.position = el.style.willChange = el.style.zIndex = el.style.opacity = '';
        }, { once:true });
    });
    const total = 500 + (kids.length-1)*60 + (kids.length-1)*50 + 100;
    setTimeout(() => setP('idle'), total);
  }, []);

  /* keyboard */
  const onKey = useCallback((e) => {
    if (e.key==='Enter'||e.key===' ') { e.preventDefault(); drop(); }
  }, [drop]);

  useEffect(() => () => {}, []);

  return (
    <>
      <style>{KEYFRAMES}</style>

      {/* ── Crane strip ── */}
      <div style={{ display:'flex', flexDirection:'column', alignItems:'center', padding:'14px 0 4px', background:'repeating-linear-gradient(45deg,#f9f9f9 0,#f9f9f9 8px,#f0f0f0 8px,#f0f0f0 16px)', borderBottom:'3px dashed #f5a623', position:'relative', overflow:'hidden' }}>
        {/* hazard tape top */}
        <div style={{ position:'absolute', top:0, left:0, right:0, height:'5px', background:'repeating-linear-gradient(90deg,#f5a623 0,#f5a623 20px,#111 20px,#111 40px)' }}/>

        {/* label */}
        <div style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#c47d0e', marginBottom:'4px', letterSpacing:'2px', textTransform:'uppercase', opacity: phase==='idle'?1:.4, transition:'opacity .3s' }}>
          {phase==='idle'      && '⬇ Click crane to demolish page ⬇'}
          {phase==='shaking'   && '⚠ STRUCTURAL INTEGRITY FAILING ⚠'}
          {phase==='falling'   && '💥 TIMBER!!! 💥'}
          {phase==='fallen'    && '🏗 Under construction... literally.'}
          {phase==='rebuilding'&& '🔧 Rebuilding...'}
        </div>

        {/* THE CRANE */}
        <div
          role="button" tabIndex={0} aria-label="Click crane to collapse page content"
          onClick={drop}
          onTouchStart={(e) => { e.preventDefault(); drop(); }}
          onKeyDown={onKey}
          style={{
            cursor: phase==='idle'?'pointer':'not-allowed',
            userSelect:'none', display:'inline-block',
            animation:
              phase==='idle'    ? 'cc-idle .3s ease-in-out infinite'   :
              phase==='shaking' ? 'cc-shake .12s ease-in-out infinite' : 'none',
            filter: phase==='idle'
              ? 'drop-shadow(0 4px 8px rgba(0,0,0,.25))'
              : phase==='shaking'
              ? 'drop-shadow(0 0 12px rgba(255,100,0,.9)) brightness(1.3)'
              : 'grayscale(.5) opacity(.5)',
            transition:'filter .2s, transform .2s',
            transformOrigin:'bottom center',
          }}
          onMouseEnter={e => {
            if (phase!=='idle') return;
            e.currentTarget.style.filter='drop-shadow(0 0 12px rgba(245,166,35,.9)) brightness(1.15)';
            e.currentTarget.style.transform='scale(1.08)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.filter='drop-shadow(0 4px 8px rgba(0,0,0,.25))';
            e.currentTarget.style.transform='';
          }}
        >
          <CraneSvg/>
        </div>

        {phase==='idle' && (
          <div style={{ fontFamily:'Comic Sans MS,cursive', fontSize:'8px', color:'#aaa', marginTop:'2px', animation:'blink-chaos 2s step-end infinite' }}>
            ☞ hover me ☜
          </div>
        )}

        {/* hazard tape bottom */}
        <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'5px', background:'repeating-linear-gradient(90deg,#f5a623 0,#f5a623 20px,#111 20px,#111 40px)' }}/>
      </div>

      {/* ── Fallen modal ── */}
      {phase==='fallen' && (
        <div style={{ position:'fixed', top:'50%', left:'50%', transform:'translate(-50%,-50%)', zIndex:9999, background:'linear-gradient(135deg,#1a0a00,#3d1f00)', border:'5px ridge #f5a623', boxShadow:'0 0 60px rgba(245,166,35,.6)', padding:'32px 40px', textAlign:'center', maxWidth:'440px', width:'90vw', animation:'cc-modal .4s cubic-bezier(.34,1.56,.64,1)' }}>
          <div style={{ fontSize:'48px', marginBottom:'10px' }}>🏗️💥</div>
          <div style={{ fontFamily:'Impact,fantasy', fontSize:'20px', letterSpacing:'3px', color:'#f5a623', textTransform:'uppercase', marginBottom:'8px', textShadow:'0 0 20px rgba(245,166,35,.8)' }}>Under construction...</div>
          <div style={{ fontFamily:'Comic Sans MS,cursive', fontSize:'14px', color:'#ffdd88', marginBottom:'6px' }}>literally.</div>
          <div style={{ fontFamily:'Courier New,monospace', fontSize:'10px', color:'#888', marginBottom:'24px', lineHeight:1.6 }}>
            Structural damage: 100%<br/>Repair time: 3–5 academic years<br/>Casualties: 0 (crane is fine)
          </div>
          <button onClick={rebuild} style={{ fontFamily:'Impact,fantasy', fontSize:'15px', letterSpacing:'2px', textTransform:'uppercase', color:'#000', background:'linear-gradient(135deg,#f5a623,#f0c040)', border:'3px outset #c47d0e', padding:'10px 28px', cursor:'pointer', boxShadow:'4px 4px 0 #000' }}
            onMouseEnter={e=>{e.currentTarget.style.transform='translateY(-2px)'}}
            onMouseLeave={e=>{e.currentTarget.style.transform=''}}>
            🔧 Rebuild
          </button>
        </div>
      )}

      {/* ── Page content wrapper ── */}
      <div
        ref={contentRef}
        style={{ overflow: (phase==='falling'||phase==='fallen') ? 'visible' : 'hidden' }}
      >
        {children}
      </div>
    </>
  );
}
