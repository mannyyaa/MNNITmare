import React, { useState, useEffect, useRef } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

const FULL_TEXT =
  `Prof.  K. Umamaheshwar Rao\n` +
  `Prof. K. Umamaheshwar Rao is a distinguished academician and mining engineer with nearly four decades of experience in teaching, research, and institutional leadership. An alumnus of Osmania University and IIT (BHU), he earned his Ph.D. in Rock Mechanics from IIT Kharagpur, where he served as Professor and Head of the Department of Mining Engineering.\n\n` +
  `His global academic engagements include postdoctoral research at KIGAM, South Korea, and visiting professorships at Chonnam National University, South Korea, and the University of British Columbia, Canada. He has also delivered invited lectures at Seoul National University, Kangwon National University, and the University of Adelaide.\n\n` +
  `Prof. Rao served as Director of NIT Surathkal from 2017 to 2022 and assumed charge as Director of NIT Rourkela in February 2022. He has also served as Independent Director of UCIL and as Chairman, CSAB in 2022, 2023, and 2025.\n\n` +
  `His expertise spans Rock Mechanics, Mining Engineering Education, and Technical Institution Building in India and abroad.`;

const CHARS = FULL_TEXT.split('');

const STYLE = `
  @keyframes flip-to-open {
    0%   { transform: scaleX(1);  background: #003580; }
    49%  { transform: scaleX(0);  background: #003580; }
    50%  { transform: scaleX(0);  background: #fff; }
    100% { transform: scaleX(1);  background: #fff; }
  }
  @keyframes flip-to-close {
    0%   { transform: scaleX(1);  background: #fff; }
    49%  { transform: scaleX(0);  background: #fff; }
    50%  { transform: scaleX(0);  background: #003580; }
    100% { transform: scaleX(1);  background: #003580; }
  }
  .card-tile {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 14px;
    height: 22px;
    border-radius: 2px;
    font-size: 13px;
    font-family: Arial, sans-serif;
    cursor: pointer;
    vertical-align: middle;
    margin: 1px 0;
    border: 1px solid rgba(0,0,0,0.12);
    user-select: none;
    box-sizing: border-box;
    overflow: hidden;
  }
  .card-tile.closed {
    background: #003580;
    color: transparent;
    animation: none;
  }
  .card-tile.opening {
    animation: flip-to-open 0.35s ease forwards;
  }
  .card-tile.open {
    background: #fff;
    color: #222;
    animation: none;
  }
  .card-tile.closing {
    animation: flip-to-close 0.35s ease forwards;
  }
`;

if (!document.getElementById('director-card-style')) {
  const tag = document.createElement('style');
  tag.id = 'director-card-style';
  tag.textContent = STYLE;
  document.head.appendChild(tag);
}

/* state machine: closed → opening → open → closing → closed */
function CharCard({ ch }) {
  const [phase, setPhase] = useState('closed'); // closed | opening | open | closing
  const timerRef = useRef(null);

  const isNewline = ch === '\n';
  const isSpace   = ch === ' ';

  const handleClick = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    // After open animation finishes, hold open for random time then close
    timerRef.current = setTimeout(() => {
      setPhase('open');
      const holdTime = 1500 + Math.random() * 3500;
      timerRef.current = setTimeout(() => {
        setPhase('closing');
        timerRef.current = setTimeout(() => setPhase('closed'), 350);
      }, holdTime);
    }, 350);
  };

  useEffect(() => () => clearTimeout(timerRef.current), []);

  if (isNewline) return <br />;
  if (isSpace)   return <span style={{ display: 'inline-block', width: 5, verticalAlign: 'middle' }} />;

  return (
    <span
      className={`card-tile ${phase}`}
      onClick={handleClick}
      style={{ color: (phase === 'open' || phase === 'closing') ? '#222' : 'transparent' }}
    >
      {ch}
    </span>
  );
}

const Director = () => (
  <Layout>
      <CraneCollapse>
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <ShufflingSidebar />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
            <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>Director</h1>
          </div>
          <p style={{ fontSize: 11, color: '#888', marginBottom: 16, fontFamily: 'Comic Sans MS, cursive' }}>
            Click each tile to reveal the character. Cards flip back after a random delay.
          </p>
          <div style={{ lineHeight: 2.4, wordBreak: 'break-word' }}>
            {CHARS.map((ch, i) => (
              <CharCard key={i} ch={ch} />
            ))}
          </div>
        </div>
      </div>
    </div>
      </CraneCollapse>
    </Layout>
);

export default Director;
