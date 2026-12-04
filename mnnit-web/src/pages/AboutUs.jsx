import React, { useState, useEffect, useRef } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';
const FULL_TEXT = `Motilal Nehru National Institute of Technology Allahabad, Prayagraj (MNNIT) is an Institute with total commitment to quality and excellence in academic pursuits. It was established as one of the seventeen Regional Engineering Colleges of India in the year 1961 as a joint enterprise of Government of India and Government of Uttar Pradesh, and was an associated college of University of Allahabad, which is the third oldest university in India. For a short duration of two years (2000-2002), the Institute was affiliated to U.P. Technical University. With over 45 years of experience and achievements in the field of technical education, having traversed a long way, on June 26, 2002 MNREC was transformed into National Institute of Technology and Deemed University fully funded by Government of India. With the enactment of National Institutes of Technology Act-2007 (29 to 2007), the Institute has been granted the status of institution of national importance w.e.f. 15.08.2007. The Institute had begun with offering Bachelor Degree Programmes in Civil, Electrical and Mechanical Engineering. It was the first in the country to start an undergraduate programme in Computer Science & Engineering in 1976-77. Subsequently, in the year 1982-83 undergraduate programmes in Electronics Engineering and Production & Industrial Engineering were started. The first Master's Programme of the Institute was introduced by the Mechanical Engineering Department in the year 1966. In all other Engineering Departments, Master's Programmes were introduced in the 1970-71. To add a new dimension to itself the Institute established School of Management studies in 1996, which offers a two year / four semester post graduate degree programme in Management (MBA). The Institute now offers nine B.Tech., nineteen M.Tech. Degree Programmes (including part-time), MCA, MBA, M.Sc. (Mathematics and Scientific Computing) and Master of Social work (M.S.W.) programmes and also registers candidates for the Ph.D. degree. The Institute has been recognized by the Government of India as one of the centres for the Quality Improvement Programme for M.Tech. and Ph.D. The Institute has a very progressive policy towards extending all possible facilities to its faculty members to acquire higher degrees and receive advanced training. As a result, majority of the faculty members possess Ph.D. degrees. The entire campus is networked with 94 Mbps lease line. In the year 1972, the Institute initiated a self employment project and established an industrial estate with 68 sheds with the objective of encouraging entrepreneurs and creating additional employment avenues. The Institute was selected as a lead institution in the Design theme under Indo-UK REC Project (1994-99). Under this scheme a Design Centre was established. The Institute has been selected as a Lead Institution under World Bank funded Government of India Project on Technical Education Quality Improvement Programme (TEQIP) (2002-2007). Two state level institutions are networked with MNNIT under the project.`;

const CHARS = FULL_TEXT.split('');

/* Random per-character style seeded by index */
const FONTS = [
  'Arial, sans-serif',
  'Comic Sans MS, cursive',
  'Impact, fantasy',
  'Courier New, monospace',
  'Times New Roman, serif',
  'Trebuchet MS, sans-serif',
  'Papyrus, fantasy',
  'Georgia, serif',
];
const COLORS = ['#003580','#c00','#007700','#9900cc','#cc6600','#333','#e67e22','#1a7a7a'];

function charStyle(i) {
  return {
    fontFamily: FONTS[i % FONTS.length],
    color:      COLORS[i % COLORS.length],
    fontWeight: i % 3 === 0 ? 'bold' : 'normal',
    fontStyle:  i % 7 === 4 ? 'italic' : 'normal',
  };
}

