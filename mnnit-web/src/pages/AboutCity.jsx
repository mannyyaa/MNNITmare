import React from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

/* Reuse the same painful style tag from AboutUs if already injected */
if (!document.getElementById('about-ugly-style')) {
  const ABOUT_STYLE = `
    @keyframes about-bg-flash {
      0%,100% { background: #fff; }
      12%  { background: #fff8e1; }
      25%  { background: #fce4ec; }
      38%  { background: #e8f5e9; }
      52%  { background: #e3f2fd; }
      65%  { background: #f3e5f5; }
      78%  { background: #fff3e0; }
    }
    @keyframes about-word-drift {
      0%,100% { transform: translateY(0px) rotate(0deg); }
      25%  { transform: translateY(-3px) rotate(-0.4deg); }
      50%  { transform: translateY(2px)  rotate(0.5deg); }
      75%  { transform: translateY(-1px) rotate(-0.2deg); }
    }
    @keyframes about-cursor-block {
      0%,49% { opacity: 1; }
      50%,100% { opacity: 0; }
    }
    @keyframes about-marquee {
      0%   { transform: translateX(100%); }
      100% { transform: translateX(-100%); }
    }
    @keyframes about-title-shake {
      0%,100% { transform: translateX(0); }
      20%  { transform: translateX(-4px) skewX(-2deg); }
      40%  { transform: translateX(4px)  skewX(2deg); }
      60%  { transform: translateX(-2px) skewX(-1deg); }
      80%  { transform: translateX(2px); }
    }
    @keyframes about-color-cycle {
      0%   { color: #222; }
      16%  { color: #c00; }
      33%  { color: #003580; }
      50%  { color: #007700; }
      66%  { color: #9900cc; }
      83%  { color: #cc6600; }
      100% { color: #222; }
    }
    @keyframes about-spin-slow {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    .about-tooltip {
      display: none;
      position: absolute;
      background: #2c3e50;
      color: #fff;
      font-size: 10px;
      padding: 3px 8px;
      border-radius: 3px;
      white-space: nowrap;
      z-index: 100;
      top: -28px;
      left: 0;
      font-family: Arial, sans-serif;
      font-style: normal;
      font-weight: normal;
      transform: none !important;
      animation: none !important;
      letter-spacing: normal !important;
    }
    .about-word:hover .about-tooltip { display: block; }
  `;
  const tag = document.createElement('style');
  tag.id = 'about-ugly-style';
  tag.textContent = ABOUT_STYLE;
  document.head.appendChild(tag);
}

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

const TOOLTIPS = [
  'Did you read that?', 'This word is important.', 'Or is it?',
  'Please continue.', 'No, go back.', 'This is a word.',
  'Citation needed.', 'Source: trust me.', 'Interesting.',
  '...', 'Yes, that one.', 'Scroll down.', 'Or don\'t.',
  'Still reading?', 'Good luck.', 'Holy city!', 'Wow.',
  'Noted.', 'Fascinating.', 'As expected.',
];

function PainfulParagraph({ text, paraIndex }) {
  const words = text.trim().split(/\s+/);
  return (
    <p style={{
      lineHeight: 2.2,
      animation: `about-bg-flash ${3 + (paraIndex % 3)}s infinite linear`,
      padding: '8px 6px',
      borderRadius: 3,
      marginBottom: 14,
    }}>
      {words.map((word, wi) => {
        const seed    = paraIndex * 100 + wi;
        const font    = FONTS[seed % FONTS.length];
        const size    = [9, 11, 13, 10, 15, 12, 8, 14, 16, 11][seed % 10];
        const bold    = seed % 3 === 0;
        const italic  = seed % 5 === 4;
        const strike  = seed % 11 === 0;
        const under   = seed % 7 === 0;
        const color   = ['#222','#003580','#c00','#007700','#9900cc','#cc6600','#333','#555'][seed % 8];
        const drift   = seed % 4 === 0;
        const tip     = TOOLTIPS[seed % TOOLTIPS.length];
        const opacity = seed % 13 === 0 ? 0.3 : seed % 17 === 0 ? 0.6 : 1;

        return (
          <span
            key={wi}
            className="about-word"
            style={{
              fontFamily:     font,
              fontSize:       size,
              fontWeight:     bold ? 'bold' : 'normal',
              fontStyle:      italic ? 'italic' : 'normal',
              textDecoration: strike ? 'line-through' : under ? 'underline' : 'none',
              color,
              opacity,
              display:        'inline-block',
              marginRight:    seed % 6 === 0 ? '10px' : '4px',
              marginTop:      seed % 8 === 0 ? '6px' : '0',
              letterSpacing:  seed % 9 === 0 ? '0.15em' : 'normal',
              textTransform:  seed % 15 === 0 ? 'uppercase' : seed % 20 === 0 ? 'lowercase' : 'none',
              position:       'relative',
              animation:      drift ? `about-word-drift ${1.5 + (seed % 5) * 0.3}s infinite ease-in-out` : 'none',
              animationDelay: `${(seed % 10) * 0.1}s`,
              verticalAlign:  seed % 12 === 0 ? 'super' : seed % 12 === 6 ? 'sub' : 'baseline',
              cursor:         'default',
            }}
          >
            {word}{' '}
            <span className="about-tooltip">{tip}</span>
          </span>
        );
      })}
    </p>
  );
}

