/**
 * Contact.jsx
 * Globe → India → Campus scroll journey.
 * 15 scroll steps, no buttons. Final step = real pannable campus map.
 */
import React, { useState, useRef, useEffect, useCallback } from 'react';
import Layout from '../components/Layout.jsx';

/* ─── SCROLL STEPS (0 = whole earth, 14 = campus map unlocked) ─── */
const TOTAL_STEPS = 15;

const STEP_DATA = [
  { label: 'Earth',           zoom: 1,  taunt: 'You are looking at the entire planet. MNNIT is somewhere on it. Scroll down.' },
  { label: 'Earth (closer)',  zoom: 2,  taunt: 'Still the whole planet. You can see clouds. MNNIT cannot be seen from clouds.' },
  { label: 'Eastern Hemisphere', zoom: 3, taunt: 'Asia is now technically visible. So is literally half the world.' },
  { label: 'South Asia',      zoom: 4,  taunt: 'You can see the Indian subcontinent. Narrowed it down to 1.9 billion people.' },
  { label: 'India',           zoom: 5,  taunt: 'India is fully visible. 28 states, 8 UTs, and ONE MNNIT. Keep going.' },
  { label: 'North India',     zoom: 6,  taunt: 'Northern India. The Gangetic plain. You\'re getting warmer. Scroll.' },
  { label: 'Uttar Pradesh',   zoom: 7,  taunt: 'UP is visible. 240 million people, one MNNIT. The odds are improving.' },
  { label: 'Prayagraj region',zoom: 8,  taunt: 'You can see Prayagraj / Allahabad. The Sangam is nearby. So is MNNIT.' },
  { label: 'Prayagraj',       zoom: 9,  taunt: 'You can see the city. MNNIT is in the Teliarganj area. Bottom left-ish.' },
  { label: 'Teliarganj area', zoom: 10, taunt: 'Very close. Can you smell the hostel mess food from here?' },
  { label: 'Campus vicinity', zoom: 11, taunt: 'The campus is RIGHT THERE. Just out of frame. Scroll one more time.' },
  { label: 'Campus boundary', zoom: 12, taunt: 'THE GATES ARE VISIBLE. One final scroll to unlock the actual map.' },
  { label: 'Main gate area',  zoom: 13, taunt: 'You can almost count the trees. SO CLOSE. Keep scrolling.' },
  { label: 'Campus approach', zoom: 14, taunt: '🔓 Unlocking campus map... prepare yourself...' },
  { label: 'MNNIT Campus',    zoom: 18, taunt: '🎉 FOUND IT. All 15 scrolls were worth it. (The map is now live and pannable.)' },
];

