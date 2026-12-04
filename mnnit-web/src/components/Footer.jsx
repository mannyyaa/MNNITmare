/**
 * Footer.jsx — The Footer From Hell
 * MNNITmare Worst-UX Competition Entry
 * All interactions are deterministic, bounded, and eventually completable.
 */
import React, {
  useState, useEffect, useRef, useCallback,
} from 'react';

/* ═══════════════════════════════════════════════════════
   KEYFRAMES
═══════════════════════════════════════════════════════ */
const FTR_STYLES = `
  @keyframes ftr-slideUp   { from{transform:translateY(12px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes ftr-pulse     { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes ftr-spin      { to{transform:rotate(360deg)} }
  @keyframes ftr-confetti  { 0%{transform:translateY(-10px) rotate(0);opacity:1} 100%{transform:translateY(60px) rotate(360deg);opacity:0} }
  @keyframes ftr-shake     { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-4px)} 60%{transform:translateX(4px)} }
  @keyframes ftr-flip      { 0%{transform:scaleY(1)} 50%{transform:scaleY(-1)} 100%{transform:scaleY(1)} }
  @keyframes ftr-year-spin { 0%{transform:translateY(0)} 100%{transform:translateY(-100%)} }
  @keyframes ftr-swap      { 0%,100%{transform:translateX(0) scale(1)} 50%{transform:translateX(14px) scale(0.9)} }

  .ftr-link {
    color:#bbb; font-size:11px; display:block; padding:2px 0;
    text-decoration:none; transition:color 0.15s, transform 0.3s;
    cursor:pointer;
  }
  .ftr-link:hover { color:#35b0bd; }

  .ftr-btn {
    display:inline-flex; align-items:center; gap:5px;
    background:#35b0bd; color:#fff; border:none; border-radius:4px;
    padding:7px 18px; font-size:12px; cursor:pointer;
    box-shadow:0 2px 5px rgba(0,0,0,0.3);
    transition:filter 0.15s, transform 0.1s;
    white-space:nowrap; font-family:Arial,sans-serif;
  }
  .ftr-btn:hover{ filter:brightness(0.9); }
  .ftr-btn:active{ transform:scale(0.97); }
  .ftr-btn-warn   { background:#e67e22!important; }
  .ftr-btn-green  { background:#27ae60!important; }
  .ftr-btn-purple { background:#8e44ad!important; }
  .ftr-btn-grey   { background:#555!important; }
`;

/* ═══════════════════════════════════════════════════════
   MINI CONFETTI
═══════════════════════════════════════════════════════ */
function MiniConfetti() {
  const pieces = ['🎉', '✨', '🏆', '⭐', '🎊'];
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, pointerEvents: 'none', overflow: 'hidden', height: '80px', zIndex: 100 }}>
      {[...Array(14)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: (5 + (i * 6.8) % 90) + '%',
          top: '-10px', fontSize: '16px',
          animation: `ftr-confetti ${1 + (i % 3) * 0.3}s ease ${(i % 5) * 0.12}s forwards`,
        }}>
          {pieces[i % pieces.length]}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   COPYRIGHT YEAR SLOT MACHINE
═══════════════════════════════════════════════════════ */
const YEARS = ['1961', '1999', '2026', '404', '3026', 'Coming Soon', '∞', 'TBD'];

