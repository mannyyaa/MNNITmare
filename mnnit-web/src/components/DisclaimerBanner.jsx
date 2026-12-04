import React, { useState } from 'react';

const DisclaimerBanner = () => {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div style={{
      background: '#fff3cd',
      borderBottom: '1px solid #ffc107',
      fontSize: '11px',
      color: '#664d03',
      padding: '3px 10px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '8px',
      textAlign: 'center',
      lineHeight: 1.3,
    }}>
      <span>
        ⚠️ <strong>Unofficial replica</strong> for a UI/UX competition. Not affiliated with MNNIT.
        Official site: <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1" target="_blank" rel="noreferrer" style={{ color: '#c00', fontWeight: 'bold' }}>www.mnnit.ac.in</a>
      </span>
      <button
        onClick={() => setDismissed(true)}
        style={{ background: 'none', border: '1px solid #cca300', cursor: 'pointer', fontSize: '10px', color: '#664d03', padding: '0 5px', lineHeight: '14px' }}
      >✕</button>
    </div>
  );
};

export default DisclaimerBanner;
