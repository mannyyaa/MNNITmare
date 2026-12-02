import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useChaos } from '../context/ChaosContext.jsx';

/* ── Notice data with deliberately wrong badge metadata ── */
const items = [
  {
    text: 'Promotion of Non-teaching staff through the Departmental Promotion Committee [DPC]...',
    badge: 'new',   // normal NEW
    link: '#',
    date: '28 Nov 2026',
  },
  {
    text: 'List of Selected Candidates for engagement of Part Time Trainers/Coaches vide Advt No. 08/2026 dated 29.09.26...',
    badge: 'newish', // "NEW-ish"
    link: '#',
    date: '25 Nov 2026',
  },
  {
    text: 'Information regarding PhD Admission process for Even Semester AY 2026-27...',
    badge: 'new',
    link: '#',
    date: '20 Nov 2026',
  },
  {
    text: 'ADDENDUM: Advt No. 09/2026 dt: 12.10.2026 for engagement of Part Time General Duty Doctors...',
    badge: 'ancient', // "Ancient History" on a 2026 notice
    link: '#',
    date: '12 Oct 2026',
  },
  {
    text: 'A Welcome Message from the Director to the Newly Admitted Students',
    badge: 'new',
    link: '#',
    date: '1 Nov 2026',
  },
  {
    // Fictional old notice with a giant NEW!!! badge
    text: '[PARODY] Notice regarding submission of handwritten assignments — All students must submit 500-word essay on the importance of notices.',
    badge: 'fake-old-new',  // 2012 date but NEW!!!
    link: '#',
    date: '14 Mar 2012',
    fictional: true,
  },
  {
    text: 'Tender Notice No. 07/CWM — Supply of Civil Works Material',
    badge: null,
    link: '#',
    date: '5 Nov 2026',
  },
  {
    text: 'Recruitment of Non-Teaching Staff — Applications invited for various positions',
    badge: null,
    link: '#',
    date: '1 Nov 2026',
  },
  {
    text: 'PhD Viva-Voce Examination Schedule - December 2026',
    badge: null,
    link: '#',
    date: '28 Oct 2026',
  },
  {
    text: 'Academic Calendar 2026-27 — Click to Download',
    badge: null,
    link: '#',
    date: '20 Oct 2026',
  },
];

/* ═══════════════════════════════════════════════════════════
   MODALS
═══════════════════════════════════════════════════════════ */
function Overlay({ children }) {
  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: 'rgba(0,0,0,0.55)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 8000,
    }}>
      <div style={{
        background: '#fff', borderRadius: '6px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
        maxWidth: '400px', width: '90vw',
        animation: 'annc-slideUp 0.2s ease',
      }}>
        {children}
      </div>
    </div>
  );
}

function ABtn({ children, onClick, danger, grey }) {
  return (
    <button onClick={onClick} style={{
      background: danger ? '#c00' : grey ? '#888' : '#35b0bd',
      color: '#fff', border: 'none', borderRadius: '4px',
      padding: '7px 18px', fontSize: '12px', cursor: 'pointer',
      boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
    }}>
      {children}
    </button>
  );
}

