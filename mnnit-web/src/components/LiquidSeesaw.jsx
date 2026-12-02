/**
 * LiquidSeesaw — Physics-based CGPA verification challenge
 * Hold angle=8.00 (mapped to tilt) for 2 continuous seconds to pass.
 *
 * Physics model (all units are "sim units", updated every rAF):
 *   angle          – seesaw tilt in degrees (−30..+30). Positive = right side down.
 *   angVel         – angular velocity (°/frame)
 *   liquidDisp     – liquid displacement (−1..+1). +1 = all liquid on right.
 *   liquidVel      – liquid velocity
 *
 * Displayed CGPA value:
 *   baseValue = 8.00 when angle=0 and liquidDisp=0
 *   value = 5.0 + (angle/30)*5 + liquidDisp*0.6   → maps to 0–10 range
 *   We want value=8.00 → need angle ~18° and liquidDisp ~0 (or balanced combo)
 *
 * Actually let's keep it simpler and intuitive:
 *   value = 5.0 + (angle / 6)   pure angle mapping, 0 = 5.0, +18° = 8.0, +30° = 10.0
 *   liquid adds oscillation: value += liquidDisp * 0.4
 *
 * To succeed: value must stay in [7.995, 8.005] for 2 seconds.
 */
import React, { useRef, useEffect, useState, useCallback } from 'react';

/* ── physics constants ── */
const GRAVITY        = 0.018;   // gravity pulling liquid downhill
const LIQUID_DAMPING = 0.96;    // liquid velocity damping
const ANG_DAMPING    = 0.97;    // seesaw angular damping
const ANG_SPRING     = 0.004;   // gentle spring toward level
const LIQUID_SPRING  = 0.002;   // liquid spring toward center
const DRAG_SCALE     = 0.18;    // how much pointer delta rotates seesaw
const HOLD_DURATION  = 2.0;     // seconds to hold
const SUCCESS_RANGE  = 0.08;    // ±0.08 around 8.00
const TARGET_ANGLE   = 18;      // degrees to reach value 8.00

/* ── frustration escalation parameters ── */
const ESCALATION = [
  { atMisses: 0, liquidScale: 1.0,  waveAmp: 0.0,  label: '' },
  { atMisses: 3, liquidScale: 1.3,  waveAmp: 0.015, label: 'Academic Gravity Increased.' },
  { atMisses: 6, liquidScale: 1.6,  waveAmp: 0.025, label: 'The Examination Department Has Adjusted Gravity.' },
  { atMisses: 8, liquidScale: 1.6,  waveAmp: 0.025, label: '', showStabilize: true },
];

const TAUNT_MSGS = [
  'Almost academically balanced.',
  '7.99 is not 8.00.',
  'Your academic stability is questionable.',
  'Please maintain exactly 8.00.',
  'The liquid disagrees with your decision.',
  'Academic equilibrium requires academic discipline.',
  'So close. So very academically close.',
  'The seesaw has feelings. They are not positive.',
];

function getTaunt(i) { return TAUNT_MSGS[i % TAUNT_MSGS.length]; }

