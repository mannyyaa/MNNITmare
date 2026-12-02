import React, { useState } from 'react';

const TopBar = () => {
  const [fontSize, setFontSize] = useState(13);

  const changeFontSize = (delta) => {
    const newSize = Math.max(11, Math.min(18, fontSize + delta));
    setFontSize(newSize);
    document.body.style.fontSize = newSize + 'px';
  };

  const resetFontSize = () => {
    setFontSize(13);
    document.body.style.fontSize = '13px';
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
            onClick={() => changeFontSize(-1)}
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
            onClick={resetFontSize}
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
            onClick={() => changeFontSize(1)}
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
