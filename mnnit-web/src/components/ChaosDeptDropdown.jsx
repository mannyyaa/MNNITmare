/**
 * ChaosDeptDropdown.jsx
 * ─────────────────────────────────────────────────────────────
 * The intentionally terrible, early-2000s-parody Department
 * dropdown. Every category gets its own horrific design.
 * All URLs & department names are preserved exactly.
 * ─────────────────────────────────────────────────────────────
 */
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/* ── Utility: delay-open hook ───────────────────────────── */
function useDelayedOpen(delayMs = 0) {
  const [open, setOpen] = useState(false);
  const timer = useRef(null);

  const onEnter = useCallback(() => {
    if (delayMs === 0) { setOpen(true); return; }
    timer.current = setTimeout(() => setOpen(true), delayMs);
  }, [delayMs]);

  const onLeave = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(false);
  }, []);

  return { open, onEnter, onLeave };
}

/* ══════════════════════════════════════════════════════════
   ENGINEERING — giant nested submenu, opens right
   ══════════════════════════════════════════════════════════ */
const engineeringDepts = [
  {
    label: 'Applied Mechanics', path: '/department/applied-mechanics',
    children: [
      { label: 'Courses', path: '/department/applied-mechanics/courses' },
      { label: 'Faculty Profile', path: '/department/applied-mechanics/faculty' },
      { label: 'Research', path: '/department/applied-mechanics/research' },
      { label: 'Publications', path: '/department/applied-mechanics/publications' },
      { label: 'Laboratories', path: '/department/applied-mechanics/labs' },
    ],
  },
  {
    label: 'Biotechnology', path: '/department/biotechnology',
    children: [
      { label: 'Courses', path: '/department/biotechnology/courses' },
      { label: 'Faculty Profile', path: '/department/biotechnology/faculty' },
      { label: 'Research', path: '/department/biotechnology/research' },
      { label: 'Publications', path: '/department/biotechnology/publications' },
      { label: 'Laboratories', path: '/department/biotechnology/labs' },
    ],
  },
  {
    label: 'Chemical Engineering', path: '/department/chemical',
    children: [
      { label: 'Courses', path: '/department/chemical/courses' },
      { label: 'Faculty Profile', path: '/department/chemical/faculty' },
      { label: 'Research', path: '/department/chemical/research' },
      { label: 'Publications', path: '/department/chemical/publications' },
      { label: 'Laboratories', path: '/department/chemical/labs' },
    ],
  },
  {
    label: 'Civil Engineering', path: '/department/civil',
    children: [
      { label: 'Courses', path: '/department/civil/courses' },
      { label: 'Faculty Profile', path: '/department/civil/faculty' },
      { label: 'Research', path: '/department/civil/research' },
      { label: 'Publications', path: '/department/civil/publications' },
      { label: 'Laboratories', path: '/department/civil/labs' },
    ],
  },
  {
    label: 'Computer Science & Engg.', path: '/department/cse',
    children: [
      { label: 'Courses', path: '/department/cse/courses' },
      { label: 'Faculty Profile', path: '/department/cse/faculty' },
      { label: 'Research', path: '/department/cse/research' },
      { label: 'Publications', path: '/department/cse/publications' },
      { label: 'Laboratories', path: '/department/cse/labs' },
      { label: 'List Of Ph.D Students', path: '/department/cse/phd-students' },
    ],
  },
  {
    label: 'Electrical Engineering', path: '/department/electrical',
    children: [
      { label: 'Courses', path: '/department/electrical/courses' },
      { label: 'Faculty Profile', path: '/department/electrical/faculty' },
      { label: 'Research', path: '/department/electrical/research' },
      { label: 'Publications', path: '/department/electrical/publications' },
      { label: 'Laboratories', path: '/department/electrical/labs' },
      { label: 'Department Website', path: '/department/electrical/website' },
    ],
  },
  {
    label: 'Electronics & Comm. Engg.', path: '/department/ece',
    children: [
      { label: 'Courses', path: '/department/ece/courses' },
      { label: 'Faculty Profile', path: '/department/ece/faculty' },
      { label: 'Research', path: '/department/ece/research' },
      { label: 'Publications', path: '/department/ece/publications' },
      { label: 'Laboratories', path: '/department/ece/labs' },
    ],
  },
  {
    label: 'Mechanical Engineering', path: '/department/mechanical',
    children: [
      { label: 'Courses', path: '/department/mechanical/courses' },
      { label: 'Faculty Profile', path: '/department/mechanical/faculty' },
      { label: 'Research and Consultancy', path: '/department/mechanical/research' },
      { label: 'Publications', path: '/department/mechanical/publications' },
      { label: 'Laboratories', path: '/department/mechanical/labs' },
      { label: 'Industrial Visits', path: '/department/mechanical/industrial-visits' },
      { label: 'M.Tech. Students', path: '/department/mechanical/mtech-students' },
      { label: 'Ph.D. Awarded', path: '/department/mechanical/phd-awarded' },
      { label: 'Experts Visited', path: '/department/mechanical/experts' },
      { label: 'Short term course & conferences', path: '/department/mechanical/conferences' },
    ],
  },
  {
    label: 'Production & Industrial Engg.', path: '/department/mechanical',
    children: [
      { label: 'Courses', path: '/department/mechanical/courses' },
      { label: 'Faculty Profile', path: '/department/mechanical/faculty' },
      { label: 'Research', path: '/department/mechanical/research' },
      { label: 'Publications', path: '/department/mechanical/publications' },
      { label: 'Laboratories', path: '/department/mechanical/labs' },
    ],
  },
];