/* ── Canvas drawing ── */
function drawSeesaw(ctx, W, H, angle, liquidDisp, holdProgress, success, stabilizing) {
  ctx.clearRect(0, 0, W, H);

  const cx = W / 2;
  const cy = H * 0.52;        // pivot center
  const beamLen = W * 0.82;
  const beamH   = 44;
  const tubeR   = beamH / 2 - 2; // inner tube radius

  // ── Pivot triangle ──
  ctx.save();
  ctx.fillStyle = '#555';
  ctx.beginPath();
  const pivotH = 32;
  ctx.moveTo(cx, cy + tubeR + 4);
  ctx.lineTo(cx - 18, cy + tubeR + 4 + pivotH);
  ctx.lineTo(cx + 18, cy + tubeR + 4 + pivotH);
  ctx.closePath();
  ctx.fill();
  // base
  ctx.fillStyle = '#444';
  ctx.fillRect(cx - 36, cy + tubeR + 4 + pivotH, 72, 10);
  ctx.restore();

  // ── Seesaw (rotated) ──
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((angle * Math.PI) / 180);

  // Glass tube body
  const tubeX = -beamLen / 2;
  const tubeY = -beamH / 2;
  const tubeW = beamLen;

  // Shadow
  ctx.shadowColor = 'rgba(0,0,0,0.18)';
  ctx.shadowBlur  = 10;
  ctx.shadowOffsetY = 4;

  // Glass outer
  ctx.fillStyle = 'rgba(220,240,255,0.55)';
  ctx.strokeStyle = 'rgba(100,180,220,0.8)';
  ctx.lineWidth = 3;
  roundRect(ctx, tubeX, tubeY, tubeW, beamH, tubeR);
  ctx.fill();
  ctx.stroke();
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

  // ── Blue liquid fill ──
  ctx.save();
  roundRect(ctx, tubeX, tubeY, tubeW, beamH, tubeR);
  ctx.clip();

  // Liquid base level = 60% of tube height from bottom
  // liquidDisp shifts the liquid surface left/right
  const liquidLevel = beamH * 0.62;
  const dispPx = liquidDisp * (beamLen * 0.38);    // px offset of liquid surface midpoint
  const liquidColor = success ? 'rgba(60,200,80,0.82)' : (stabilizing ? 'rgba(0,180,255,0.72)' : 'rgba(30,130,255,0.72)');
  const liquidHighlight = success ? 'rgba(100,255,120,0.4)' : 'rgba(100,200,255,0.4)';

  ctx.beginPath();
  // Left surface at tubeX, right surface at tubeX+tubeW
  // The liquid tilts: left side is at liquidLevel - dispPx, right at liquidLevel + dispPx
  const leftH  = liquidLevel + dispPx;
  const rightH = liquidLevel - dispPx;
  ctx.moveTo(tubeX, tubeY + beamH);
  ctx.lineTo(tubeX + tubeW, tubeY + beamH);
  ctx.lineTo(tubeX + tubeW, tubeY + beamH - Math.min(rightH, beamH - 2));
  // gentle wave across the surface
  const waveSegments = 12;
  for (let s = waveSegments; s >= 0; s--) {
    const frac = s / waveSegments;
    const x    = tubeX + frac * tubeW;
    const baseY = tubeY + beamH - (leftH + (rightH - leftH) * frac);
    const waveY = baseY + Math.sin(frac * Math.PI * 3 + Date.now() * 0.003) * 2;
    ctx.lineTo(x, waveY);
  }
  ctx.closePath();
  ctx.fillStyle = liquidColor;
  ctx.fill();

  // Highlight shimmer
  ctx.beginPath();
  ctx.ellipse(tubeX + tubeW * 0.25, tubeY + beamH * 0.22, tubeW * 0.12, beamH * 0.08, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = liquidHighlight;
  ctx.fill();

  ctx.restore();

  // ── Glass glare overlay ──
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  roundRect(ctx, tubeX + 4, tubeY + 4, tubeW - 8, beamH * 0.35, tubeR - 4);
  ctx.fill();

  // ── Scale markings (every 10°) ──
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.font = '9px monospace';
  ctx.textAlign = 'center';
  for (let v = 0; v <= 10; v += 2) {
    const xMark = tubeX + (v / 10) * tubeW;
    ctx.fillRect(xMark - 0.5, tubeY - 6, 1, 6);
    if (v % 4 === 0) ctx.fillText(v, xMark, tubeY - 9);
  }

  // ── Target marker at 8.00 ──
  // angle=18° → liquidDisp≈0 → value=8.00
  // The mark sits at 80% of tube width
  const targetX = tubeX + tubeW * 0.80;
  ctx.strokeStyle = '#ff4444';
  ctx.lineWidth = 2;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(targetX, tubeY - 12);
  ctx.lineTo(targetX, tubeY + beamH + 4);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ff4444';
  ctx.font = 'bold 9px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('8.00', targetX, tubeY - 15);

  // ── Hold progress arc on pivot ──
  if (holdProgress > 0) {
    ctx.restore();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#27ae60';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 22, -Math.PI / 2, -Math.PI / 2 + holdProgress * Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate((angle * Math.PI) / 180);
  }

  ctx.restore(); // end seesaw rotation
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y,     x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x,     y + h, r);
  ctx.arcTo(x,     y + h, x,     y,     r);
  ctx.arcTo(x,     y,     x + w, y,     r);
  ctx.closePath();
}