function YearSlotMachine() {
  const [idx, setIdx]       = useState(2);        // start on 2026
  const [speed, setSpeed]   = useState(1200);     // ms per tick
  const [stopped, setStopped] = useState(false);
  const [msg, setMsg]       = useState('');
  const timer = useRef(null);
  const msgTimer = useRef(null);

  const startSpin = useCallback((spd) => {
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      setIdx(i => (i + 1) % YEARS.length);
    }, spd);
  }, []);

  useEffect(() => {
    startSpin(speed);
    return () => { clearInterval(timer.current); clearTimeout(msgTimer.current); };
  }, [startSpin, speed]);

  const handleHover = () => {
    if (stopped) return;
    setSpeed(180);
    startSpin(180);
    setMsg('Copyright currently under administrative review.');
  };

  const handleLeave = () => {
    if (stopped) return;
    setSpeed(1200);
    startSpin(1200);
    setMsg('');
  };

  const handleClick = () => {
    clearInterval(timer.current);
    setStopped(true);
    setMsg('Historical accuracy is a premium feature.');
    clearTimeout(msgTimer.current);
    msgTimer.current = setTimeout(() => setMsg(''), 3000);
  };

  return (
    <span
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      title="Click to freeze"
      style={{ cursor: 'pointer', position: 'relative', display: 'inline-block' }}
    >
      <span style={{
        display: 'inline-block',
        minWidth: '72px',
        background: '#001a3a',
        color: stopped ? '#ffd700' : '#0f0',
        fontFamily: 'monospace',
        fontWeight: 'bold',
        fontSize: '12px',
        padding: '1px 5px',
        borderRadius: '3px',
        border: `1px solid ${stopped ? '#ffd700' : '#0a4a0a'}`,
        transition: 'color 0.1s, border-color 0.1s',
        textAlign: 'center',
      }}>
        {YEARS[idx]}
      </span>
      {msg && (
        <span style={{
          position: 'absolute', bottom: '100%', left: '50%',
          transform: 'translateX(-50%)',
          background: '#2c3e50', color: '#fff',
          fontSize: '10px', padding: '3px 8px',
          borderRadius: '4px', whiteSpace: 'nowrap',
          marginBottom: '4px', pointerEvents: 'none',
          zIndex: 100,
        }}>
          {msg}
        </span>
      )}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════
   NEWSLETTER CONSENT NIGHTMARE
═══════════════════════════════════════════════════════ */
function NewsletterWidget() {
  const [checked, setChecked]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [msg, setMsg]           = useState('');

  const handleCheck = () => {
    setChecked(c => !c);
    setMsg('');
  };

  const handleSubmit = () => {
    setMsg('Subscription failed successfully.');
    setSubmitted(true);
    setTimeout(() => { setMsg(''); setSubmitted(false); setChecked(false); }, 3500);
  };

  return (
    <div style={{ marginTop: '10px', background: '#001a3a', border: '1px solid #2a4a70', borderRadius: '6px', padding: '12px 14px' }}>
      <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#35b0bd', marginBottom: '8px' }}>
        📬 Subscribe to Unnecessary Notices
      </div>
      <label style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', cursor: 'pointer', marginBottom: '10px' }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={handleCheck}
          style={{ marginTop: '2px', accentColor: '#35b0bd', flexShrink: 0 }}
        />
        <span style={{ fontSize: '11px', color: checked ? '#ffd700' : '#bbb', transition: 'color 0.3s', lineHeight: 1.4 }}>
          {checked
            ? 'I enthusiastically agree to receive 847 notices.'
            : 'I do NOT wish to subscribe.'}
        </span>
      </label>
      {!submitted ? (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button className="ftr-btn" style={{ fontSize: '11px', padding: '5px 12px' }} onClick={handleSubmit}>
            Subscribe
          </button>
          <button className="ftr-btn ftr-btn-warn" style={{ fontSize: '11px', padding: '5px 12px' }} onClick={handleSubmit}>
            Definitely Subscribe
          </button>
        </div>
      ) : (
        <div style={{ fontSize: '11px', color: '#c00', fontWeight: 'bold', animation: 'ftr-slideUp 0.3s ease' }}>
          {msg}
        </div>
      )}
      {msg && !submitted && (
        <div style={{ fontSize: '10px', color: '#888', marginTop: '4px' }}>{msg}</div>
      )}
      <div style={{ fontSize: '9px', color: '#555', marginTop: '6px' }}>
        Visual parody only — no email collected, no data transmitted.
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FOOTER ACCORDION CHAOS
═══════════════════════════════════════════════════════ */
const ACCORDION_SECTIONS = [
  {
    id: 'contact',
    label: 'Contact Information',
    content: (
      <div style={{ fontSize: '11px', color: '#bbb', lineHeight: 1.8 }}>
        <div>📍 MNNIT Campus, Prayagraj – 211004, U.P., India</div>
        <div>📞 +91-532-2271200</div>
        <div>📠 +91-532-2545341</div>
        <div>✉️ registrar@mnnit.ac.in</div>
      </div>
    ),
  },
  {
    id: 'quicklinks',
    label: 'Quick Links',
    content: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {[['Home','/'],['About MNNIT','/institute/about'],['Vision & Mission','/institute/vision'],
          ['Director','/institute/administration/director'],['Photo Gallery','/institute/gallery']].map(([l,h]) => (
          <a key={l} href={h} className="ftr-link">» {l}</a>
        ))}
      </div>
    ),
  },
  {
    id: 'docs',
    label: 'Important Documents',
    content: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {['NIT Act 2007','Annual Report','NIRF Data','RTI Information','Transparency Manual'].map(d => (
          <a key={d} href="#" className="ftr-link">» {d}</a>
        ))}
      </div>
    ),
  },
  {
    id: 'resources',
    label: 'Useful Resources',
    content: (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        {[['SWAYAM','https://swayam.gov.in'],['NPTEL','https://nptel.ac.in'],
          ['JoSAA','https://josaa.nic.in'],['NIRF','https://nirf.org'],
          ['Ministry of Education','https://education.gov.in']].map(([l,h]) => (
          <a key={l} href={h} target="_blank" rel="noreferrer" className="ftr-link">» {l}</a>
        ))}
      </div>
    ),
  },
];

function AccordionSection({ section, open, onClick }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div style={{ borderBottom: '1px solid #2a4a70', marginBottom: '2px' }}>
      <div
        onClick={onClick}
        style={{
          cursor: 'pointer', padding: '8px 12px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          color: open ? '#35b0bd' : '#ccc',
          fontSize: '12px', fontWeight: 'bold',
          background: open ? '#001a3a' : 'transparent',
          borderRadius: '4px',
          transition: 'background 0.2s, color 0.2s',
          userSelect: 'none',
        }}
      >
        {section.label}
        <span style={{ transition: 'transform 0.3s', transform: open ? 'rotate(180deg)' : 'none', fontSize: '10px' }}>▼</span>
      </div>
      {open && (
        <div style={{
          padding: '10px 14px',
          animation: flipped ? 'ftr-flip 1s ease' : 'ftr-slideUp 0.25s ease',
        }}>
          {section.content}
        </div>
      )}
    </div>
  );
}

