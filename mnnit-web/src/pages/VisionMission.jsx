import React, { useState, useEffect, useRef, useCallback } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* ── The actual content — laid out normally inside the zoomed frame ── */
const Content = () => (
  <div style={{ padding: '28px 32px', fontFamily: 'Arial, sans-serif', fontSize: 14, lineHeight: 1.9, color: '#333', minWidth: 600 }}>
    <h2 style={{ color: '#003580', fontSize: 20, letterSpacing: '0.08em', borderBottom: '2px solid #35b0bd', paddingBottom: 6, marginBottom: 14 }}>
      VISION
    </h2>
    <p style={{ marginBottom: 28 }}>
      To attain a distinct identity for the Institute through technology innovation,
      knowledge creation and dissemination for the benefit of the society.
    </p>

    <h2 style={{ color: '#003580', fontSize: 20, letterSpacing: '0.08em', borderBottom: '2px solid #35b0bd', paddingBottom: 6, marginBottom: 14 }}>
      MISSION
    </h2>
    <ul style={{ paddingLeft: 24, marginBottom: 28 }}>
      <li style={{ marginBottom: 10 }}>
        To nurture an eco system for continuous enhancement of value based teaching
        and learning process in the emerging areas of technology.
      </li>
      <li style={{ marginBottom: 10 }}>
        To train quality human and knowledge resources in the service of society.
      </li>
      <li style={{ marginBottom: 10 }}>
        To develop sustainable products and technologies.
      </li>
    </ul>

    <h2 style={{ color: '#003580', fontSize: 20, letterSpacing: '0.08em', borderBottom: '2px solid #35b0bd', paddingBottom: 6, marginBottom: 14 }}>
      VISION: 2025
    </h2>
    <p style={{ color: '#888', fontStyle: 'italic' }}>
      Content forthcoming. Please check back never.
    </p>
  </div>
);

/* ── Magnifier frame ─────────────────────────────────────────
   The content div is rendered at a large fixed size inside an
   overflow:hidden viewport. The user moves the mouse to pan,
   but the zoom level and pan sensitivity keep randomising,
   making it impossible to read comfortably.
─────────────────────────────────────────────────────────── */
const FRAME_W = 680;   // visible viewport width
const FRAME_H = 400;   // visible viewport height
const CONTENT_W = 900; // actual content canvas width
const CONTENT_H = 700; // actual content canvas height

function MagnifierFrame() {
  const frameRef   = useRef(null);
  const [ox, setOx] = useState(0);   // pan offset X
  const [oy, setOy] = useState(0);   // pan offset Y
  const [zoom, setZoom]     = useState(2.2);
  const [sens, setSens]     = useState(1.0);  // pan sensitivity multiplier
  const [invert, setInvert] = useState(false); // occasionally invert pan direction

  /* Randomise zoom + sensitivity every 1.5–3s */
  useEffect(() => {
    let t;
    const schedule = () => {
      t = setTimeout(() => {
        setZoom(1.6 + Math.random() * 2.2);           // 1.6× – 3.8×
        setSens(0.4 + Math.random() * 3.5);           // 0.4 – 4× sensitivity
        setInvert(Math.random() < 0.3);               // 30% chance of inverted pan
        schedule();
      }, 1500 + Math.random() * 1500);
    };
    schedule();
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = useCallback((e) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;

    // Normalised mouse position within frame (0–1)
    const nx = (e.clientX - rect.left)  / rect.width;
    const ny = (e.clientY - rect.top)   / rect.height;

    // How much of the zoomed content overflows the frame
    const overflowX = CONTENT_W * zoom - FRAME_W;
    const overflowY = CONTENT_H * zoom - FRAME_H;

    const dir = invert ? -1 : 1;
    const rawX = nx * overflowX * sens * dir;
    const rawY = ny * overflowY * sens * dir;

    // Clamp so content doesn't go fully out of frame
    setOx(-Math.max(0, Math.min(overflowX, rawX)));
    setOy(-Math.max(0, Math.min(overflowY, rawY)));
  }, [zoom, sens, invert]);

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      style={{
        width:    FRAME_W,
        height:   FRAME_H,
        overflow: 'hidden',
        border:   '3px solid #003580',
        borderRadius: 4,
        cursor:   'crosshair',
        position: 'relative',
        background: '#f9f9f9',
        userSelect: 'none',
      }}
    >
      {/* Zoomed + panned content */}
      <div
        style={{
          position:  'absolute',
          top:       oy,
          left:      ox,
          width:     CONTENT_W,
          height:    CONTENT_H,
          transform: `scale(${zoom})`,
          transformOrigin: '0 0',
          transition: 'transform 0.6s ease, top 0.05s linear, left 0.05s linear',
          pointerEvents: 'none',
        }}
      >
        <Content />
      </div>

      {/* Overlay hint */}
      <div style={{
        position: 'absolute', bottom: 6, right: 10,
        fontSize: 10, color: 'rgba(0,0,0,0.25)',
        fontFamily: 'Comic Sans MS, cursive',
        pointerEvents: 'none',
      }}>
        move mouse to read • sensitivity changes randomly
      </div>
    </div>
  );
}

const VisionMission = () => (
  <Layout>
      <CraneCollapse>
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <ShufflingSidebar />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '12px' }}>
            <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Vision &amp; Mission</h1>
          </div>

          <p style={{ fontSize: 11, color: '#888', marginBottom: 14, fontFamily: 'Comic Sans MS, cursive' }}>
            Move your mouse over the frame below to read the content.
            Zoom level and pan sensitivity update periodically.
          </p>

          <MagnifierFrame />
        </div>
      </div>
    </div>
      </CraneCollapse>
    </Layout>
);

export default VisionMission;