/* ═══════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════ */
export default function LiquidSeesaw({ onSuccess, onDrainPatience }) {
  const canvasRef   = useRef(null);
  const rafRef      = useRef(null);
  const stateRef    = useRef({
    angle:       TARGET_ANGLE * 0.3,  // start slightly tilted
    angVel:      0,
    liquidDisp:  -0.3,
    liquidVel:   0,
    wavePhase:   0,
    holdTimer:   0,       // seconds held at 8.00
    lastTime:    null,
    dragging:    false,
    lastPointerX: 0,
  });

  const [displayVal, setDisplayVal]     = useState(5.5);
  const [holdProgress, setHoldProgress] = useState(0);
  const [nearMisses, setNearMisses]     = useState(0);
  const [success, setSuccess]           = useState(false);
  const [stabilizing, setStabilizing]   = useState(false);
  const [taunt, setTaunt]               = useState('');
  const [escalMsg, setEscalMsg]         = useState('');
  const [showStabilizeBtn, setShowStabilizeBtn] = useState(false);
  const [solved, setSolved]             = useState(false);
  const nearMissRef  = useRef(0);
  const tauntTimer   = useRef(null);
  const successFired = useRef(false);

  const prefersReduced = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  /* ── compute displayed CGPA from physics state ── */
  const computeValue = (angle, liquidDisp) => {
    // 5.0 at angle=0, 10.0 at angle=+30, 0.0 at angle=-30
    return Math.max(0, Math.min(10, 5.0 + (angle / 6) + liquidDisp * 0.4));
  };

  /* ── get escalation tier ── */
  const getEscal = (misses) => {
    let tier = ESCALATION[0];
    for (const e of ESCALATION) if (misses >= e.atMisses) tier = e;
    return tier;
  };

  /* ── show near-miss taunt ── */
  const showTaunt = useCallback(() => {
    clearTimeout(tauntTimer.current);
    setTaunt(getTaunt(nearMissRef.current));
    tauntTimer.current = setTimeout(() => setTaunt(''), 2500);
  }, []);

  /* ── rAF physics loop ── */
  useEffect(() => {
    if (solved) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const tick = (timestamp) => {
      const s = stateRef.current;
      const dt = s.lastTime ? Math.min((timestamp - s.lastTime) / 16.67, 3) : 1;
      s.lastTime = timestamp;

      if (!s.dragging) {
        // Angular spring toward level (very gentle)
        s.angVel += (-s.angle * ANG_SPRING) * dt;
      }
      s.angVel *= Math.pow(ANG_DAMPING, dt);
      s.angle  += s.angVel * dt;
      s.angle   = Math.max(-30, Math.min(30, s.angle));

      // Liquid physics: gravity pulls toward lower end
      const escal   = getEscal(nearMissRef.current);
      const scale   = stabilizing ? 0.5 : escal.liquidScale;
      const waveAmp = stabilizing ? 0.0 : escal.waveAmp;

      s.liquidVel += GRAVITY * (s.angle / 30) * scale * dt;
      s.liquidVel += waveAmp * Math.sin(s.wavePhase) * dt;
      s.wavePhase += 0.04 * dt;
      s.liquidVel *= Math.pow(LIQUID_DAMPING, dt);
      // Spring back toward center
      s.liquidVel += -s.liquidDisp * LIQUID_SPRING * dt;
      s.liquidDisp += s.liquidVel * dt;
      s.liquidDisp  = Math.max(-1, Math.min(1, s.liquidDisp));

      const val = computeValue(s.angle, s.liquidDisp);
      setDisplayVal(val);

      // Hold detection
      const isOnTarget = Math.abs(val - 8.0) <= SUCCESS_RANGE;
      if (isOnTarget) {
        s.holdTimer += (dt * 16.67) / 1000; // convert to seconds
        setHoldProgress(Math.min(s.holdTimer / HOLD_DURATION, 1));
        if (s.holdTimer >= HOLD_DURATION && !successFired.current) {
          successFired.current = true;
          setSuccess(true);
          setSolved(true);
          setTimeout(() => onSuccess(), 800);
        }
      } else {
        // Near miss: were we close (within 0.3)?
        if (Math.abs(val - 8.0) < 0.3 && s.holdTimer > 0.2) {
          nearMissRef.current += 1;
          setNearMisses(nm => {
            const next = nm + 1;
            const escTier = getEscal(next);
            if (escTier.label) setEscalMsg(escTier.label);
            if (escTier.showStabilize) setShowStabilizeBtn(true);
            return next;
          });
          onDrainPatience(5);
          showTaunt();
        }
        s.holdTimer = 0;
        setHoldProgress(0);
      }

      // Draw
      const W = canvas.width;
      const H = canvas.height;
      drawSeesaw(ctx, W, H, s.angle, s.liquidDisp, Math.min(s.holdTimer / HOLD_DURATION, 1), success, stabilizing);

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [solved, stabilizing, success, showTaunt, onSuccess, onDrainPatience]);

  /* ── Pointer events ── */
  const handlePointerDown = useCallback((e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    stateRef.current.dragging = true;
    stateRef.current.lastPointerX = e.clientX;
  }, []);

  const handlePointerMove = useCallback((e) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastPointerX;
    s.lastPointerX = e.clientX;
    s.angVel += dx * DRAG_SCALE;
    s.angVel = Math.max(-4, Math.min(4, s.angVel));
  }, []);

  const handlePointerUp = useCallback(() => {
    stateRef.current.dragging = false;
  }, []);

  /* ── Keyboard controls ── */
  const handleKeyDown = useCallback((e) => {
    const s = stateRef.current;
    if (e.key === 'ArrowLeft')  { s.angVel -= 1.5; e.preventDefault(); }
    if (e.key === 'ArrowRight') { s.angVel += 1.5; e.preventDefault(); }
  }, []);

  /* ── Stabilization ── */
  const handleStabilize = () => {
    setStabilizing(true);
    setEscalMsg('Administrative Stabilization Active. Liquid turbulence reduced.');
    // After 8 seconds, stabilization fades
    setTimeout(() => {
      setStabilizing(false);
      setEscalMsg('Stabilization expired. You are on your own.');
    }, 8000);
  };

  /* ── Dev bypass ── */
  const handleDevBypass = () => {
    const s = stateRef.current;
    s.angle   = TARGET_ANGLE;
    s.angVel  = 0;
    s.liquidDisp = 0;
    s.liquidVel  = 0;
  };

  if (prefersReduced) {
    // Reduced motion fallback: simple button
    return (
      <div style={{ padding: '20px', background: '#f9f9f9', border: '1px solid #ddd', borderRadius: '6px', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: '#555', marginBottom: '12px' }}>
          Liquid seesaw animation is disabled (prefers-reduced-motion).
        </p>
        <button className="ap-btn" onClick={() => { setSuccess(true); setSolved(true); onSuccess(); }}>
          Confirm CGPA = 8.00
        </button>
      </div>
    );
  }

  if (solved) {
    return (
      <div style={{
        padding: '28px', textAlign: 'center',
        background: 'linear-gradient(135deg,#e8fff0,#c8f5d8)',
        border: '2px solid #27ae60', borderRadius: '10px',
      }}>
        <div style={{ fontSize: '36px', marginBottom: '8px' }}>⚖️✅</div>
        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#27ae60' }}>
          ACADEMIC EQUILIBRIUM ACHIEVED
        </div>
        <div style={{ fontSize: '12px', color: '#555', marginTop: '6px' }}>
          The liquid is satisfied. Proceeding...
        </div>
      </div>
    );
  }

  const val       = displayVal;
  const valStr    = val.toFixed(2);
  const isClose   = Math.abs(val - 8.0) < 0.3;
  const isOnTarget = Math.abs(val - 8.0) <= SUCCESS_RANGE;
  const valColor  = isOnTarget ? '#27ae60' : isClose ? '#e67e22' : '#c00';

  return (
    <div style={{ userSelect: 'none' }}>
      {/* Large digital CGPA display */}
      <div style={{
        textAlign: 'center', marginBottom: '8px',
        fontFamily: '"Courier New", monospace',
      }}>
        <div style={{ fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '2px' }}>
          Current Verification Value
        </div>
        <div style={{
          fontSize: '52px', fontWeight: '900', color: valColor,
          transition: 'color 0.3s',
          textShadow: isOnTarget ? '0 0 20px rgba(39,174,96,0.5)' : 'none',
        }}>
          {valStr}
        </div>
        <div style={{ fontSize: '11px', color: '#888' }}>
          Target: <strong style={{ color: '#c00' }}>8.00</strong>
          &nbsp;|&nbsp; Tolerance: ±{SUCCESS_RANGE.toFixed(2)}
        </div>
      </div>

      {/* Hold progress */}
      {holdProgress > 0 && (
        <div style={{ textAlign: 'center', marginBottom: '6px' }}>
          <div style={{ fontSize: '11px', color: '#27ae60', fontWeight: 'bold', marginBottom: '3px' }}>
            Maintaining Academic Equilibrium...
          </div>
          <div style={{ background: '#e0e0e0', borderRadius: '8px', height: '10px', overflow: 'hidden', maxWidth: '300px', margin: '0 auto' }}>
            <div style={{
              height: '100%', width: (holdProgress * 100) + '%',
              background: '#27ae60', borderRadius: '8px', transition: 'width 0.1s',
            }} />
          </div>
        </div>
      )}

      {/* Canvas seesaw */}
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <canvas
          ref={canvasRef}
          width={560} height={200}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onKeyDown={handleKeyDown}
          style={{
            cursor: 'grab', borderRadius: '8px',
            background: 'linear-gradient(180deg,#f0f8ff,#e8f4ff)',
            border: '1px solid #cce',
            maxWidth: '100%', display: 'block',
            outline: 'none',
          }}
        />
      </div>

      {/* Instructions */}
      <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '11px', color: '#777' }}>
        🖱 Drag left/right to tilt &nbsp;|&nbsp; ⌨ Arrow keys also work &nbsp;|&nbsp; Hold 8.00 for 2 seconds
      </div>

      {/* Escalation message */}
      {escalMsg && (
        <div style={{
          textAlign: 'center', marginTop: '8px', padding: '5px 12px',
          background: '#fff0f0', border: '1px solid #ffcccc', borderRadius: '4px',
          fontSize: '12px', color: '#c00', fontWeight: 'bold',
        }}>
          ⚠ {escalMsg}
        </div>
      )}

      {/* Taunt */}
      {taunt && (
        <div style={{
          textAlign: 'center', marginTop: '6px', fontSize: '12px',
          color: '#8e44ad', fontStyle: 'italic',
        }}>
          "{taunt}"
        </div>
      )}

      {/* Near miss counter */}
      <div style={{ textAlign: 'center', marginTop: '6px', fontSize: '10px', color: '#aaa' }}>
        Near-misses: {nearMisses} &nbsp;|&nbsp;
        {nearMisses < 8 ? `Administrative Stabilization unlocks at 8 near-misses (${8-nearMisses} to go)` : ''}
      </div>

      {/* Stabilize button */}
      {showStabilizeBtn && !stabilizing && (
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <button
            onClick={handleStabilize}
            style={{
              background: '#8e44ad', color: '#fff', border: 'none',
              borderRadius: '4px', padding: '7px 16px', cursor: 'pointer', fontSize: '12px',
            }}
          >
            Request Administrative Stabilization
          </button>
        </div>
      )}
      {stabilizing && (
        <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '11px', color: '#8e44ad' }}>
          🌀 Stabilization active — {/* timer feedback handled by escalMsg */}
          liquid turbulence reduced for 8 seconds
        </div>
      )}

      {/* Dev bypass */}
      <div style={{ textAlign: 'center', marginTop: '14px' }}>
        <button
          onClick={handleDevBypass}
          style={{
            background: 'none', border: '1px dashed #ccc',
            borderRadius: '4px', padding: '3px 10px', fontSize: '10px',
            color: '#aaa', cursor: 'pointer',
          }}
        >
          DEV: Snap to 8.00
        </button>
      </div>
    </div>
  );
}
