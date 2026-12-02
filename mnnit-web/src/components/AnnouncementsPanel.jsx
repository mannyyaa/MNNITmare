import React, { useRef, useEffect, useState } from 'react';

const items = [
  { text: 'Promotion of Non-teaching staff through the Departmental Promotion Committee [DPC]...', isNew: true, link: '#' },
  { text: 'List of Selected Candidates for engagement of Part Time Trainers/Coaches vide Advt No. 08/2026 dated 29.09.26...', isNew: true, link: '#' },
  { text: 'Information regarding PhD Admission process for Even Semester AY 2026-27...', isNew: true, link: '#' },
  { text: 'ADDENDUM: Advt No. 09/2026 dt: 12.10.2026 for engagement of Part Time General Duty Doctors in the Institute...', isNew: false, link: '#' },
  { text: 'A Welcome Message from the Director to the Newly Admitted Students', isNew: true, link: '#' },
  { text: 'Tender Notice No. 07/CWM — Supply of Civil Works Material', isNew: false, link: '#' },
  { text: 'Recruitment of Non-Teaching Staff — Applications invited for various positions', isNew: false, link: '#' },
  { text: 'PhD Viva-Voce Examination Schedule - December 2026', isNew: false, link: '#' },
  { text: 'Short Term Course on Machine Learning and AI Applications', isNew: false, link: '#' },
  { text: 'Academic Calendar 2026-27 — Click to Download', isNew: false, link: '#' },
];

// Auto-scrolling list (pauses on hover)
const AnnouncementsPanel = ({ height = 320 }) => {
  const trackRef = useRef(null);
  const containerRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const posRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    const container = containerRef.current;
    if (!track || !container) return;

    const totalH = track.scrollHeight / 2; // duplicated

    const step = () => {
      if (!paused) {
        posRef.current += 0.6; // px per frame
        if (posRef.current >= totalH) posRef.current = 0;
        track.style.transform = `translateY(-${posRef.current}px)`;
      }
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [paused]);

  const doubled = [...items, ...items];

  return (
    <div className="annc-panel" style={{ height }}>
      <div className="annc-heading">ANNOUNCEMENTS</div>

      {/* Scrolling list */}
      <div
        ref={containerRef}
        className="annc-list"
        style={{ overflow: 'hidden', flex: 1 }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div ref={trackRef}>
          {doubled.map((item, i) => (
            <div key={i} className="annc-item">
              <a href={item.link}>
                {item.text}
                {item.isNew && <span className="annc-new">NEW</span>}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* View All */}
      <div className="annc-viewall">
        <a href="/notices">View All</a>
      </div>
    </div>
  );
};

export default AnnouncementsPanel;