/* ── The 4-stage modal chain ──────────────────────────────── */
function NoticeModalChain({ item, onClose }) {
  const [stage, setStage] = useState('auth');   // auth | tos | unauthorized | loading | superseded
  const [pdfStage, setPdfStage] = useState(null);  // null | loading | done
  const [pdfPct, setPdfPct] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  /* Start fake loading when we reach 'loading' */
  useEffect(() => {
    if (stage !== 'loading') return;
    timerRef.current = setTimeout(() => setStage('superseded'), 2200);
  }, [stage]);

  /* PDF progress bar */
  useEffect(() => {
    if (pdfStage !== 'loading') return;
    let cur = 0;
    const t = setInterval(() => {
      cur += Math.random() * 4 + 1;
      if (cur >= 99) {
        cur = 99;
        clearInterval(t);
        setPdfPct(99);
        setTimeout(() => setPdfStage('done'), 1200);
        return;
      }
      setPdfPct(Math.round(cur));
    }, 100);
    return () => clearInterval(t);
  }, [pdfStage]);

  const downloadFake = () => {
    const content = `MNNITmare — Officially Unofficial Notice
════════════════════════════════════════

Subject: Please Refer to Previous Notice

This notice has been revised, postponed, superseded,
and emotionally evaluated.

For further information, please contact the concerned pigeon.

The pigeon's office hours are: TBD.

════════════════════════════════════════
This is a fictional Worst UI/UX competition parody.
It is not an official document of MNNIT Allahabad.
Official site: https://www.mnnit.ac.in
════════════════════════════════════════
`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MNNITmare_Official_Notice_Parody.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  /* Stage: auth */
  if (stage === 'auth') return (
    <Overlay>
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '24px', marginBottom: '8px' }}>🔐</div>
        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '6px', color: '#333' }}>
          Authorization Required
        </div>
        <div style={{ fontSize: '12px', color: '#555', marginBottom: '18px', lineHeight: 1.5 }}>
          Are you authorized to read this announcement?
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <ABtn onClick={() => setStage('tos')}>Yes, I am a student</ABtn>
          <ABtn danger onClick={() => setStage('unauthorized')}>No, I am just curious</ABtn>
        </div>
      </div>
    </Overlay>
  );

  /* Stage: tos */
  if (stage === 'tos') return (
    <Overlay>
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '24px', marginBottom: '8px' }}>📜</div>
        <div style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
          Terms & Conditions of Reading Notices
        </div>
        <div style={{
          fontSize: '10px', color: '#777', marginBottom: '14px',
          lineHeight: 1.6, textAlign: 'left',
          maxHeight: '100px', overflow: 'auto',
          border: '1px solid #eee', padding: '8px', borderRadius: '4px',
          background: '#fafafa',
        }}>
          By reading this notice, you agree that: (1) You have read this notice. (2) Having read this notice, you agree to have read this notice. (3) The Institute is not responsible for any academic consequences of having read this notice. (4) This notice may contain traces of important information. (5) You consent to the possibility that this notice supersedes all previous notices, including this one. (6) Any knowledge gained from reading this notice is entirely your own responsibility. (7) The Institute reserves the right to revise these terms without notice. (8) This notice does not constitute legal advice, academic guidance, or life coaching.
        </div>
        <div style={{ fontSize: '12px', color: '#555', marginBottom: '16px' }}>
          Please confirm that you have read the terms and conditions of reading notices.
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <ABtn onClick={() => setStage('loading')}>I Accept (I did not read them)</ABtn>
          <ABtn grey onClick={onClose}>I Refuse</ABtn>
        </div>
      </div>
    </Overlay>
  );

  /* Stage: unauthorized */
  if (stage === 'unauthorized') return (
    <Overlay>
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>🚨</div>
        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#c00', marginBottom: '8px' }}>
          Unauthorized Curiosity Detected
        </div>
        <div style={{ fontSize: '12px', color: '#555', marginBottom: '16px', lineHeight: 1.5 }}>
          Your curiosity has been logged.
          <br />Please report to the Office of Academic Curiosity Management.
          <br /><span style={{ fontSize: '10px', color: '#aaa' }}>
            (Office hours: Whenever they feel like it.)
          </span>
        </div>
        <ABtn onClick={onClose}>I understand. I am ashamed.</ABtn>
      </div>
    </Overlay>
  );

  /* Stage: loading */
  if (stage === 'loading') return (
    <Overlay>
      <div style={{ padding: '28px 24px', textAlign: 'center' }}>
        <div style={{ fontSize: '28px', marginBottom: '10px', animation: 'annc-spin 1s linear infinite', display: 'inline-block' }}>⏳</div>
        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333', marginBottom: '8px' }}>
          Notice Viewer
        </div>
        <div style={{ fontSize: '13px', color: '#888', animation: 'annc-pulse 1s ease-in-out infinite' }}>
          Loading notice... Please wait for administrative approval.
        </div>
        <div style={{ fontSize: '10px', color: '#aaa', marginTop: '8px' }}>
          Average approval time: 3–5 academic years.
        </div>
      </div>
    </Overlay>
  );

  /* Stage: superseded — the actual notice + PDF section */
  if (stage === 'superseded') {
    if (pdfStage === 'loading') return (
      <Overlay>
        <div style={{ padding: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333', marginBottom: '14px' }}>
            📄 PDF Viewer
          </div>
          <div style={{ fontSize: '12px', color: '#555', marginBottom: '8px' }}>
            Loading page 1 of 847...
          </div>
          <div style={{ background: '#e0e0e0', borderRadius: '8px', height: '16px', overflow: 'hidden', marginBottom: '6px' }}>
            <div style={{ height: '100%', width: pdfPct + '%', background: '#35b0bd', transition: 'width 0.1s linear', borderRadius: '8px' }} />
          </div>
          <div style={{ fontSize: '11px', color: '#888' }}>{pdfPct}% — Generating administrative confusion...</div>
        </div>
      </Overlay>
    );

    if (pdfStage === 'done') return (
      <Overlay>
        <div style={{ padding: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '28px', marginBottom: '8px' }}>✅</div>
          <div style={{ fontSize: '13px', color: '#333', marginBottom: '8px', fontWeight: 'bold' }}>
            PDF successfully converted into administrative confusion.
          </div>
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
            <ABtn onClick={downloadFake}>⬇ Download Notice</ABtn>
            <ABtn grey onClick={onClose}>Close</ABtn>
          </div>
        </div>
      </Overlay>
    );

    return (
      <Overlay>
        <div style={{ padding: '24px' }}>
          <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333', marginBottom: '12px' }}>
            📋 Notice Viewer
          </div>
          <div style={{
            background: '#fff9f9', border: '1px solid #eee',
            borderRadius: '4px', padding: '12px', marginBottom: '12px',
            fontSize: '12px', color: '#c00', lineHeight: 1.6,
          }}>
            <strong>NOTICE:</strong> This notice has been superseded by another notice.
            <div style={{ marginTop: '6px', fontSize: '10px', color: '#aaa' }}>
              Original notice: <em>"{item.text.slice(0, 60)}..."</em>
              <br />Status: Superseded by Notice ref. circular dated TBD.
              <br />Superseding notice: Also superseded.
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <ABtn onClick={() => { setPdfStage('loading'); setPdfPct(0); }}>📄 Download PDF</ABtn>
            <ABtn grey onClick={onClose}>Close</ABtn>
          </div>
        </div>
      </Overlay>
    );
  }

  return null;
}

/* ═══════════════════════════════════════════════════════════
   Badge component
═══════════════════════════════════════════════════════════ */
function Badge({ type }) {
  const [hovered, setHovered] = useState(false);

  if (!type) return null;

  if (type === 'fake-old-new') return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-block',
        background: hovered ? '#888' : '#c00',
        color: '#fff',
        fontSize: hovered ? '8px' : '10px',
        fontWeight: 'bold',
        padding: hovered ? '1px 3px' : '2px 5px',
        borderRadius: '2px',
        marginLeft: '5px',
        verticalAlign: 'middle',
        animation: 'annc-blink-fast 0.4s step-end infinite',
        cursor: 'default',
        transition: 'font-size 0.1s, background 0.15s',
        letterSpacing: hovered ? 0 : '0.03em',
      }}
    >
      {hovered ? 'OLD' : 'NEW!!!'}
    </span>
  );

  if (type === 'ancient') return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-block',
        background: hovered ? '#c00' : '#888',
        color: '#fff',
        fontSize: '8px',
        fontWeight: 'bold',
        padding: '1px 4px',
        borderRadius: '2px',
        marginLeft: '5px',
        verticalAlign: 'middle',
        cursor: 'default',
      }}
    >
      {hovered ? 'NEW' : 'Ancient History'}
    </span>
  );

  if (type === 'newish') return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-block',
        background: hovered ? '#888' : '#e67e22',
        color: '#fff',
        fontSize: '8px',
        fontWeight: 'bold',
        padding: '1px 4px',
        borderRadius: '2px',
        marginLeft: '5px',
        verticalAlign: 'middle',
        animation: 'annc-blink 1.2s step-end infinite',
        cursor: 'default',
      }}
    >
      {hovered ? 'OLD-ish' : 'NEW-ish'}
    </span>
  );

  // normal 'new'
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-block',
        background: hovered ? '#888' : '#c00',
        color: '#fff',
        fontSize: '8px',
        fontWeight: 'bold',
        padding: '1px 4px',
        borderRadius: '2px',
        marginLeft: '5px',
        verticalAlign: 'middle',
        cursor: 'default',
      }}
    >
      {hovered ? 'OLD' : 'NEW'}
    </span>
  );
}

