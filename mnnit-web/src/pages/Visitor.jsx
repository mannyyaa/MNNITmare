import React, { useEffect, useRef, useState } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

const SPOOKY_STYLE = `
  @keyframes spooky-flicker {
    0%,100% { opacity: 1;    filter: brightness(1)   contrast(1)   saturate(1)   hue-rotate(0deg); }
    5%       { opacity: 0.85; filter: brightness(0.7) contrast(1.4) saturate(0.2) hue-rotate(0deg); }
    6%       { opacity: 1;    filter: brightness(1)   contrast(1)   saturate(1); }
    15%      { opacity: 0.9;  filter: brightness(0.6) contrast(1.8) saturate(0)   hue-rotate(180deg); }
    16%      { opacity: 1;    filter: brightness(1)   contrast(1)   saturate(1)   hue-rotate(0deg); }
    45%      { opacity: 0.95; filter: brightness(0.8) contrast(1.3) saturate(0.3); }
    46%      { opacity: 1;    filter: brightness(1); }
    70%      { opacity: 0.7;  filter: brightness(0.5) contrast(2)   saturate(0)   hue-rotate(270deg); }
    71%      { opacity: 1;    filter: brightness(1)   contrast(1)   saturate(1)   hue-rotate(0deg); }
    88%      { opacity: 0.9;  filter: brightness(0.75) contrast(1.5) saturate(0.1); }
    89%      { opacity: 1;    filter: brightness(1); }
  }

  @keyframes spooky-glitch-r {
    0%,100% { clip-path: inset(30% 0 55% 0); transform: translate(-6px, 2px); opacity: 0; }
    8%,12%  { opacity: 0.7; }
    10%     { clip-path: inset(10% 0 70% 0); transform: translate(8px, -2px); }
    40%,44% { opacity: 0.5; clip-path: inset(60% 0 20% 0); transform: translate(-5px, 3px); }
    75%,78% { opacity: 0.6; clip-path: inset(80% 0 5% 0);  transform: translate(6px, -1px); }
  }

  @keyframes spooky-glitch-b {
    0%,100% { clip-path: inset(50% 0 35% 0); transform: translate(5px, -3px); opacity: 0; }
    8%,12%  { opacity: 0.6; }
    10%     { clip-path: inset(5% 0 80% 0);  transform: translate(-7px, 2px); }
    40%,44% { opacity: 0.4; clip-path: inset(70% 0 15% 0); transform: translate(4px, -4px); }
    75%,78% { opacity: 0.55; clip-path: inset(20% 0 60% 0); transform: translate(-6px, 2px); }
  }

  @keyframes spooky-vhs-scan {
    0%   { top: -20%; }
    100% { top: 110%; }
  }

  @keyframes spooky-eyes-pulse {
    0%,100% { opacity: 0;    transform: scale(0.8); }
    40%,60% { opacity: 0.85; transform: scale(1.1); }
  }

  @keyframes spooky-shadow-breathe {
    0%,100% { box-shadow: 0 0 10px 2px rgba(80,0,0,0.3),  0 0 30px 6px rgba(80,0,0,0.15); }
    50%      { box-shadow: 0 0 40px 12px rgba(180,0,0,0.5), 0 0 80px 24px rgba(80,0,0,0.3), 0 0 0 4px #300; }
  }

  @keyframes spooky-name-flicker {
    0%,100% { text-shadow: 0 0 8px #c00, 0 0 16px #600; color: #cc0000; }
    20%      { text-shadow: none; color: #333; }
    21%      { text-shadow: 0 0 8px #c00; color: #cc0000; }
    50%      { text-shadow: 0 0 20px #f00, 0 0 40px #900, 0 0 60px #300; color: #ff0000; }
    80%      { text-shadow: 0 0 4px #600; color: #990000; }
  }

  @keyframes spooky-static {
    0%,100% { opacity: 0.03; }
    25%     { opacity: 0.09; }
    50%     { opacity: 0.02; }
    75%     { opacity: 0.07; }
  }

  @keyframes spooky-vignette-pulse {
    0%,100% { opacity: 0.5; }
    50%      { opacity: 0.85; }
  }

  @keyframes spooky-title-shake {
    0%,100% { transform: translate(0,0) rotate(0deg); }
    10%     { transform: translate(-2px,1px) rotate(-0.5deg); }
    20%     { transform: translate(2px,-1px) rotate(0.5deg); }
    30%     { transform: translate(-1px,2px) rotate(-0.3deg); }
    90%     { transform: translate(1px,-1px) rotate(0.2deg); }
  }

  @keyframes spooky-float {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-6px); }
  }
`;

if (!document.getElementById('spooky-style')) {
  const tag = document.createElement('style');
  tag.id = 'spooky-style';
  tag.textContent = SPOOKY_STYLE;
  document.head.appendChild(tag);
}