/* random rotating border colours for Engineering dept items */
const engBorders = ['#ff00ff', '#00ff00', '#ff0000', '#0000ff', '#ffff00', '#ff6600', '#00ffff'];

const EngineeringSubItem = ({ dept, index }) => {
  const { open, onEnter, onLeave } = useDelayedOpen(index % 3 === 0 ? 180 : 0);
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();
  const borderColor = engBorders[index % engBorders.length];

  /* Some items need a double-click, others single click */
  const needsDouble = index % 4 === 0;

  const handleClick = (e) => {
    if (needsDouble && !clicked) {
      e.preventDefault();
      setClicked(true);
      setTimeout(() => setClicked(false), 1200);
      return;
    }
    navigate(dept.path);
  };

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        onClick={handleClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: index % 2 === 0 ? '10px 8px' : '4px 15px',
          fontFamily: index % 3 === 0 ? 'Georgia, serif' : index % 3 === 1 ? 'Courier New, monospace' : 'Arial, sans-serif',
          fontSize: index % 2 === 0 ? '14px' : '11px',
          fontWeight: index % 3 === 0 ? 'bold' : 'normal',
          fontStyle: index % 4 === 1 ? 'italic' : 'normal',
          textTransform: index % 2 === 0 ? 'uppercase' : 'lowercase',
          color: clicked ? '#ff0000' : (index % 2 === 0 ? '#ff00ff' : '#003300'),
          background: open
            ? (index % 2 === 0 ? '#ffff00' : '#00cc00')
            : (index % 3 === 0 ? '#ffe0ff' : index % 3 === 1 ? '#e0ffe0' : '#fff0ff'),
          borderLeft: `4px solid ${borderColor}`,
          borderBottom: `2px dashed ${borderColor}`,
          cursor: 'pointer',
          transition: index % 2 === 0 ? 'all 0.6s ease' : 'all 0.05s linear',
          transform: open ? (index % 2 === 0 ? 'translateX(4px)' : 'translateY(-3px)') : 'none',
        }}
      >
        <span>
          {needsDouble && !clicked && '⚠️ '}
          {dept.label}
          {needsDouble && !clicked && ' (click twice)'}
          {needsDouble && clicked && ' ✓ click again!'}
        </span>
        <span style={{ fontSize: '8px', color: borderColor, marginLeft: '4px' }}>{'▶▶'}</span>
      </div>

      {open && (
        /* Sub-panel: opens to the right, with tiny scrollbar, inconsistent width */
        <div
          className="chaos-eng-sub"
          style={{
            position: 'absolute',
            top: index % 2 === 0 ? '-10px' : '0',
            left: '100%',
            width: 50 + (index % 4) * 55 + 'px',
            maxHeight: '160px',
            overflowY: 'scroll',
            background: 'repeating-linear-gradient(45deg, #fff0ff 0px, #fff0ff 10px, #ffe0ff 10px, #ffe0ff 20px)',
            border: `3px solid ${borderColor}`,
            boxShadow: `4px 4px 0 #ff00ff, 8px 8px 0 #00ff00`,
            zIndex: 2000,
          }}
        >
          <div style={{
            background: '#ff00ff',
            color: '#ffff00',
            fontFamily: 'Comic Sans MS, cursive',
            fontSize: '9px',
            fontWeight: 'bold',
            padding: '3px 6px',
            textAlign: 'center',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}>
            ★ {dept.label} ★
          </div>
          {dept.children.map((child, ci) => (
            <Link
              key={child.path}
              to={child.path}
              style={{
                display: 'block',
                padding: ci % 2 === 0 ? '8px 10px' : '3px 18px',
                fontSize: ci % 3 === 0 ? '13px' : '10px',
                fontFamily: ci % 2 === 0 ? 'Courier New, monospace' : 'Times New Roman, serif',
                fontWeight: ci % 2 === 0 ? 'bold' : 'normal',
                color: ci % 3 === 0 ? '#ff0000' : ci % 3 === 1 ? '#0000ff' : '#008000',
                borderBottom: `1px solid ${engBorders[(ci + 2) % engBorders.length]}`,
                textDecoration: 'none',
                background: 'transparent',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ff00ff';
                e.currentTarget.style.color = '#ffff00';
                e.currentTarget.style.transform = 'scaleX(1.05)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = ci % 3 === 0 ? '#ff0000' : ci % 3 === 1 ? '#0000ff' : '#008000';
                e.currentTarget.style.transform = '';
              }}
            >
              {ci % 2 === 0 ? '» ' : '• '}{child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const EngineeringMenu = ({ open }) => {
  if (!open) return null;
  return (
    <div
      className="chaos-eng-menu"
      style={{
        position: 'absolute',
        top: 0,
        left: '100%',
        width: '300px',
        background: 'linear-gradient(135deg, #003300 0%, #006600 50%, #003300 100%)',
        border: '5px ridge #00ff00',
        boxShadow: '0 0 20px #00ff00, inset 0 0 10px rgba(0,255,0,0.1)',
        zIndex: 1500,
        maxHeight: '70vh',
        overflowY: 'auto',
      }}
    >
      <div style={{
        background: '#00ff00',
        color: '#000',
        fontFamily: 'Impact, fantasy',
        fontSize: '11px',
        fontWeight: 'bold',
        padding: '4px 8px',
        textAlign: 'center',
        letterSpacing: '3px',
        textTransform: 'uppercase',
        borderBottom: '3px solid #ff0000',
      }}>
        ⚙ ENGINEERING DEPARTMENTS ⚙
      </div>
      {engineeringDepts.map((dept, i) => (
        <EngineeringSubItem key={dept.path} dept={dept} index={i} />
      ))}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   SCIENCES — submenu opens in opposite (upward) direction
   ══════════════════════════════════════════════════════════ */
const sciencesDepts = [
  {
    label: 'Chemistry', path: '/department/chemistry',
    children: [
      { label: 'Courses', path: '/department/chemistry/courses' },
      { label: 'Faculty Profile', path: '/department/chemistry/faculty' },
      { label: 'Research', path: '/department/chemistry/research' },
      { label: 'Publications', path: '/department/chemistry/publications' },
      { label: 'Laboratories', path: '/department/chemistry/labs' },
    ],
  },
  {
    label: 'Mathematics', path: '/department/mathematics',
    children: [
      { label: 'Courses', path: '/department/mathematics/courses' },
      { label: 'Faculty Profile', path: '/department/mathematics/faculty' },
      { label: 'Research', path: '/department/mathematics/research' },
      { label: 'Publications', path: '/department/mathematics/publications' },
      { label: 'Laboratories', path: '/department/mathematics/labs' },
    ],
  },
  {
    label: 'Physics', path: '/department/physics',
    children: [
      { label: 'Courses', path: '/department/physics/courses' },
      { label: 'Faculty Profile', path: '/department/physics/faculty' },
      { label: 'Research', path: '/department/physics/research' },
      { label: 'Publications', path: '/department/physics/publications' },
      { label: 'Laboratories', path: '/department/physics/labs' },
      { label: 'Ph.D. Scholars', path: '/department/physics/phd-scholars' },
      { label: 'Department Website', path: '/department/physics/website' },
    ],
  },
];

const SciencesDeptItem = ({ dept, index }) => {
  const { open, onEnter, onLeave } = useDelayedOpen(300);

  return (
    <div style={{ position: 'relative' }} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <div style={{
        padding: '9px 12px',
        fontFamily: index === 0 ? 'Courier New, monospace' : index === 1 ? 'Times New Roman, serif' : 'Arial, sans-serif',
        fontSize: index === 1 ? '16px' : '11px',
        fontWeight: index === 2 ? 'bold' : 'normal',
        textTransform: index === 0 ? 'uppercase' : 'none',
        fontStyle: index === 1 ? 'italic' : 'normal',
        color: open ? '#fff' : (index === 0 ? '#0000ff' : index === 1 ? '#ff0000' : '#ff00ff'),
        background: open ? '#0000ff' : 'transparent',
        borderBottom: '2px dotted #0000ff',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        transition: 'all 0.4s ease-in-out',
      }}>
        <span>◄ {dept.label}</span>
        <span style={{ fontSize: '7px', opacity: 0.7 }}>▲▼◄</span>
      </div>

      {open && (
        /* Opens UPWARD and to the LEFT — truly confusing */
        <div style={{
          position: 'absolute',
          bottom: '100%',
          right: '100%',
          width: '210px',
          background: 'linear-gradient(to bottom, #000066, #0000cc, #000066)',
          border: '4px double #00ffff',
          boxShadow: '-6px -6px 0 #ff00ff',
          zIndex: 2000,
        }}>
          <div style={{
            background: '#00ffff',
            color: '#000066',
            fontFamily: 'Comic Sans MS, cursive',
            fontSize: '10px',
            padding: '3px',
            textAlign: 'center',
            fontWeight: 'bold',
          }}>
            ~~~ {dept.label.toUpperCase()} ~~~
          </div>
          {dept.children.map((child, ci) => (
            <Link
              key={child.path}
              to={child.path}
              style={{
                display: 'block',
                padding: '6px 10px',
                fontSize: ci % 2 === 0 ? '11px' : '14px',
                fontFamily: ci % 3 === 0 ? 'Impact, fantasy' : 'Courier New, monospace',
                color: ci % 2 === 0 ? '#00ffff' : '#ff00ff',
                borderBottom: '1px solid #00ffff44',
                textDecoration: 'none',
                textAlign: ci % 2 === 0 ? 'left' : 'right',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#ff00ff';
                e.currentTarget.style.color = '#000';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = ci % 2 === 0 ? '#00ffff' : '#ff00ff';
              }}
            >
              {child.label} {ci % 3 === 0 ? '☆' : ci % 3 === 1 ? '→' : '✦'}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const SciencesMenu = ({ open }) => {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute',
      /* opens left instead of right */
      top: 0,
      right: '100%',
      left: 'auto',
      width: '220px',
      background: 'linear-gradient(to right, #000066, #0000aa)',
      border: '4px double #00ffff',
      boxShadow: '-5px 5px 0 #ff00ff',
      zIndex: 1500,
    }}>
      <div style={{
        background: '#0000ff',
        color: '#00ffff',
        fontFamily: 'Impact, fantasy',
        fontSize: '10px',
        letterSpacing: '3px',
        textAlign: 'center',
        padding: '5px',
        textTransform: 'uppercase',
        borderBottom: '3px solid #ff00ff',
      }}>
        ★★ SCIENCES ★★
      </div>
      {sciencesDepts.map((dept, i) => (
        <SciencesDeptItem key={dept.path} dept={dept} index={i} />
      ))}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   SCHOOL OF MANAGEMENT STUDIES — mismatched colours + typography
   ══════════════════════════════════════════════════════════ */
const smsLinks = [
  { label: 'Courses', path: '/department/sms/courses' },
  { label: 'Faculty Profile', path: '/department/sms/faculty' },
  { label: 'Research & Publications', path: '/department/sms/research' },
  { label: 'Placements', path: '/department/sms/placements', children: [
    { label: 'Placement Highlights MBA (2022)', path: '/department/sms/placements/highlights' },
  ]},
  { label: 'Laboratories', path: '/department/sms/labs' },
  { label: 'SMS Information Brochure', path: '/department/sms/brochure' },
];

const smsBgColors = ['#ff6600', '#9900cc', '#ffff00', '#00cc00', '#ff0066', '#cc0000'];
const smsTextColors = ['#ffffff', '#ffff00', '#000000', '#ffffff', '#ffff00', '#00ff00'];
const smsFonts = [
  'Comic Sans MS, cursive',
  'Impact, fantasy',
  'Courier New, monospace',
  'Papyrus, fantasy',
  'Georgia, serif',
  'Arial Black, sans-serif',
];

const SmsPlacementsItem = ({ open, onEnter, onLeave }) => (
  <div style={{ position: 'relative' }} onMouseEnter={onEnter} onMouseLeave={onLeave}>
    <div style={{
      padding: '7px 10px',
      background: open ? '#ff0066' : '#9900cc',
      color: '#ffff00',
      fontFamily: 'Papyrus, fantasy',
      fontSize: '15px',
      cursor: 'pointer',
      display: 'flex',
      justifyContent: 'space-between',
      border: '2px inset #ff6600',
    }}>
      <span>🏆 Placements</span>
      <span>◉</span>
    </div>
    {open && (
      <div style={{
        position: 'absolute',
        top: '0',
        left: '100%',
        width: '240px',
        background: '#ffff00',
        border: '5px outset #ff6600',
        zIndex: 2100,
        padding: '6px',
      }}>
        <Link
          to="/department/sms/placements/highlights"
          style={{
            display: 'block',
            fontFamily: 'Comic Sans MS, cursive',
            fontSize: '12px',
            color: '#9900cc',
            fontWeight: 'bold',
            textDecoration: 'underline wavy #ff0000',
            padding: '8px',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#ff00ff'; e.currentTarget.style.color = '#fff'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#9900cc'; }}
        >
          ☞ Placement Highlights MBA (2022)
        </Link>
      </div>
    )}
  </div>
);

const SmsMenu = ({ open: parentOpen }) => {
  const { open: placementsOpen, onEnter: plEnter, onLeave: plLeave } = useDelayedOpen(0);

  if (!parentOpen) return null;
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: '100%',
      width: '270px',
      background: '#ff6600',
      border: '6px outset #9900cc',
      boxShadow: '8px 8px 0 #ffff00',
      zIndex: 1500,
    }}>
      <div style={{
        fontFamily: 'Impact, fantasy',
        fontSize: '13px',
        textAlign: 'center',
        background: 'linear-gradient(to right, #9900cc, #ff0066, #9900cc)',
        color: '#ffff00',
        padding: '5px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        borderBottom: '4px double #ffff00',
        textDecoration: 'blink',
      }}>
        ♦ School of Mgmt Studies ♦
      </div>
      {smsLinks.map((link, i) => {
        if (link.children) {
          return (
            <SmsPlacementsItem
              key={link.path}
              open={placementsOpen}
              onEnter={plEnter}
              onLeave={plLeave}
            />
          );
        }
        return (
          <Link
            key={link.path}
            to={link.path}
            style={{
              display: 'block',
              padding: i % 2 === 0 ? '10px 8px' : '5px 20px',
              background: smsBgColors[i % smsBgColors.length],
              color: smsTextColors[i % smsTextColors.length],
              fontFamily: smsFonts[i % smsFonts.length],
              fontSize: i % 3 === 0 ? '15px' : i % 3 === 1 ? '10px' : '13px',
              fontWeight: i % 2 === 0 ? 'bold' : 'normal',
              fontStyle: i % 3 === 1 ? 'italic' : 'normal',
              textDecoration: 'none',
              borderBottom: `3px ${i % 2 === 0 ? 'dotted' : 'solid'} ${smsBgColors[(i + 1) % smsBgColors.length]}`,
              textAlign: i % 3 === 0 ? 'left' : i % 3 === 1 ? 'right' : 'center',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.filter = 'invert(1)';
              e.currentTarget.style.transform = 'translateX(6px)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.filter = '';
              e.currentTarget.style.transform = '';
            }}
          >
            {i % 2 === 0 ? '► ' : '◄ '}{link.label}
          </Link>
        );
      })}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   HUMANITIES & SOCIAL SCIENCE — tiny text, painful to read
   ══════════════════════════════════════════════════════════ */
const hssLinks = [
  { label: 'Courses', path: '/department/hss/courses' },
  { label: 'Faculty Profile', path: '/department/hss/faculty' },
  { label: 'Research', path: '/department/hss/research' },
  { label: 'Publications', path: '/department/hss/publications' },
  { label: 'Laboratories', path: '/department/hss/labs' },
];

const HssMenu = ({ open }) => {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: '100%',
      width: '185px',
      background: 'linear-gradient(to bottom, #d4d400, #aaaa00)',
      border: '3px solid #888800',
      zIndex: 1500,
    }}>
      <div style={{
        fontFamily: 'Times New Roman, serif',
        fontSize: '7px',
        color: '#555500',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        padding: '4px 6px',
        borderBottom: '1px solid #888800',
        background: '#888800',
        color: '#d4d400',
      }}>
        humanities &amp; social science — dept. of mnnit allahabad (est. 1961)
      </div>
      {hssLinks.map((link, i) => (
        <Link
          key={link.path}
          to={link.path}
          style={{
            display: 'block',
            padding: '5px 7px',
            /* intentionally tiny — 7-8px */
            fontSize: i % 2 === 0 ? '7px' : '8px',
            fontFamily: 'Times New Roman, serif',
            color: '#333300',
            borderBottom: '1px dotted #888800',
            textDecoration: 'none',
            letterSpacing: '0.3px',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = '#888800';
            e.currentTarget.style.color = '#ffff00';
            /* slow, annoying transition */
            e.currentTarget.style.transition = 'all 0.8s ease';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#333300';
            e.currentTarget.style.transition = 'all 0.8s ease';
          }}
        >
          {link.label}
        </Link>
      ))}
      <div style={{
        fontSize: '6px',
        color: '#777700',
        padding: '3px 7px',
        fontFamily: 'Courier New, monospace',
        fontStyle: 'italic',
      }}>
        * This page is best viewed in Internet Explorer 6.0
      </div>
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   CELLS & SNFCE — awkward floating submenu
   ══════════════════════════════════════════════════════════ */
const cellsLinks = [
  {
    label: 'GIS Cell', path: '/department/gis-cell',
    children: [
      { label: 'Courses', path: '/department/gis-cell/courses' },
      { label: 'Faculty Profile', path: '/department/gis-cell/faculty' },
      { label: 'Research', path: '/department/gis-cell/research' },
      { label: 'Publications', path: '/department/gis-cell/publications' },
      { label: 'Laboratories', path: '/department/gis-cell/labs' },
    ],
  },
  { label: 'III Cell', path: '/department/iii-cell' },
  {
    label: 'SNFCE', path: '/department/snfce',
    children: [
      { label: 'Home', path: '/department/snfce' },
      { label: 'M.Tech. Part-Time', path: '/department/snfce/mtech-parttime' },
      { label: 'M.B.A. Part-Time', path: '/department/snfce/mba-parttime' },
      { label: 'Internship', path: '/department/snfce/internship' },
      { label: 'Infrastructure', path: '/department/snfce/infrastructure' },
      { label: 'Contact', path: '/department/snfce/contact' },
    ],
  },
];

const CellsSubItem = ({ item, index }) => {
  const { open, onEnter, onLeave } = useDelayedOpen(500); /* very long delay */

  if (!item.children) {
    return (
      <Link
        to={item.path}
        style={{
          display: 'block',
          padding: '11px 10px',
          fontFamily: 'Comic Sans MS, cursive',
          fontSize: '17px',
          color: '#ff0000',
          fontWeight: 'bold',
          textDecoration: 'line-through',
          borderBottom: '5px double #ff0000',
          background: '#000',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.textDecoration = 'none';
          e.currentTarget.style.color = '#00ff00';
          e.currentTarget.style.fontSize = '8px';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.textDecoration = 'line-through';
          e.currentTarget.style.color = '#ff0000';
          e.currentTarget.style.fontSize = '17px';
        }}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div style={{ position: 'relative' }} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <div style={{
        padding: '8px 10px',
        fontFamily: index % 2 === 0 ? 'Comic Sans MS, cursive' : 'Impact, fantasy',
        fontSize: index % 2 === 0 ? '14px' : '11px',
        color: '#00ff00',
        background: open ? '#330033' : '#220022',
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'space-between',
        borderBottom: '2px solid #00ff00',
      }}>
        <span>{item.label}</span>
        <span style={{ fontSize: '8px', animation: open ? 'none' : 'spin 2s linear infinite' }}>◈</span>
      </div>
      {open && (
        /* Floats to a weird diagonal offset */
        <div style={{
          position: 'fixed',
          top: '40%',
          left: '60%',
          width: '200px',
          background: '#220022',
          border: '3px solid #00ff00',
          boxShadow: '0 0 25px #00ff00',
          zIndex: 9999,
          transform: 'rotate(-2deg)',
        }}>
          <div style={{
            background: '#00ff00',
            color: '#000',
            fontFamily: 'Impact, fantasy',
            fontSize: '10px',
            padding: '3px',
            textAlign: 'center',
          }}>
            [{item.label.toUpperCase()}]
          </div>
          {item.children.map((child, ci) => (
            <Link
              key={child.path}
              to={child.path}
              style={{
                display: 'block',
                padding: '5px 10px',
                fontFamily: 'Courier New, monospace',
                fontSize: '11px',
                color: ci % 2 === 0 ? '#00ff00' : '#ff00ff',
                textDecoration: 'none',
                borderBottom: '1px solid #00ff0033',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = '#00ff00'; e.currentTarget.style.color = '#000'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = ci % 2 === 0 ? '#00ff00' : '#ff00ff'; }}
            >
              &gt;&gt; {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const CellsMenu = ({ open }) => {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: '100%',
      width: '200px',
      background: '#110011',
      border: '4px solid #00ff00',
      boxShadow: '0 0 20px #00ff00, 0 0 40px rgba(0,255,0,0.3)',
      zIndex: 1500,
    }}>
      <div style={{
        background: '#00ff00',
        color: '#000',
        fontFamily: 'Courier New, monospace',
        fontSize: '9px',
        fontWeight: 'bold',
        padding: '4px',
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '2px',
      }}>
        CELLS &amp; SNFCE — HOVER SLOWLY
      </div>
      <div style={{
        fontFamily: 'Courier New, monospace',
        fontSize: '7px',
        color: '#00ff00',
        padding: '2px 6px',
        background: '#000',
        textAlign: 'center',
      }}>
        (submenus open after 0.5s delay)
      </div>
      {cellsLinks.map((item, i) => (
        <CellsSubItem key={item.path} item={item} index={i} />
      ))}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   MAIN CHAOS DEPT DROPDOWN
   Each category item gets its horrific own design
   ══════════════════════════════════════════════════════════ */

const categoryBgColors = {
  'Engineering': '#003300',
  'Sciences': '#000066',
  'School of Mgmt. Studies': '#660000',
  'Humanities & Social Science': '#555500',
  'Cells & SNFCE': '#110011',
};
const categoryTextColors = {
  'Engineering': '#00ff00',
  'Sciences': '#00ffff',
  'School of Mgmt. Studies': '#ff6600',
  'Humanities & Social Science': '#d4d400',
  'Cells & SNFCE': '#00ff00',
};

const categories = [
  { label: 'Engineering', path: '/department/engineering' },
  { label: 'Sciences', path: '/department/sciences' },
  { label: 'School of Mgmt. Studies', path: '/department/sms' },
  { label: 'Humanities & Social Science', path: '/department/hss' },
  { label: 'Cells & SNFCE', path: '/department/cells-snfce' },
];

/* Per-category fonts for the category row itself */
const catFonts = {
  'Engineering': 'Impact, fantasy',
  'Sciences': 'Courier New, monospace',
  'School of Mgmt. Studies': 'Comic Sans MS, cursive',
  'Humanities & Social Science': 'Times New Roman, serif',
  'Cells & SNFCE': 'Courier New, monospace',
};
const catFontSizes = {
  'Engineering': '13px',
  'Sciences': '10px',
  'School of Mgmt. Studies': '15px',
  'Humanities & Social Science': '8px',
  'Cells & SNFCE': '11px',
};

const CategoryItem = ({ cat, index }) => {
  const { open, onEnter, onLeave } = useDelayedOpen(
    cat.label === 'Cells & SNFCE' ? 250 : 0
  );

  const bg = categoryBgColors[cat.label];
  const textColor = categoryTextColors[cat.label];
  const font = catFonts[cat.label];
  const fontSize = catFontSizes[cat.label];

  /* confirmation popup for Engineering */
  const navigate = useNavigate();
  const handleEngClick = (e) => {
    if (cat.label === 'Engineering') {
      e.preventDefault();
      if (window.confirm('⚠️ WARNING: Engineering section contains 9 departments.\n\nAre you absolutely sure you want to navigate to Engineering departments?\n\nThis page may cause extreme visual distress.\n\nClick OK to proceed.')) {
        navigate('/department/engineering');
      }
    }
  };

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <Link
        to={cat.path}
        onClick={cat.label === 'Engineering' ? handleEngClick : undefined}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: index % 2 === 0 ? '10px 10px' : '6px 14px',
          background: open ? textColor : bg,
          color: open ? bg : textColor,
          fontFamily: font,
          fontSize: fontSize,
          fontWeight: cat.label === 'Engineering' ? 'bold' : cat.label === 'Sciences' ? 'normal' : 'bold',
          fontStyle: cat.label === 'Humanities & Social Science' ? 'italic' : 'normal',
          textDecoration: 'none',
          borderBottom: `3px ${index % 2 === 0 ? 'solid' : 'dashed'} ${textColor}`,
          cursor: 'pointer',
          transition: cat.label === 'Sciences' ? 'all 0.7s ease' : 'all 0.1s linear',
          transform: open ? (cat.label === 'Engineering' ? 'scale(1.02)' : 'none') : 'none',
          letterSpacing: cat.label === 'Cells & SNFCE' ? '2px' : 'normal',
          textTransform: cat.label === 'Engineering' ? 'uppercase' : cat.label === 'Sciences' ? 'lowercase' : 'none',
        }}
      >
        <span>
          {cat.label === 'Engineering' && '⚙ '}
          {cat.label === 'Sciences' && '⚗ '}
          {cat.label === 'School of Mgmt. Studies' && '💼 '}
          {cat.label === 'Humanities & Social Science' && '📚 '}
          {cat.label === 'Cells & SNFCE' && '◈ '}
          {cat.label}
        </span>
        {/* Inconsistent arrow styles per category */}
        <span style={{ fontSize: '8px', marginLeft: '4px' }}>
          {cat.label === 'Engineering' && '▶▶▶'}
          {cat.label === 'Sciences' && '◀'}
          {cat.label === 'School of Mgmt. Studies' && '⟹'}
          {cat.label === 'Humanities & Social Science' && '→'}
          {cat.label === 'Cells & SNFCE' && '>>'}
        </span>
      </Link>

      {/* Each category opens a different chaotic submenu */}
      {cat.label === 'Engineering' && <EngineeringMenu open={open} />}
      {cat.label === 'Sciences' && <SciencesMenu open={open} />}
      {cat.label === 'School of Mgmt. Studies' && <SmsMenu open={open} />}
      {cat.label === 'Humanities & Social Science' && <HssMenu open={open} />}
      {cat.label === 'Cells & SNFCE' && <CellsMenu open={open} />}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   TOP-LEVEL EXPORT — chaos Department dropdown shell
   ══════════════════════════════════════════════════════════ */
const ChaosDeptDropdown = () => (
  <div
    className="chaos-dept-dropdown"
    style={{
      position: 'absolute',
      top: '100%',
      left: 0,
      width: '260px',
      background: '#1a0033',
      border: '5px ridge #ff00ff',
      boxShadow: '5px 5px 0 #ff0000, 10px 10px 0 #0000ff',
      zIndex: 1200,
    }}
  >
    {/* Marqee-style title bar */}
    <div
      className="chaos-dept-title"
      style={{
        background: 'linear-gradient(90deg, #ff00ff, #ff0000, #ff6600, #ffff00, #00ff00, #0000ff, #ff00ff)',
        color: '#000',
        fontFamily: 'Impact, fantasy',
        fontSize: '11px',
        fontWeight: 'bold',
        padding: '4px 6px',
        textAlign: 'center',
        letterSpacing: '3px',
        borderBottom: '3px double #ffff00',
        userSelect: 'none',
        backgroundSize: '400% 100%',
        animation: 'rainbow-shift 2s linear infinite',
      }}
    >
      ═══ DEPARTMENTS ═══
    </div>

    {/* Useless separator with dots */}
    <div style={{
      fontFamily: 'Courier New, monospace',
      fontSize: '7px',
      color: '#ff00ff',
      textAlign: 'center',
      padding: '2px',
      background: '#000',
      letterSpacing: '1px',
    }}>
      · · · · · select a category · · · · ·
    </div>

    {categories.map((cat, i) => (
      <CategoryItem key={cat.path} cat={cat} index={i} />
    ))}

    {/* Footer note, typical of 2000s sites */}
    <div style={{
      fontFamily: 'Courier New, monospace',
      fontSize: '6px',
      color: '#ff00ff',
      textAlign: 'center',
      padding: '3px',
      background: '#000',
      borderTop: '1px solid #ff00ff',
    }}>
      Best viewed at 800×600 · IE 5.5+
    </div>
  </div>
);

export default ChaosDeptDropdown;