function AccordionChaos() {
  const [openSet, setOpenSet] = useState(new Set());
  const [contactAttempts, setContactAttempts] = useState(0);
  const [msg, setMsg]         = useState('');
  const [flipping, setFlipping] = useState(false);
  const msgTimer = useRef(null);

  useEffect(() => () => clearTimeout(msgTimer.current), []);

  const toggle = (id) => {
    if (id === 'contact') {
      const att = contactAttempts + 1;
      setContactAttempts(att);

      if (att === 1) {
        // Close immediately, open others
        setOpenSet(new Set(['quicklinks', 'docs', 'resources']));
        setMsg('Contact information is currently avoiding contact.');
        clearTimeout(msgTimer.current);
        msgTimer.current = setTimeout(() => setMsg(''), 3000);
        return;
      }
      if (att === 2) {
        // Open upside-down for 1s then restore
        setOpenSet(s => new Set([...s, 'contact']));
        setFlipping(true);
        clearTimeout(msgTimer.current);
        msgTimer.current = setTimeout(() => setFlipping(false), 1100);
        return;
      }
      // att >= 3: normal
    }
    setOpenSet(s => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id); else n.add(id);
      return n;
    });
    setMsg('');
  };

  return (
    <div>
      {msg && (
        <div style={{ fontSize: '11px', color: '#e67e22', marginBottom: '8px', animation: 'ftr-shake 0.3s ease' }}>
          ⚠ {msg}
        </div>
      )}
      {ACCORDION_SECTIONS.map(sec => (
        <div
          key={sec.id}
          style={{ transform: flipping && sec.id === 'contact' && openSet.has('contact') ? 'scaleY(-1)' : 'none', transition: 'transform 0.4s' }}
        >
          <AccordionSection
            section={sec}
            open={openSet.has(sec.id)}
            onClick={() => toggle(sec.id)}
          />
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   FOOTER LINKS WITH IDENTITY CRISIS
═══════════════════════════════════════════════════════ */
const BOTTOM_LINKS = [
  { label: 'Privacy Policy',      funny: 'Privacy Optional',       href: '#',         msg: 'Your privacy is optional here.' },
  { label: 'Disclaimer',          funny: 'Disclaimer Disclaimed',  href: '#',         msg: 'We disclaim this disclaimer.' },
  { label: 'Sitemap',             funny: 'Treasure Map',           href: '/sitemap',  msg: 'X marks the Contact Us page.' },
  { label: 'Accessibility',       funny: 'Inaccessibility',        href: '#',         msg: 'Working on it. Probably.' },
  { label: 'Hyperlinking Policy', funny: 'Link Feelings Policy',   href: '#',         msg: 'Links have feelings too.' },
  { label: 'Copyright Policy',    funny: 'Copy-wrong Policy',      href: '#',         msg: 'All wrongs reserved.' },
];

function IdentityCrisisLinks({ interactionsDone }) {
  const [revealed, setRevealed]   = useState(false);   // show real labels
  const [clickMsg, setClickMsg]   = useState('');
  const [clickIdx, setClickIdx]   = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  // After 5 total footer interactions, show real labels on hover
  const useRealLabel = interactionsDone >= 5;

  const handleClick = (item, i, e) => {
    if (!revealed) {
      e.preventDefault();
      setClickIdx(i);
      setClickMsg(item.msg);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        setClickMsg('');
        setClickIdx(null);
        // Allow navigation after joke
        window.location.href = item.href === '#' ? '#' : item.href;
      }, 1800);
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {BOTTOM_LINKS.map((item, i) => (
          <span key={i} style={{ position: 'relative' }}>
            <a
              href={item.href}
              onClick={(e) => handleClick(item, i, e)}
              style={{
                color: '#bbb', fontSize: '10px', textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => { e.target.style.color = '#35b0bd'; }}
              onMouseLeave={e => { e.target.style.color = '#bbb'; }}
            >
              {useRealLabel ? item.label : item.funny}
            </a>
            {clickIdx === i && clickMsg && (
              <span style={{
                position: 'absolute', bottom: '100%', left: '50%',
                transform: 'translateX(-50%)',
                background: '#2c3e50', color: '#fff',
                fontSize: '10px', padding: '3px 8px', borderRadius: '4px',
                whiteSpace: 'nowrap', marginBottom: '4px', zIndex: 200,
                animation: 'ftr-slideUp 0.2s ease',
              }}>
                {clickMsg}
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   QUICK LINKS — Contact Us escaping
═══════════════════════════════════════════════════════ */
const QUICK_LINKS_DATA = [
  { label: 'Home',               href: '/' },
  { label: 'About MNNIT',        href: '/institute/about' },
  { label: 'Vision & Mission',   href: '/institute/vision' },
  { label: 'Director',           href: '/institute/administration/director' },
  { label: 'Board of Governors', href: '/institute/administration/bog' },
  { label: 'NIRF Data',          href: '#' },
  { label: 'Annual Report',      href: '#' },
  { label: 'RTI',                href: '#' },
  { label: 'Photo Gallery',      href: '/institute/gallery' },
  { label: 'Contact Us',         href: '/contact' },
];

// Deterministic swaps for Contact Us link
const CONTACT_SWAPS = [9, 0, 8, 7]; // contact (idx 9) swaps with these indices on each hover

function EscapingQuickLinks({ onInteract }) {
  const [order, setOrder]       = useState(() => QUICK_LINKS_DATA.map((_, i) => i));
  const [hoverCount, setHoverCount] = useState(0);
  const [shrinkContact, setShrinkContact] = useState(false);
  const [rotateContact, setRotateContact] = useState(false);
  const [swapping, setSwapping] = useState(null);
  const hoverLock = useRef(false);

  const contactDisplayPos = order.indexOf(9); // current visual position of Contact Us

  const handleContactHover = useCallback(() => {
    if (hoverLock.current) return;
    hoverLock.current = true;
    setTimeout(() => { hoverLock.current = false; }, 700);

    const h = hoverCount + 1;
    setHoverCount(h);
    onInteract();

    if (h <= 2) {
      // Swap contact with another item
      const swapWith = CONTACT_SWAPS[Math.min(h - 1, CONTACT_SWAPS.length - 1)];
      const posContact = order.indexOf(9);
      const posTarget  = order.indexOf(swapWith);
      if (posContact !== -1 && posTarget !== -1) {
        setSwapping([posContact, posTarget]);
        setTimeout(() => {
          setOrder(o => {
            const n = [...o];
            [n[posContact], n[posTarget]] = [n[posTarget], n[posContact]];
            return n;
          });
          setSwapping(null);
        }, 350);
      }
    } else if (h === 3) {
      setShrinkContact(true);
    } else if (h === 4) {
      setShrinkContact(false);
      setRotateContact(true);
    }
    // h >= 5: allow click normally (no more chaos)
  }, [hoverCount, order, onInteract]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', position: 'relative' }}>
      {order.map((dataIdx, displayIdx) => {
        const item = QUICK_LINKS_DATA[dataIdx];
        const isContact = dataIdx === 9;
        const isSwapping = swapping && (displayIdx === swapping[0] || displayIdx === swapping[1]);

        return (
          <a
            key={dataIdx}
            href={item.href}
            className="ftr-link"
            onMouseEnter={isContact && hoverCount < 5 ? handleContactHover : undefined}
            style={{
              transform: isContact && rotateContact ? 'rotate(5deg)' : isContact && shrinkContact ? 'scale(0.75)' : 'none',
              fontSize: isContact && shrinkContact ? '9px' : '11px',
              animation: isSwapping ? 'ftr-swap 0.35s ease' : 'none',
              transition: 'transform 0.3s, font-size 0.3s',
              display: 'block',
            }}
          >
            » {item.label}
          </a>
        );
      })}
      {hoverCount > 0 && hoverCount < 5 && (
        <div style={{ fontSize: '9px', color: '#555', marginTop: '4px' }}>
          Contact Us escaped {hoverCount} time{hoverCount !== 1 ? 's' : ''} ({5 - hoverCount} to go)
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   BACK TO TOP BETRAYAL
═══════════════════════════════════════════════════════ */
function BackToTopBetrayal({ onInteract }) {
  const [clicks, setClicks]   = useState(0);
  const [msg, setMsg]         = useState('');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    const c = clicks + 1;
    setClicks(c);
    onInteract();

    if (c === 1) {
      // Scroll up, then back down
      window.scrollTo({ top: 0, behavior: 'smooth' });
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        setMsg("Nice try. You're not leaving that easily.");
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setMsg(''), 3000);
      }, 900);
    } else {
      // Second click: actually goes to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setMsg('Your escape request has been approved.');
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMsg(''), 2500);
    }
  };

  return (
    <div style={{ textAlign: 'center', margin: '16px 0 8px' }}>
      <button
        className="ftr-btn ftr-btn-purple"
        onClick={handleClick}
        style={{ fontSize: '14px', padding: '11px 28px', letterSpacing: '0.03em' }}
      >
        🚀 ESCAPE THIS WEBSITE
      </button>
      {msg && (
        <div style={{
          marginTop: '6px', fontSize: '11px', color: '#ffd700',
          animation: 'ftr-slideUp 0.3s ease', fontStyle: 'italic',
        }}>
          {msg}
        </div>
      )}
      {clicks === 0 && (
        <div style={{ fontSize: '9px', color: '#555', marginTop: '4px' }}>
          First attempt: results may vary.
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   ACHIEVEMENT UNLOCK
═══════════════════════════════════════════════════════ */
function AchievementButton({ interactionsDone }) {
  const [phase, setPhase] = useState('hidden'); // hidden | button | achievement | fake-bottom | done
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (interactionsDone >= 5 && phase === 'hidden') setPhase('button');
  }, [interactionsDone, phase]);

  const handleClick = () => {
    setPhase('achievement');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPhase('fake-bottom');
      timer.current = setTimeout(() => setPhase('done'), 2000);
    }, 3500);
  };

  if (phase === 'hidden') return null;

  if (phase === 'button') return (
    <div style={{ textAlign: 'center', marginTop: '12px', animation: 'ftr-slideUp 0.4s ease' }}>
      <button
        className="ftr-btn ftr-btn-green"
        style={{ fontSize: '11px', padding: '6px 16px' }}
        onClick={handleClick}
      >
        🏆 Congratulations, You Reached the Bottom.
      </button>
    </div>
  );

  if (phase === 'achievement') return (
    <div style={{ position: 'relative', margin: '12px 0', animation: 'ftr-slideUp 0.4s ease', overflow: 'hidden' }}>
      <MiniConfetti />
      <div style={{
        background: 'linear-gradient(135deg,#1a0a3a,#0a1a3a)',
        border: '2px solid #ffd700', borderRadius: '10px',
        padding: '20px 24px', textAlign: 'center',
      }}>
        <div style={{ fontSize: '36px', marginBottom: '8px' }}>🏆</div>
        <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#ffd700', marginBottom: '4px' }}>
          ACHIEVEMENT UNLOCKED: FOOTER SURVIVOR
        </div>
        <div style={{ fontSize: '12px', color: '#bbb', marginBottom: '12px', lineHeight: 1.5 }}>
          You have successfully wasted more time finding Contact Us than contacting us.
        </div>
        <div style={{ fontSize: '11px', color: '#e67e22', fontStyle: 'italic' }}>
          Unfortunately, this is not the actual bottom.
        </div>
      </div>
    </div>
  );

  if (phase === 'fake-bottom') return (
    <>
      {/* Normal achievement banner */}
      <div style={{
        background: 'linear-gradient(135deg,#1a0a3a,#0a1a3a)',
        border: '2px solid #ffd700', borderRadius: '10px',
        padding: '12px 20px', textAlign: 'center', marginBottom: '8px',
        fontSize: '12px', color: '#ffd700',
      }}>
        🏆 ACHIEVEMENT UNLOCKED: FOOTER SURVIVOR
      </div>
      {/* Fake additional footer */}
      <div style={{
        background: '#000820', border: '1px solid #333', padding: '16px',
        fontSize: '10px', color: '#444', textAlign: 'center',
        animation: 'ftr-slideUp 0.3s ease',
      }}>
        <div style={{ color: '#333', marginBottom: '4px' }}>FOOTER v2.0 — This is not the actual bottom.</div>
        <div>© {new Date().getFullYear() + 1} MNNIT Allahabad (Future Edition) · All Rights Reserved · Probably</div>
        <div style={{ marginTop: '4px' }}>Designed by no one · Developed by necessity · Approved by nobody</div>
      </div>
    </>
  );

  // done
  return (
    <div style={{ textAlign: 'center', fontSize: '10px', color: '#555', marginTop: '8px' }}>
      🏆 Footer Survivor — Achievement collected.
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   RUNAWAY FOOTER SHELL
   Uses a margin-bottom trick to push the footer down without
   infinite scroll — capped at 3 movements, max 1200px extra.
═══════════════════════════════════════════════════════ */
const ESCAPE_MSGS = [
  'Not the bottom yet.',
  'Keep scrolling.',
  'Almost there. Probably.',
  'Congratulations! You found the bottom.',
];

const MAX_ESCAPES = 3;
const ESCAPE_STEP = 350; // px per escape

/* ═══════════════════════════════════════════════════════
   TOP-LEVEL FOOTER
═══════════════════════════════════════════════════════ */
const Footer = () => {
  /* ── Runaway footer state ── */
  const [extraMargin, setExtraMargin]   = useState(0);     // px pushed below content
  const [escapeCount, setEscapeCount]   = useState(0);
  const [escapeMsg, setEscapeMsg]       = useState('');
  const [interactionsDone, setInteractionsDone] = useState(0);
  const footerRef   = useRef(null);
  const observerRef = useRef(null);
  const escapeLock  = useRef(false);
  const msgTimer    = useRef(null);

  const interact = useCallback(() => {
    setInteractionsDone(c => c + 1);
  }, []);

  /* ── IntersectionObserver: footer approaching viewport ── */
  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !escapeLock.current && escapeCount < MAX_ESCAPES) {
            escapeLock.current = true;
            const nextCount = escapeCount + 1;
            setEscapeCount(nextCount);
            setExtraMargin(m => m + ESCAPE_STEP);
            setEscapeMsg(ESCAPE_MSGS[Math.min(nextCount - 1, ESCAPE_MSGS.length - 2)]);
            clearTimeout(msgTimer.current);
            msgTimer.current = setTimeout(() => {
              setEscapeMsg('');
              escapeLock.current = false;
            }, 2500);
            interact();
          } else if (entry.isIntersecting && escapeCount >= MAX_ESCAPES && !escapeLock.current) {
            escapeLock.current = true;
            setEscapeMsg(ESCAPE_MSGS[ESCAPE_MSGS.length - 1]);
            clearTimeout(msgTimer.current);
            msgTimer.current = setTimeout(() => {
              setEscapeMsg('');
            }, 3000);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 100px 0px' }
    );

    observerRef.current.observe(footer);
    return () => {
      observerRef.current?.disconnect();
      clearTimeout(msgTimer.current);
    };
  }, [escapeCount, interact]);

  const prefersReduced = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  const effectiveMargin = prefersReduced ? 0 : extraMargin;

  return (
    <>
      <style>{FTR_STYLES}</style>

      {/* Spacer that pushes footer down without breaking layout */}
      {effectiveMargin > 0 && (
        <div style={{ height: effectiveMargin + 'px', transition: 'height 0.5s ease', pointerEvents: 'none' }} />
      )}

      {/* Escape message toast */}
      {escapeMsg && (
        <div style={{
          position: 'fixed', bottom: '80px', left: '50%',
          transform: 'translateX(-50%)',
          background: '#2c3e50', color: '#fff',
          fontSize: '12px', padding: '8px 18px',
          borderRadius: '20px', zIndex: 9000,
          boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          animation: 'ftr-slideUp 0.3s ease',
          whiteSpace: 'nowrap',
        }}>
          {escapeMsg}
        </div>
      )}

      <footer ref={footerRef} className="site-footer" style={{ transition: 'margin-top 0.5s ease' }}>

        {/* Back to Top */}
        <div style={{ background: '#001a3a', borderBottom: '1px solid #2a4a70', padding: '10px 0' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px' }}>
            <BackToTopBetrayal onInteract={interact} />
          </div>
        </div>

        {/* Main footer body */}
        <div style={{ padding: '20px 0 10px', borderBottom: '1px solid #2a4a70' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>

            {/* Col 1: About + Newsletter */}
            <div style={{ flex: '2 1 250px' }}>
              <div className="footer-heading">About MNNIT</div>
              <p style={{ fontSize: '11px', color: '#bbb', lineHeight: '1.6', marginBottom: '8px' }}>
                Motilal Nehru National Institute of Technology (MNNIT) Allahabad is one of the premier National Institutes of Technology in India,
                located in Prayagraj (Allahabad), Uttar Pradesh. Established in 1961, it is an Institute of National Importance.
              </p>
              <NewsletterWidget />
            </div>

            {/* Col 2: Accordion chaos */}
            <div style={{ flex: '1 1 180px' }}>
              <div className="footer-heading">Information</div>
              <AccordionChaos />
            </div>

            {/* Col 3: Quick Links with escaping Contact Us */}
            <div style={{ flex: '1 1 150px' }}>
              <div className="footer-heading">Quick Links</div>
              <EscapingQuickLinks onInteract={interact} />
            </div>

            {/* Col 4: Academics */}
            <div style={{ flex: '1 1 150px' }}>
              <div className="footer-heading">Academics</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                {[
                  ['UG Programmes', '/academic/ug'],
                  ['PG Programmes', '/academic/pg'],
                  ['Doctoral Programmes', '/academic/phd'],
                  ['Academic Calendar', '/academic/calendar'],
                  ['Academic Portal', '/academic-portal'],
                  ['Ordinances', '/academic/ordinances'],
                  ['Senate', '/academic/senate'],
                  ['Admissions', '#'],
                  ['Examinations', '#'],
                  ['Fee Structure', '#'],
                ].map(([label, href], i) => (
                  <a key={i} href={href} className="ftr-link">» {label}</a>
                ))}
              </div>
            </div>

            {/* Col 5: Student Corner */}
            <div style={{ flex: '1 1 150px' }}>
              <div className="footer-heading">Student Corner</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                {[
                  ['Academic Portal', '/academic-portal'],
                  ['Library OPAC', '/facilities/library'],
                  ['Hostel Information', '/facilities/hostels'],
                  ['Health Centre', '/facilities/health'],
                  ['Placement Cell', '#'],
                  ['Alumni Portal', '#'],
                  ['Grievance Portal', '#'],
                  ['Anti-Ragging', '#'],
                  ['Student Council', '#'],
                  ['Gymkhana', '#'],
                ].map(([label, href], i) => (
                  <a key={i} href={href} className="ftr-link">» {label}</a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Achievement button (unlocks after 5 interactions) */}
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px' }}>
          <AchievementButton interactionsDone={interactionsDone} />
        </div>

        {/* Bottom bar */}
        <div style={{ padding: '8px 0', background: '#00245a' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            {/* Copyright with year slot machine */}
            <div style={{ fontSize: '11px', color: '#bbb', display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'wrap' }}>
              © <YearSlotMachine /> Motilal Nehru National Institute of Technology Allahabad. All Rights Reserved.
            </div>

            {/* Identity-crisis bottom links */}
            <IdentityCrisisLinks interactionsDone={interactionsDone} />

            <div style={{ fontSize: '10px', color: '#888' }}>
              Designed &amp; Developed by MNNIT Web Team
            </div>
          </div>
        </div>

        {/* Dev reset */}
        <div style={{ background: '#000820', padding: '4px', textAlign: 'center' }}>
          <button
            onClick={() => {
              setExtraMargin(0); setEscapeCount(0); setEscapeMsg('');
              setInteractionsDone(0); escapeLock.current = false;
            }}
            style={{ background: 'none', border: 'none', color: '#333', fontSize: '9px', cursor: 'pointer' }}
          >
            DEV: Reset Footer
          </button>
        </div>
      </footer>
    </>
  );
};

export default Footer;