const STYLE = `
  @keyframes char-pop {
    0%   { transform: scale(0) rotate(-25deg) translateY(60px); opacity: 0;   filter: blur(12px); }
    15%  { transform: scale(1.4) rotate(8deg) translateY(-10px); opacity: 0.6; filter: blur(4px);  }
    35%  { transform: scale(0.85) rotate(-4deg) translateY(5px); opacity: 1;  filter: blur(0);    }
    55%  { transform: scale(1.1) rotate(2deg) translateY(-3px); }
    70%  { transform: scale(0.97) rotate(-1deg); }
    82%  { transform: scale(1.03) rotate(0.5deg); }
    91%  { transform: scale(0.99); }
    100% { transform: scale(1) rotate(0deg) translateY(0); opacity: 1; filter: blur(0); }
  }
  @keyframes char-bg-flash {
    0%,100% { background: #fff; }
    20% { background: #fff0f0; }
    40% { background: #f0fff0; }
    60% { background: #f0f0ff; }
    80% { background: #fffff0; }
  }
  @keyframes arrow-bounce {
    0%,100% { transform: translateX(0); }
    40%     { transform: translateX(6px); }
    70%     { transform: translateX(-3px); }
  }
  @keyframes progress-pulse {
    0%,100% { opacity: 1; }
    50%     { opacity: 0.4; }
  }
  @keyframes lock-countdown {
    from { width: 100%; }
    to   { width: 0%; }
  }
  @keyframes lock-flash {
    0%,100% { opacity: 1; }
    50%     { opacity: 0.3; }
  }
`;
if (!document.getElementById('aboutus-char-style')) {
  const tag = document.createElement('style');
  tag.id = 'aboutus-char-style';
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

const ANIM_MS = 3500; // unskippable animation duration

const AboutUs = () => {
  const [idx, setIdx]       = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const [locked, setLocked] = useState(false);
  const total = CHARS.length;

  const go = (delta) => {
    if (locked) return;                          // block while animating
    setIdx(i => Math.max(0, Math.min(total - 1, i + delta)));
    setAnimKey(k => k + 1);
    setLocked(true);                             // lock until animation ends
  };

  const handleAnimEnd = () => setLocked(false);  // unlock when done

  /* Keyboard left/right */
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft')  go(-1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [locked]);

  const ch   = CHARS[idx];
  const cs   = charStyle(idx);
  const isSpace = ch === ' ';
  const pct  = Math.round((idx / (total - 1)) * 100);

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />

          <div style={{ flex: 1, minWidth: 0 }}>
            {/* Heading */}
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '12px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>About Us</h1>
            </div>
            <div style={{ fontSize: '11px', color: '#888', marginBottom: '16px' }}>
              Last Updated: 23 February 2026
            </div>

            {/* Giant character display */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 24,
              padding: '32px 16px',
              animation: 'char-bg-flash 3s infinite linear',
              border: '2px solid #35b0bd',
              borderRadius: 6,
              minHeight: 280,
            }}>

              {/* Character index label */}
              <div style={{ fontSize: 11, color: '#aaa', fontFamily: 'monospace' }}>
                Character {idx + 1} of {total}
              </div>

              {/* The giant character */}
              <div
                key={animKey}
                onAnimationEnd={handleAnimEnd}
                style={{
                  fontSize: 180,
                  lineHeight: 1,
                  fontFamily: cs.fontFamily,
                  color: isSpace ? 'transparent' : cs.color,
                  fontWeight: cs.fontWeight,
                  fontStyle: cs.fontStyle,
                  background: isSpace ? 'rgba(53,176,189,0.1)' : 'transparent',
                  border: isSpace ? '2px dashed #35b0bd' : 'none',
                  borderRadius: isSpace ? 8 : 0,
                  minWidth: isSpace ? 80 : 'auto',
                  minHeight: isSpace ? 160 : 'auto',
                  textAlign: 'center',
                  animation: `char-pop ${ANIM_MS}ms cubic-bezier(.68,-0.55,.27,1.55) forwards`,
                  userSelect: 'none',
                  textShadow: isSpace ? 'none' : `2px 2px 0 rgba(0,0,0,0.08)`,
                }}
              >
                {isSpace ? <span style={{ fontSize: 14, color: '#aaa' }}>SPACE</span> : ch}
              </div>

              {/* Countdown bar — drains over ANIM_MS, only visible while locked */}
              <div style={{ width: 300, height: 6, background: '#eee', borderRadius: 3, overflow: 'hidden', opacity: locked ? 1 : 0 }}>
                <div
                  key={animKey + '-bar'}
                  style={{
                    height: '100%',
                    background: '#c00',
                    borderRadius: 3,
                    animation: locked ? `lock-countdown ${ANIM_MS}ms linear forwards` : 'none',
                  }}
                />
              </div>
              {locked && (
                <div style={{ fontSize: 10, color: '#c00', fontFamily: 'Comic Sans MS, cursive', animation: 'lock-flash 0.6s infinite' }}>
                  please wait for the character to finish appearing...
                </div>
              )}

              {/* Prev / Next arrows */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 32 }}>
                <button
                  onClick={() => go(-1)}
                  disabled={idx === 0}
                  style={{
                    fontSize: 48,
                    background: 'none',
                    border: '2px solid #35b0bd',
                    borderRadius: '50%',
                    width: 72, height: 72,
                    cursor: idx === 0 ? 'not-allowed' : 'pointer',
                    color: idx === 0 ? '#ccc' : '#003580',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    animation: idx > 0 ? 'arrow-bounce 1.2s infinite ease-in-out' : 'none',
                    animationDirection: 'reverse',
                  }}
                >‹</button>

                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#888', marginBottom: 4 }}>{pct}% read</div>
                  {/* Progress bar */}
                  <div style={{ width: 200, height: 8, background: '#eee', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: `hsl(${pct * 1.2}, 70%, 45%)`,
                      borderRadius: 4,
                      transition: 'width 0.1s, background 0.3s',
                      animation: 'progress-pulse 1.5s infinite',
                    }} />
                  </div>
                  <div style={{ fontSize: 10, color: '#bbb', marginTop: 4, fontFamily: 'Comic Sans MS, cursive' }}>
                    {total - idx - 1} character{total - idx - 1 !== 1 ? 's' : ''} remaining
                  </div>
                </div>

                <button
                  onClick={() => go(1)}
                  disabled={idx === total - 1}
                  style={{
                    fontSize: 48,
                    background: 'none',
                    border: '2px solid #35b0bd',
                    borderRadius: '50%',
                    width: 72, height: 72,
                    cursor: idx === total - 1 ? 'not-allowed' : 'pointer',
                    color: idx === total - 1 ? '#ccc' : '#003580',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    animation: idx < total - 1 ? 'arrow-bounce 1.2s infinite ease-in-out' : 'none',
                  }}
                >›</button>
              </div>

              {/* Hint */}
              <div style={{ fontSize: 10, color: '#ccc', fontFamily: 'Comic Sans MS, cursive' }}>
                tip: you can also use ← → arrow keys (you're welcome)
              </div>
            </div>

            {/* Completion message */}
            {idx === total - 1 && (
              <div style={{
                marginTop: 20, padding: '14px 18px',
                background: '#e8fff0', border: '1px solid #27ae60',
                borderRadius: 4, fontSize: 13, color: '#145a32',
                textAlign: 'center', fontFamily: 'Comic Sans MS, cursive',
              }}>
                🎉 Congratulations! You have read all {total} characters.<br />
                <span style={{ fontSize: 11, color: '#888' }}>
                  You may now apply for the MNNIT Certificate of Having Read the About Us Page.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
};

export default AboutUs;