/* ═══════════════════════════════════════════════════════════
   AnnouncementsPanel
═══════════════════════════════════════════════════════════ */
const AnnouncementsPanel = ({ height = 320 }) => {
  const navigate = useNavigate();
  const { level, bump, interactions, popupSeen, setPopupSeen } = useChaos();

  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const posYRef  = useRef(0);
  const posXRef  = useRef(0);
  const rafRef   = useRef(null);
  const hoverRef = useRef(false);

  /* Show "read zero" popup after 10 interactions — only once */
  const [zeroPopup, setZeroPopup] = useState(false);
  useEffect(() => {
    if (interactions >= 10 && !popupSeen) {
      setZeroPopup(true);
      setPopupSeen(true);
    }
  }, [interactions, popupSeen, setPopupSeen]);

  /* rAF scroll — vertical normally, vertical + horizontal at 10× on hover */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const BASE_SPEED = 0.6 + level * 0.15;
    const HOVER_MULTIPLIER = 10;

    const step = () => {
      const isHovering = hoverRef.current;
      const speedY = isHovering ? BASE_SPEED * HOVER_MULTIPLIER : BASE_SPEED;
      const speedX = isHovering ? BASE_SPEED * HOVER_MULTIPLIER : 0;

      const totalH = track.scrollHeight / 2;
      const totalW = track.scrollWidth  / 2;

      posYRef.current += speedY;
      if (posYRef.current >= totalH) posYRef.current = 0;

      if (isHovering) {
        posXRef.current += speedX;
        if (posXRef.current >= totalW) posXRef.current = 0;
      } else {
        // drift back to 0 when not hovering
        posXRef.current = Math.max(0, posXRef.current - speedY * 2);
      }

      track.style.transform = `translate(-${posXRef.current}px, -${posYRef.current}px)`;
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [level]);

  /* Modal state */
  const [activeItem, setActiveItem] = useState(null);

  const doubled = [...items, ...items];

  /* chaos-driven misalignment */
  const getItemStyle = (i) => {
    if (level < 2) return {};
    return {
      marginLeft: level >= 2 && i % 3 === 0 ? `${level * 4}px` : '0',
      marginRight: level >= 2 && i % 3 === 1 ? `${level * 3}px` : '0',
    };
  };

  return (
    <>
      {/* Keyframe injection */}
      <style>{`
        @keyframes annc-slideUp {
          from { transform: translateY(16px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes annc-spin { to { transform: rotate(360deg); } }
        @keyframes annc-pulse {
          0%,100% { opacity: 1; } 50% { opacity: 0.4; }
        }
        @keyframes annc-blink {
          0%,100% { opacity: 1; } 50% { opacity: 0; }
        }
        @keyframes annc-blink-fast {
          0%,100% { opacity: 1; } 33% { opacity: 0; } 66% { opacity: 1; }
        }
        .annc-hover-shrink { transition: font-size 0.4s ease; font-size: 12px; }
        .annc-hover-shrink:hover { font-size: 8px !important; }
        .annc-hover-shrink::selection { background: transparent; }
        .annc-hover-shrink::-moz-selection { background: transparent; }
      `}</style>

      {/* "Read zero" chaos popup */}
      {zeroPopup && (
        <div style={{
          position: 'fixed', bottom: '20px', right: '20px',
          background: '#2c3e50', color: '#fff',
          borderRadius: '6px', padding: '12px 16px',
          fontSize: '12px', zIndex: 9000,
          boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
          maxWidth: '260px', lineHeight: 1.5,
          animation: 'annc-slideUp 0.3s ease',
        }}>
          🎉 <strong>Congratulations!</strong>
          <br />You have successfully read zero announcements.
          <button
            onClick={() => setZeroPopup(false)}
            style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', float: 'right', fontSize: '12px', marginTop: '-2px' }}
          >✕</button>
        </div>
      )}

      {/* Notice modal chain */}
      {activeItem !== null && (
        <NoticeModalChain
          item={items[activeItem]}
          onClose={() => setActiveItem(null)}
        />
      )}

      <div className="annc-panel" style={{ height }}>
        <div className="annc-heading">ANNOUNCEMENTS</div>

        {/* Scrolling list */}
        <div
          ref={containerRef}
          className="annc-list"
          style={{ overflow: 'hidden', flex: 1 }}
          onMouseEnter={() => { hoverRef.current = true; bump(); }}
          onMouseLeave={() => { hoverRef.current = false; }}
        >
          <div ref={trackRef} style={{ display: 'inline-block', minWidth: '200%' }}>
            {doubled.map((item, i) => (
              <div
                key={i}
                className="annc-item"
                style={getItemStyle(i)}
                onClick={() => {
                  const realIdx = i % items.length;
                  setActiveItem(realIdx);
                  bump();
                }}
              >
                {/* Text shrinks on hover, blurs on selection */}
                <span
                  className="annc-hover-shrink"
                  style={{
                    display: 'inline',
                    color: item.fictional ? '#888' : '#333',
                    fontStyle: item.fictional ? 'italic' : 'normal',
                    cursor: 'pointer',
                    userSelect: 'none',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.filter = 'blur(0)';
                    bump();
                  }}
                  onMouseMove={e => {
                    // blur text briefly on selection attempt
                    if (window.getSelection()?.toString()) {
                      e.currentTarget.style.filter = 'blur(2px)';
                      setTimeout(() => { e.currentTarget.style.filter = 'blur(0)'; }, 300);
                    }
                  }}
                >
                  {item.text}
                </span>
                <Badge type={item.badge} />
                {item.fictional && (
                  <span style={{ fontSize: '9px', color: '#bbb', marginLeft: '4px' }}>
                    [{item.date}]
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* View All link → announcements page */}
        <div className="annc-viewall">
          <span
            onClick={() => { navigate('/announcements'); bump(); }}
            style={{ color: '#35b0bd', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
          >
            View All
          </span>
        </div>
      </div>
    </>
  );
};

export default AnnouncementsPanel;