/* ─── SVG GLOBE that morphs through the 15 stages ─── */
function GlobeSvg({ step }) {
  const pct    = step / (TOTAL_STEPS - 1);  // 0 → 1
  const isFinal = step >= TOTAL_STEPS - 1;

  /* viewBox "zooms in" toward India coords as step increases */
  /* at step 0: whole globe; at step 12: just a small patch */
  const scale  = 1 + pct * 14;             // 1× → 15×
  const tx     = -(pct * 55);              // pan east toward India
  const ty     = -(pct * 10);             // pan slightly south

  /* continent opacity: other landmasses fade, India stays */
  const othersAlpha = Math.max(0, 1 - pct * 2.5);
  const indiaScale  = 1 + pct * 0.6;

  /* grid lines fade as we zoom in */
  const gridAlpha = Math.max(0, 1 - pct * 3);

  /* pin appears at step 10 */
  const showPin = step >= 10;
  const pinOpacity = step >= 10 ? Math.min(1, (step - 10) * 0.4) : 0;

  /* crosshair target appears at steps 8-14 */
  const showTarget = step >= 8 && step < TOTAL_STEPS - 1;
  const targetPulse = `ct-pulse ${1 - pct * 0.5}s ease-in-out infinite`;

  return (
    <svg
      viewBox={`${-tx} ${-ty} ${200/scale} ${200/scale}`}
      width="260" height="260"
      style={{ display:'block', margin:'0 auto', transition:'all 0.6s cubic-bezier(0.25,0.46,0.45,0.94)' }}
    >
      <defs>
        <radialGradient id="globeGrad2" cx="38%" cy="32%">
          <stop offset="0%" stopColor="#64b5f6"/>
          <stop offset="60%" stopColor="#1565c0"/>
          <stop offset="100%" stopColor="#0d2a6e"/>
        </radialGradient>
        <radialGradient id="indiaGrad" cx="50%" cy="40%">
          <stop offset="0%" stopColor="#81c784"/>
          <stop offset="100%" stopColor="#2e7d32"/>
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
        <clipPath id="globe2">
          <circle cx="100" cy="100" r="88"/>
        </clipPath>
      </defs>

      {/* Ocean sphere */}
      <circle cx="100" cy="100" r="88" fill="url(#globeGrad2)" stroke="#0d47a1" strokeWidth="1.5"/>

      <g clipPath="url(#globe2)">
        {/* Grid lines (fade with zoom) */}
        <g opacity={gridAlpha}>
          {[-60,-30,0,30,60].map(lat => {
            const ry = Math.abs(lat) * 0.9;
            const rx = Math.sqrt(Math.max(0, 88*88 - ry*ry));
            return <ellipse key={lat} cx="100" cy={100+lat*0.9} rx={rx} ry="7" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.4"/>;
          })}
          {[0,30,60,90,120,150,180].map(lng => (
            <ellipse key={lng} cx="100" cy="100" rx={Math.abs(Math.cos(lng*Math.PI/180))*88} ry="88" fill="none" stroke="#ffffff" strokeWidth="0.3" opacity="0.3" transform={`rotate(${lng},100,100)`}/>
          ))}
        </g>

        {/* Other continents — fade out */}
        <g opacity={othersAlpha} fill="#5d8a5e" stroke="#2e5e30" strokeWidth="0.4">
          {/* Europe/Africa blob */}
          <ellipse cx="85" cy="78" rx="12" ry="20"/>
          <ellipse cx="87" cy="102" rx="10" ry="16"/>
          {/* Americas */}
          <ellipse cx="45" cy="75" rx="11" ry="22"/>
          <ellipse cx="50" cy="105" rx="9" ry="18"/>
          {/* East Asia / SEA */}
          <ellipse cx="148" cy="72" rx="14" ry="12" opacity="0.9"/>
          <ellipse cx="145" cy="90" rx="8" ry="10"/>
          {/* Australia */}
          <ellipse cx="148" cy="128" rx="11" ry="8"/>
        </g>

        {/* India — always present, grows with zoom */}
        <g transform={`translate(${100 + pct * 2}, ${100 + pct * 1}) scale(${indiaScale})`} style={{ transformOrigin:'0 0' }}>
          {/* peninsula */}
          <path d="M0,-22 L14,-18 L20,-8 L18,5 L10,20 L0,28 L-10,20 L-18,5 L-20,-8 L-14,-18 Z"
            fill="url(#indiaGrad)" stroke="#1b5e20" strokeWidth="0.6"/>
          {/* Sri Lanka */}
          <ellipse cx="6" cy="32" rx="3" ry="4" fill="#4caf50" opacity="0.8"/>
        </g>

        {/* Crosshair target that homes in on MNNIT */}
        {showTarget && (
          <g opacity={Math.min(1, (step - 8) * 0.35)} transform={`translate(${100 + pct*2}, ${100 + pct})`}>
            <circle r="12" fill="none" stroke="#f5a623" strokeWidth="1" strokeDasharray="4,3"
              style={{ animation: targetPulse }}/>
            <circle r="4" fill="none" stroke="#ff4444" strokeWidth="1.5"/>
            <line x1="-18" y1="0" x2="-7" y2="0" stroke="#f5a623" strokeWidth="1"/>
            <line x1="7" y1="0" x2="18" y2="0" stroke="#f5a623" strokeWidth="1"/>
            <line x1="0" y1="-18" x2="0" y2="-7" stroke="#f5a623" strokeWidth="1"/>
            <line x1="0" y1="7" x2="0" y2="18" stroke="#f5a623" strokeWidth="1"/>
          </g>
        )}

        {/* Campus pin */}
        {showPin && (
          <g opacity={pinOpacity} transform={`translate(${100 + pct*2}, ${100 + pct})`}>
            <circle r="5" fill="#ff1744" stroke="#fff" strokeWidth="1.5" filter="url(#glow)"/>
            <line x1="0" y1="5" x2="0" y2="14" stroke="#ff1744" strokeWidth="2"/>
            <rect x="4" y="-5" width="22" height="9" rx="2" fill="rgba(0,0,0,0.75)"/>
            <text x="6" y="2" fontSize="5" fill="#fff" fontFamily="monospace" fontWeight="bold">MNNIT</text>
          </g>
        )}

        {/* Atmospheric haze ring */}
        <circle cx="100" cy="100" r="88" fill="none" stroke="#64b5f6" strokeWidth="4" opacity="0.12"/>
      </g>

      {/* Globe outline */}
      <circle cx="100" cy="100" r="88" fill="none" stroke="#1565c0" strokeWidth="2"/>

      {/* Glare */}
      <ellipse cx="68" cy="65" rx="20" ry="13" fill="rgba(255,255,255,0.14)" transform="rotate(-20,68,65)"/>

      {/* Step label badge */}
      <rect x="5" y="5" width="82" height="14" rx="3" fill="rgba(0,0,0,0.65)"/>
      <text x="9" y="14.5" fontSize="7" fill="#00e5ff" fontFamily="monospace" letterSpacing="0.5">
        {`[${step+1}/${TOTAL_STEPS}] ${STEP_DATA[Math.min(step, TOTAL_STEPS-1)].label}`}
      </text>
    </svg>
  );
}