/* Fact rows rendered as painful individual cells */
function PainfulFactRow({ label, value, rowIndex }) {
  const seed = rowIndex * 37;
  const fonts = [FONTS[seed % FONTS.length], FONTS[(seed + 3) % FONTS.length]];
  const colors = ['#003580','#c00','#007700','#9900cc','#cc6600'];
  return (
    <tr style={{ background: rowIndex % 2 === 0 ? '#f5f8ff' : '#fff8f0' }}>
      <td style={{
        padding: '5px 8px',
        fontFamily: fonts[0],
        fontSize: [10, 13, 9, 14, 11][rowIndex % 5],
        fontWeight: 'bold',
        color: colors[rowIndex % colors.length],
        textDecoration: rowIndex % 4 === 0 ? 'underline' : 'none',
        letterSpacing: rowIndex % 3 === 0 ? '0.1em' : 'normal',
        width: 180,
      }}>{label}</td>
      <td style={{
        padding: '5px 8px',
        fontFamily: fonts[1],
        fontSize: [12, 9, 15, 10, 13][rowIndex % 5],
        fontStyle: rowIndex % 3 === 2 ? 'italic' : 'normal',
        color: colors[(rowIndex + 2) % colors.length],
        textTransform: rowIndex % 5 === 0 ? 'uppercase' : 'none',
      }}>{value}</td>
    </tr>
  );
}

const FACTS = [
  ['Coordinates',       '25.45 N  81.85 E'],
  ['Area',              '63.07 Sq. km.'],
  ['Population',        '4,941,510 (2001 census)'],
  ['Altitude',          '98 meters above sea level'],
  ['Season',            'November – February'],
  ['Clothing (Summer)', 'Cottons'],
  ['Clothing (Winter)', 'Woollens'],
  ['Languages',         'Hindi, English, Urdu'],
  ['Festivals',         'Magh Mela, Kumbh Mela, Ardh Kumb Mela, Dussehra'],
  ['Local Transport',   'Taxis, Buses, Rikshaws'],
  ['STD Code',          '0532'],
];

const PARAGRAPHS = [
  `Prayagraj is well known through out the country for its purity and cleanliness that the city has maintained for many years. Its a holy and religious place and the meeting point of three most pious rivers namely Ganga, Yamuna and Saraswati. The city has always been associated with well known personalities of the country which has aggrandized the glory of the city.`,
  `The city better known as "PRAYAG" has many governmental institutions which includes MNNIT, High Court of UP, Allahabad University & tourist places like Sangam, Anand Bhawan, Narayan Ashram etc. Wide and clean roads with statues at regular squares forms a part of the attraction of the city. And at last, MNNIT is the heart of the city and one of the best institutes which ensures Quality Education.`,
  `Allahabad city is situated in the north part of India in the Oudh region of state of Uttar Pradesh. It is well connected with flights, rail and road transport to other parts of India. Daily trains, buses and flights are available from major cities in India.`,
  `Prayagraj has its own domestic airport named Bamrauli airport which is 15 km away from the heart of the city. Airport is connected to metros like Delhi, Kolkata and Lucknow. Airport to city taxi charge is about Rs 400. Abroad travelers need to get connection flights from Delhi or Kolkata.`,
  `Very good road services are available in Allahabad. UPSRTC buses give service to most of the cities in Uttar Pradesh. From Prayagraj bus services are available to Delhi (650 km) and Kolkata (800 km).`,
  `Prayagraj has a major railway station in the heart of the city and is well connected to all the important cities in India.`,
];

