import React, { useState } from 'react';

const TopBar = () => {
  const [mode, setMode] = useState('normal');

  const changeFontSize = (m) => {
    setMode(m);
    const root = document.getElementById('root');
    if (!root) return;
    if (m === 'small')  root.style.zoom = '0.25';  // comically tiny
    if (m === 'normal') root.style.zoom = '1';      // back to normal
    if (m === 'large')  root.style.zoom = '3.5';    // absurdly huge
  };

  return (
    <div className="top-bar">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Left side - Skip navigation */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <a href="#maincontent" style={{ color: '#fff', fontSize: '11px' }}>Skip to main content</a>
          <span style={{ color: '#aaa' }}>|</span>
          <a href="/sitemap" style={{ color: '#fff', fontSize: '11px' }}>Sitemap</a>
          <span style={{ color: '#aaa' }}>|</span>
          <a href="http://www.screenreader.gov.in" target="_blank" rel="noreferrer" style={{ color: '#fff', fontSize: '11px' }}>Screen Reader Access</a>
        </div>

        {/* Right side - Font size, language */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ color: '#ccc', fontSize: '11px' }}>Font Size:</span>
          <button
            onClick={() => changeFontSize('small')}
            style={{
              background: '#fff',
              color: '#003580',
              border: 'none',
              cursor: 'pointer',
              fontSize: '10px',
              padding: '0px 5px',
              fontWeight: 'bold',
              lineHeight: '16px',
            }}
            title="Decrease font size"
          >A-</button>
          <button
            onClick={() => changeFontSize('normal')}
            style={{
              background: '#fff',
              color: '#003580',
              border: 'none',
              cursor: 'pointer',
              fontSize: '11px',
              padding: '0px 5px',
              fontWeight: 'bold',
              lineHeight: '16px',
            }}
            title="Normal font size"
          >A</button>
          <button
            onClick={() => changeFontSize('large')}
            style={{
              background: '#fff',
              color: '#003580',
              border: 'none',
              cursor: 'pointer',
              fontSize: '12px',
              padding: '0px 5px',
              fontWeight: 'bold',
              lineHeight: '16px',
            }}
            title="Increase font size"
          >A+</button>

          <span style={{ color: '#aaa', margin: '0 4px' }}>|</span>

          {/* Colour contrast options */}
          <button
            style={{
              background: '#000',
              color: '#fff',
              border: '1px solid #666',
              cursor: 'pointer',
              fontSize: '10px',
              padding: '0 4px',
              lineHeight: '16px',
            }}
            title="High contrast"
          >H</button>
          <button
            style={{
              background: '#fff',
              color: '#000',
              border: '1px solid #666',
              cursor: 'pointer',
              fontSize: '10px',
              padding: '0 4px',
              lineHeight: '16px',
            }}
            title="Normal contrast"
          >N</button>

          <span style={{ color: '#aaa', margin: '0 4px' }}>|</span>

          {/* Language */}
          <a href="#" style={{ color: '#fff', fontSize: '11px' }}>English</a>
          <span style={{ color: '#aaa' }}>|</span>
          <a href="#" style={{ color: '#fff', fontSize: '11px' }}>हिंदी</a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