function SpookyImage() {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        position: 'relative',
        width: 280,
        flexShrink: 0,
        animation: 'spooky-float 4s ease-in-out infinite',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Breathing red shadow frame */}
      <div style={{
        position: 'relative',
        width: 280,
        height: 340,
        animation: 'spooky-shadow-breathe 3s ease-in-out infinite',
        borderRadius: 4,
        overflow: 'hidden',
      }}>
        {/* Base image — flickers */}
        <img
          src="/images/Visitor.jpeg"
          alt="Shantipriya II"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            animation: 'spooky-flicker 4s infinite steps(1)',
            filter: 'contrast(1.1) brightness(0.9) saturate(0.85)',
          }}
        />

        {/* Red channel ghost */}
        <img
          src="/images/Visitor.jpeg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            mixBlendMode: 'screen',
            filter: 'contrast(2.5) saturate(12) hue-rotate(0deg) brightness(0.6)',
            opacity: 0,
            animation: 'spooky-glitch-r 4s infinite steps(1)',
            pointerEvents: 'none',
          }}
        />

        {/* Blue channel ghost */}
        <img
          src="/images/Visitor.jpeg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            width: '100%', height: '100%', objectFit: 'cover',
            mixBlendMode: 'screen',
            filter: 'contrast(2.5) saturate(12) hue-rotate(220deg) brightness(0.5)',
            opacity: 0,
            animation: 'spooky-glitch-b 4s infinite steps(1)',
            pointerEvents: 'none',
          }}
        />

        {/* VHS scan line sweeping down */}
        <div style={{
          position: 'absolute', left: 0, right: 0, height: '14%',
          background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0) 100%)',
          animation: 'spooky-vhs-scan 3s linear infinite',
          pointerEvents: 'none',
        }} />

        {/* Static noise grain */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          mixBlendMode: 'overlay',
          animation: 'spooky-static 0.12s infinite steps(1)',
        }} />

        {/* Dark vignette */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%)',
          animation: 'spooky-vignette-pulse 3.5s ease-in-out infinite',
        }} />

        {/* Glowing eyes on hover */}
        {hovered && (
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            display: 'flex', alignItems: '38%', justifyContent: 'center',
            paddingTop: '30%',
            gap: 36,
            animation: 'spooky-eyes-pulse 1.2s ease-in-out infinite',
          }}>
            <div style={{ width: 18, height: 10, background: '#ff0000', borderRadius: '50%', boxShadow: '0 0 14px 6px #ff0000, 0 0 30px 10px #800000' }} />
            <div style={{ width: 18, height: 10, background: '#ff0000', borderRadius: '50%', boxShadow: '0 0 14px 6px #ff0000, 0 0 30px 10px #800000' }} />
          </div>
        )}

        {/* Scanlines overlay */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 3px)',
        }} />
      </div>

      {/* Caption */}
      <div style={{
        textAlign: 'center',
        marginTop: 10,
        fontFamily: 'Georgia, serif',
        fontSize: 15,
        fontWeight: 'bold',
        animation: 'spooky-name-flicker 3s infinite steps(1)',
        letterSpacing: '0.08em',
      }}>
        Shantipriya II
      </div>
      <div style={{
        textAlign: 'center',
        fontSize: 11,
        color: '#888',
        fontStyle: 'italic',
        marginTop: 2,
      }}>
        Visitor, MNNIT Allahabad
      </div>
    </div>
  );
}

const Visitor = () => (
  <Layout>
      <CraneCollapse>
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <ShufflingSidebar />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            background: '#1a0000',
            color: '#cc0000',
            padding: '8px 12px',
            marginBottom: '20px',
            animation: 'spooky-title-shake 2s infinite linear',
          }}>
            <h1 style={{
              margin: 0, fontSize: '16px', fontWeight: 'bold',
              animation: 'spooky-name-flicker 2s infinite steps(1)',
              letterSpacing: '0.1em',
            }}>
              Visitor
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 32, alignItems: 'flex-start' }}>
            <SpookyImage />

            <div style={{ flex: 1, fontSize: 13, lineHeight: 1.9, color: '#333' }}>
              <p>
                The Institute is privileged to have{' '}
                <strong style={{ animation: 'spooky-name-flicker 2.5s infinite steps(1)', display: 'inline-block' }}>
                  Shantipriya II
                </strong>{' '}
                as its distinguished Visitor. The position of Visitor is of the highest
                constitutional significance and lends the Institute its national character
                and prestige.
              </p>
              <p>
                The Visitor holds the supreme authority over the Institute and may cause
                inspection of the Institute, its buildings, laboratories, libraries,
                museums, workshops and equipment, and of the examinations, teaching and
                other work conducted or done by the Institute.
              </p>
              <p>
                The Visitor may also cause an inquiry to be made in like manner in
                respect of any matter connected with the administration or finances of
                the Institute.
              </p>
              <p style={{ fontSize: 11, color: '#aaa', fontStyle: 'italic', marginTop: 24 }}>
                * Hover over the portrait for the full experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
      </CraneCollapse>
    </Layout>
);

export default Visitor;

