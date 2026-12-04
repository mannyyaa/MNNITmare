import React, { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

const STYLE = `
  @keyframes vg-static {
    0%,100% { opacity: 0.07; }
    25%     { opacity: 0.15; }
    50%     { opacity: 0.05; }
    75%     { opacity: 0.11; }
  }
  @keyframes vg-scanline {
    0%   { top: -10%; }
    100% { top: 110%; }
  }
  @keyframes vg-distort {
    0%,100% { transform: skewX(0deg) skewY(0deg); }
    5%      { transform: skewX(-1.5deg) skewY(0.3deg); }
    10%     { transform: skewX(1deg) skewY(-0.2deg); }
    50%     { transform: skewX(0.5deg) skewY(0deg); }
    80%     { transform: skewX(-0.8deg) skewY(0.1deg); }
  }
  @keyframes vg-label-flicker {
    0%,100% { opacity: 1; color: #c00; }
    30%     { opacity: 0.4; }
    31%     { opacity: 1; color: #ff0; }
    60%     { opacity: 0.7; color: #c00; }
  }
  @keyframes vg-volume-shake {
    0%,100% { transform: translateX(0); }
    25%     { transform: translateX(-3px); }
    75%     { transform: translateX(3px); }
  }
`;
if (!document.getElementById('vg-style')) {
  const tag = document.createElement('style');
  tag.id = 'vg-style';
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

/* ── Web Audio: obnoxious degraded-audio simulation ──────────
   Creates a heavily distorted, buzzing, clipping drone that
   simulates a blown speaker at max volume.                    */
function startAudioHell() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();

    // Create a harsh sawtooth oscillator (buzz)
    const makeOsc = (freq, type, gainVal) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type      = type;
      osc.frequency.value = freq;
      gain.gain.value     = gainVal;
      osc.connect(gain);
      return { osc, gain };
    };

    // Waveshaper for heavy clipping distortion
    const makeDistortion = (amount = 400) => {
      const ws = ctx.createWaveShaper();
      const n  = 256;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        curve[i] = ((Math.PI + amount) * x) / (Math.PI + amount * Math.abs(x));
      }
      ws.curve = curve;
      ws.oversample = '4x';
      return ws;
    };

    const distort = makeDistortion(600);
    const masterGain = ctx.createGain();
    masterGain.gain.value = 1.8; // loud

    // Blend several harsh oscillators
    const oscs = [
      makeOsc(60,  'sawtooth',  0.5),  // low rumble
      makeOsc(120, 'square',    0.4),  // buzz
      makeOsc(180, 'sawtooth',  0.3),  // upper harmonic
      makeOsc(3000,'square',    0.08), // high-pitched whine
    ];

    oscs.forEach(({ osc, gain }) => {
      gain.connect(distort);
      osc.start();
    });

    distort.connect(masterGain);
    masterGain.connect(ctx.destination);

    return () => {
      oscs.forEach(({ osc }) => { try { osc.stop(); } catch(e){} });
      ctx.close();
    };
  } catch (e) {
    return () => {};
  }
}

export default function VideoGallery() {
  const [started, setStarted] = useState(false);
  const stopAudio = useRef(null);

  const handleStart = () => {
    setStarted(true);
    stopAudio.current = startAudioHell();
  };

  // Cleanup on unmount
  useEffect(() => () => stopAudio.current?.(), []);

  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#1a0000', color: '#ff4444', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', animation: 'vg-label-flicker 1.5s infinite steps(1)' }}>
                📼 Video Gallery — CAUTION: LOUD
              </h1>
            </div>

            {!started ? (
              <div style={{ textAlign: 'center', padding: '48px 16px' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>📢</div>
                <p style={{ fontSize: 14, color: '#555', marginBottom: 6 }}>
                  This video plays with extremely high volume and severely degraded audio quality.
                </p>
                <p style={{ fontSize: 11, color: '#aaa', marginBottom: 24, fontFamily: 'Comic Sans MS, cursive' }}>
                  We recommend turning your speakers down. We also recommend you don't click this button.
                </p>
                <button
                  onClick={handleStart}
                  style={{
                    padding: '12px 32px', fontSize: 16, fontWeight: 'bold',
                    background: '#c00', color: '#fff', border: 'none',
                    borderRadius: 6, cursor: 'pointer',
                    boxShadow: '0 4px 16px rgba(200,0,0,0.4)',
                  }}
                >
                  ▶ Play Anyway
                </button>
              </div>
            ) : (
              <div>
                {/* Volume warning */}
                <div style={{
                  background: '#fff3cd', border: '1px solid #ffc107',
                  borderRadius: 4, padding: '6px 12px', marginBottom: 12,
                  fontSize: 11, color: '#856404', fontFamily: 'Comic Sans MS, cursive',
                  animation: 'vg-volume-shake 0.4s infinite',
                  display: 'flex', alignItems: 'center', gap: 8,
                }}>
                  🔊🔊🔊 Audio is running at maximum distortion. This is by design.
                </div>

                {/* Video with visual degradation overlays */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  paddingBottom: '56.25%', // 16:9
                  animation: 'vg-distort 3s infinite linear',
                }}>
                  {/* The YouTube iframe */}
                  <iframe
                    style={{
                      position: 'absolute', inset: 0,
                      width: '100%', height: '100%',
                      border: 'none',
                      filter: 'contrast(1.6) saturate(0.4) brightness(0.85)',
                    }}
                    src="https://www.youtube.com/embed/Dh2LJpaHY2w?autoplay=1&vq=tiny&controls=1"
                    title="MNNIT Video Gallery"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />

                  {/* Static noise overlay */}
                  <div style={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
                    background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                    backgroundSize: 'cover',
                    mixBlendMode: 'overlay',
                    animation: 'vg-static 0.08s infinite steps(1)',
                  }} />

                  {/* Scanline sweep */}
                  <div style={{
                    position: 'absolute', left: 0, right: 0, height: '8%',
                    background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.06), transparent)',
                    pointerEvents: 'none',
                    animation: 'vg-scanline 1.8s linear infinite',
                  }} />

                  {/* Scanlines pattern */}
                  <div style={{
                    position: 'absolute', inset: 0, pointerEvents: 'none',
                    background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 3px)',
                  }} />

                  {/* VHS corner label */}
                  <div style={{
                    position: 'absolute', top: 8, left: 8, pointerEvents: 'none',
                    fontFamily: 'Courier New, monospace', fontSize: 11,
                    color: '#0f0', background: 'rgba(0,0,0,0.6)',
                    padding: '2px 6px', borderRadius: 2,
                    animation: 'vg-label-flicker 0.8s infinite steps(1)',
                  }}>
                    SP ● REC &nbsp; 00:00:00
                  </div>
                </div>

                {/* Audio description */}
                <div style={{ marginTop: 10, fontSize: 11, color: '#888', fontStyle: 'italic', textAlign: 'center' }}>
                  Audio: 4-oscillator distortion engine running at 180% gain through a 600-unit waveshaper clipper.
                  YouTube volume is set to max. We are sorry.
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