/* ─── Progress pip strip ─── */
function ProgressPips({ step }) {
  return (
    <div style={{ display:'flex', gap:4, justifyContent:'center', margin:'10px 0 6px' }}>
      {Array.from({length:TOTAL_STEPS},(_,i) => (
        <div key={i} style={{
          width: i === step ? 18 : 8,
          height: 8,
          borderRadius: 4,
          background: i < step ? '#00e5ff' : i === step ? '#f5a623' : '#1a3a5a',
          border: i === step ? '1px solid #fff' : '1px solid #0a2a4a',
          transition: 'all 0.3s ease',
        }}/>
      ))}
    </div>
  );
}

const CSS = `
  @keyframes ct-spin    { to { transform: rotate(360deg); } }
  @keyframes ct-pulse   { 0%,100%{transform:scale(1)} 50%{transform:scale(1.12)} }
  @keyframes ct-pop     { 0%{transform:scale(0.5);opacity:0} 70%{transform:scale(1.08);opacity:1} 100%{transform:scale(1);opacity:1} }
  @keyframes ct-fadein  { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes ct-scanin  { from{clip-path:inset(0 100% 0 0)} to{clip-path:inset(0 0% 0 0)} }
  @keyframes ct-bounce  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }

  .ct-scroll-hint {
    animation: ct-bounce 1.4s ease-in-out infinite;
    display: inline-block;
  }
  .ct-map-container {
    position: relative;
    overflow: hidden;
  }
  .ct-map-container iframe {
    display: block;
    border: 0;
    width: 100%;
    height: 400px;
  }
`;

