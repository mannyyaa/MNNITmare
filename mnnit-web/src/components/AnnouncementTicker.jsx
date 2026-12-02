import React from 'react';

const tickerItems = [
  { text: 'A Welcome Message from the Director to the Newly Admitted Students', isNew: true },
  { text: 'Information regarding PhD Admission process for Even Semester AY 2026-27', isNew: true },
  { text: 'Promotion of Non-teaching staff through the Departmental Promotion Committee [DPC]', isNew: true },
  { text: 'List of Selected Candidates for engagement of Part Time Trainers/Coaches vide Advt No. 08/2026 dated 29.09.26', isNew: true },
  { text: 'ADDENDUM: Advt No. 09/2026 dt: 12.10.2026 for engagement of Part Time General Duty Doctors in the Institute', isNew: false },
  { text: 'Tender Notice No. 07/CWM — Supply of Civil Works Material 2026-27', isNew: false },
  { text: 'Short Term Course on Machine Learning and AI Applications — Registration Open', isNew: false },
];

const TickerContent = () => (
  <>
    {tickerItems.map((item, i) => (
      <span key={i} style={{ marginRight: '60px' }}>
        <a
          href="#"
          style={{ color: '#c00', fontSize: '12.5px', textDecoration: 'none' }}
          onMouseEnter={e => e.target.style.textDecoration = 'underline'}
          onMouseLeave={e => e.target.style.textDecoration = 'none'}
        >
          {item.text}
        </a>
        {item.isNew && (
          <span className="ticker-new">NEW</span>
        )}
        <span style={{ color: '#c00', margin: '0 10px' }}>|</span>
      </span>
    ))}
  </>
);

const AnnouncementTicker = () => (
  <div className="ticker-bar">
    <div className="mnnit-container" style={{ overflow: 'hidden', flex: 1 }}>
      <div className="ticker-track">
        <TickerContent />
        {/* duplicate for seamless loop */}
        <TickerContent />
      </div>
    </div>
  </div>
);

export default AnnouncementTicker;