const SECTION_HEADS = [null, null, 'How to reach MNNIT Allahabad, Prayagraj', 'Prayagraj By Air ✈', 'Prayagraj By Bus 🚌', 'Prayagraj By Train 🚂'];

function PainfulSectionHead({ text, index }) {
  return (
    <div style={{
      fontFamily: FONTS[index % FONTS.length],
      fontSize: [15, 17, 13, 18, 14, 16][index % 6],
      fontWeight: 'bold',
      color: ['#003580','#c00','#007700','#9900cc'][index % 4],
      margin: '18px 0 4px',
      textDecoration: index % 2 === 0 ? 'underline' : 'none',
      letterSpacing: index % 3 === 0 ? '0.12em' : 'normal',
      textTransform: index % 4 === 1 ? 'uppercase' : 'none',
      animation: `about-title-shake ${2 + index * 0.4}s infinite ease-in-out`,
      display: 'inline-block',
    }}>{text}</div>
  );
}

const AboutCity = () => (
  <Layout>
      <CraneCollapse>
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
      <div style={{ display: 'flex', gap: '16px' }}>
        <ShufflingSidebar />

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            background: '#003580', color: '#fff',
            padding: '8px 12px', marginBottom: '4px',
            animation: 'about-title-shake 2.5s infinite ease-in-out',
          }}>
            <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>About City</h1>
          </div>

          <div style={{ fontSize: '11px', color: '#888', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ display: 'inline-block', animation: 'about-spin-slow 3s linear infinite' }}>🕐</span>
            Last Updated: 23 February 2026
          </div>

          {/* Marquee */}
          <div style={{
            overflow: 'hidden', background: '#fff3cd',
            border: '1px solid #ffc107', borderRadius: 3,
            padding: '3px 0', marginBottom: 12, fontSize: 11, color: '#856404',
          }}>
            <span style={{ display: 'inline-block', animation: 'about-marquee 14s linear infinite', whiteSpace: 'nowrap' }}>
              🏙 Welcome to Prayagraj — City of rivers, courts, universities, and also MNNIT. &nbsp;&nbsp;&nbsp; 🏙 Welcome to Prayagraj — City of rivers, courts, universities, and also MNNIT.
            </span>
          </div>

          {/* First two paragraphs */}
          {PARAGRAPHS.slice(0, 2).map((text, i) => (
            <PainfulParagraph key={i} text={text} paraIndex={i} />
          ))}

          {/* Painful facts table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16, border: '2px solid #35b0bd' }}>
            <tbody>
              {FACTS.map(([label, value], i) => (
                <PainfulFactRow key={i} label={label} value={value} rowIndex={i} />
              ))}
            </tbody>
          </table>

          {/* How to reach + transport sections */}
          {PARAGRAPHS.slice(2).map((text, i) => (
            <div key={i}>
              {SECTION_HEADS[i + 2] && <PainfulSectionHead text={SECTION_HEADS[i + 2]} index={i} />}
              <PainfulParagraph text={text} paraIndex={i + 2} />
            </div>
          ))}

          {/* Blinking cursor */}
          <span style={{
            display: 'inline-block', width: 10, height: '1em',
            background: '#003580', marginLeft: 2,
            verticalAlign: 'text-bottom',
            animation: 'about-cursor-block 0.6s step-end infinite',
          }} />

          <div style={{
            marginTop: 18, fontSize: 9, color: '#bbb',
            fontFamily: 'Comic Sans MS, cursive', textAlign: 'right',
            animation: 'about-color-cycle 4s infinite linear',
          }}>
            * Geography may vary. Rivers not guaranteed.
          </div>
        </div>
      </div>
    </div>
      </CraneCollapse>
    </Layout>
);

export default AboutCity;