export default function Contact() {
  const [step,     setStep]     = useState(0);
  const [tauntKey, setTauntKey] = useState(0);  // force taunt re-animation
  const mapSectionRef           = useRef(null);
  const scrollAccum             = useRef(0);     // accumulate scroll delta
  const lastScrollTime          = useRef(0);
  const isFinal                 = step >= TOTAL_STEPS - 1;
  const currentData             = STEP_DATA[Math.min(step, TOTAL_STEPS - 1)];

  /* ── Scroll wheel / trackpad handler ── */
  const handleWheel = useCallback((e) => {
    if (isFinal) return;              // at final step, let the iframe handle scroll
    e.preventDefault();

    const now = Date.now();
    // throttle: one step per 300ms minimum
    if (now - lastScrollTime.current < 300) return;

    scrollAccum.current += e.deltaY;

    if (scrollAccum.current > 40) {
      scrollAccum.current = 0;
      lastScrollTime.current = now;
      setStep(s => {
        const next = Math.min(s + 1, TOTAL_STEPS - 1);
        setTauntKey(k => k + 1);
        return next;
      });
    } else if (scrollAccum.current < -40) {
      scrollAccum.current = 0;
      lastScrollTime.current = now;
      setStep(s => Math.max(s - 1, 0));
    }
  }, [isFinal]);

  /* ── Touch swipe handler ── */
  const touchStart = useRef(null);
  const handleTouchStart = useCallback((e) => {
    touchStart.current = e.touches[0].clientY;
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (isFinal) return;
    if (touchStart.current === null) return;
    const delta = touchStart.current - e.touches[0].clientY;
    if (Math.abs(delta) < 30) return;
    e.preventDefault();
    touchStart.current = null;
    const now = Date.now();
    if (now - lastScrollTime.current < 300) return;
    lastScrollTime.current = now;
    if (delta > 0) {
      setStep(s => { setTauntKey(k => k + 1); return Math.min(s + 1, TOTAL_STEPS - 1); });
    } else {
      setStep(s => Math.max(s - 1, 0));
    }
  }, [isFinal]);

  /* ── Attach wheel listener to the globe section ── */
  useEffect(() => {
    const el = mapSectionRef.current;
    if (!el) return;
    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
    };
  }, [handleWheel, handleTouchStart, handleTouchMove]);

  /* ─── Campus map URL — fully interactive Google Maps embed ─── */
  const campusMapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1801.8817!2d81.8635!3d25.4918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f18!3m3!1m2!1s0x399accd11a09e2df%3A0x2e7bfcb8aefc0e88!2sMotilal%20Nehru%20National%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1699999999999`;

  return (
    <Layout>
      <style>{CSS}</style>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'20px 10px' }}>

        {/* title */}
        <div style={{ background:'#003580', color:'#fff', padding:'8px 12px', marginBottom:'16px' }}>
          <h1 style={{ margin:0, fontSize:'16px' }}>Contact Us</h1>
        </div>

        <div style={{ display:'flex', gap:'16px', flexWrap:'wrap' }}>

          {/* ── LEFT: Address + Key Contacts ── */}
          <div style={{ flex:1, minWidth:'280px' }}>
            <div style={{ border:'1px solid #ccc', marginBottom:'16px' }}>
              <div className="section-heading">Institute Address</div>
              <div style={{ padding:'14px', fontSize:'12.5px', lineHeight:'1.8', color:'#444' }}>
                <strong style={{ color:'#003580', fontSize:'14px' }}>
                  Motilal Nehru National Institute of Technology Allahabad
                </strong>
                <br/>(An Institute of National Importance)<br/><br/>
                Teliarganj, Prayagraj (Allahabad)<br/>
                Uttar Pradesh – 211 004<br/>India<br/><br/>
                <div style={{ display:'flex', flexDirection:'column', gap:'5px' }}>
                  <div><strong>Phone (EPABX):</strong> +91-532-2271200</div>
                  <div><strong>Fax:</strong> +91-532-2545341</div>
                  <div><strong>Email (Registrar):</strong>{' '}
                    <a href="mailto:registrar@mnnit.ac.in" style={{ color:'#003580' }}>registrar@mnnit.ac.in</a>
                  </div>
                  <div><strong>Website:</strong>{' '}
                    <a href="https://www.mnnit.ac.in" target="_blank" rel="noreferrer" style={{ color:'#003580' }}>www.mnnit.ac.in</a>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ border:'1px solid #ccc' }}>
              <div className="section-heading">Key Contacts</div>
              <table className="data-table" style={{ marginBottom:0 }}>
                <thead><tr><th>Designation</th><th>Phone</th><th>Email</th></tr></thead>
                <tbody>
                  {[
                    ['Director','0532-2271200','director@mnnit.ac.in'],
                    ['Registrar','0532-2271200','registrar@mnnit.ac.in'],
                    ['Dean (Academic)','0532-2271200','deanacademic@mnnit.ac.in'],
                    ['Dean (R&D)','0532-2271200','deanrnd@mnnit.ac.in'],
                    ['Dean (SW)','0532-2271200','deansw@mnnit.ac.in'],
                    ['Controller of Exam','0532-2271200','coe@mnnit.ac.in'],
                  ].map(([desg, phone, email], i) => (
                    <tr key={i} style={{ background: i%2===0?'#f5f8ff':'#fff' }}>
                      <td>{desg}</td>
                      <td>{phone}</td>
                      <td><a href={`mailto:${email}`} style={{ color:'#003580', fontSize:'11px' }}>{email}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── RIGHT: Globe scroll journey ── */}
          <div style={{ flex:1, minWidth:'300px' }}>
            <div style={{ border:'1px solid #ccc' }}>

              {/* header strip */}
              <div className="section-heading" style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                <span>Location Map</span>
                <span style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#aaa', fontWeight:'normal' }}>
                  {isFinal ? '📍 Campus unlocked' : `step ${step + 1} / ${TOTAL_STEPS}`}
                </span>
              </div>

              {/* ── GLOBE SECTION (steps 0–13) ── */}
              {!isFinal && (
                <div
                  ref={mapSectionRef}
                  style={{
                    background: 'linear-gradient(180deg,#000d1f 0%,#001a3a 100%)',
                    padding:'18px 14px 14px',
                    userSelect:'none',
                    cursor:'ns-resize',
                    touchAction:'none',
                  }}
                >
                  {/* hint */}
                  <div style={{ textAlign:'center', marginBottom:10, fontSize:'10px', color:'#4a7a9a', fontFamily:'Courier New,monospace', letterSpacing:1 }}>
                    <span className="ct-scroll-hint">↓</span>
                    {' '}SCROLL DOWN TO ZOOM IN{' '}
                    <span className="ct-scroll-hint">↓</span>
                  </div>

                  {/* SVG globe */}
                  <GlobeSvg step={step} />

                  {/* step pip strip */}
                  <ProgressPips step={step} />

                  {/* taunt message */}
                  <div
                    key={tauntKey}
                    style={{
                      fontFamily:'Comic Sans MS,cursive',
                      fontSize:'11px',
                      color: step >= 12 ? '#f5a623' : '#7ec8e3',
                      background:'rgba(0,0,0,0.5)',
                      border:`1px solid ${step >= 12 ? '#f5a623' : '#1a4a6a'}`,
                      padding:'9px 12px',
                      marginTop:10,
                      textAlign:'center',
                      lineHeight:1.6,
                      animation:'ct-fadein 0.4s ease',
                      minHeight:48,
                    }}
                  >
                    {currentData.taunt}
                  </div>

                  {/* steps remaining */}
                  <div style={{ textAlign:'center', marginTop:8, fontSize:'9px', color:'#2a5a7a', fontFamily:'monospace' }}>
                    {TOTAL_STEPS - 1 - step} scroll{TOTAL_STEPS - 1 - step !== 1 ? 's' : ''} to campus
                    {step === 0 && ' · scroll up to go back'}
                  </div>

                  {/* emergency skip — appears at step 8+ */}
                  {step >= 8 && (
                    <div style={{ textAlign:'center', marginTop:10 }}>
                      <button
                        onClick={() => { setStep(TOTAL_STEPS - 1); setTauntKey(k => k + 1); }}
                        style={{
                          fontFamily:'Courier New,monospace', fontSize:'9px',
                          background:'transparent', color:'#2a4a5a',
                          border:'1px dashed #2a4a5a', padding:'3px 10px',
                          cursor:'pointer',
                        }}
                      >
                        skip to campus (fine, whatever)
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* ── FINAL STEP: real pannable campus map ── */}
              {isFinal && (
                <div>
                  {/* celebration banner */}
                  <div style={{
                    background:'linear-gradient(90deg,#003580,#005cc8,#003580)',
                    padding:'10px 14px',
                    animation:'ct-pop 0.5s ease',
                    display:'flex', alignItems:'center', gap:10,
                  }}>
                    <span style={{ fontSize:20 }}>📍</span>
                    <div>
                      <div style={{ fontFamily:'Courier New,monospace', fontSize:'11px', color:'#fff', fontWeight:'bold', letterSpacing:1 }}>
                        MNNIT ALLAHABAD CAMPUS MAP
                      </div>
                      <div style={{ fontFamily:'Courier New,monospace', fontSize:'9px', color:'#88aacc' }}>
                        25.4918°N 81.8635°E · Pan &amp; zoom freely
                      </div>
                    </div>
                    <button
                      onClick={() => { setStep(0); setTauntKey(k => k + 1); }}
                      style={{
                        marginLeft:'auto', fontFamily:'Courier New,monospace', fontSize:'9px',
                        background:'transparent', color:'#88aacc',
                        border:'1px solid #2a5a9a', padding:'3px 8px', cursor:'pointer',
                      }}
                    >
                      🌍 start over
                    </button>
                  </div>

                  {/* live pannable Google Maps iframe */}
                  <div className="ct-map-container" style={{ animation:'ct-fadein 0.6s ease' }}>
                    <iframe
                      title="MNNIT Allahabad Campus"
                      src={campusMapUrl}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  <div style={{
                    background:'#f5f8ff', padding:'8px 12px', borderTop:'1px solid #dde',
                    fontFamily:'Courier New,monospace', fontSize:'9px', color:'#556',
                    textAlign:'center',
                  }}>
                    You scrolled {TOTAL_STEPS - 1} times to get here. The map was available on Google Maps all along.
                  </div>
                </div>
              )}
            </div>

            {/* How to reach */}
            <div style={{ border:'1px solid #ccc', marginTop:'12px' }}>
              <div className="section-heading">How to Reach</div>
              <div style={{ padding:'12px', fontSize:'12px', lineHeight:'1.7', color:'#444' }}>
                <strong style={{ color:'#003580' }}>By Air:</strong>
                <p style={{ margin:'4px 0 8px' }}>Prayagraj Airport (PAG) is ~20 km from campus. Taxis available.</p>
                <strong style={{ color:'#003580' }}>By Train:</strong>
                <p style={{ margin:'4px 0 8px' }}>Prayagraj Junction is ~8 km away. Auto-rickshaws direct to campus.</p>
                <strong style={{ color:'#003580' }}>By Road:</strong>
                <p style={{ margin:'4px 0 0' }}>Located at Teliarganj on the Allahabad–Rewa NH-30 highway.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </Layout>
  );
}
