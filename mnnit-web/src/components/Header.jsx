import React, { useState } from 'react';

const Header = () => {
  const [fontSize, setFontSize] = useState(13);

  const changeFont = (delta) => {
    const next = Math.max(11, Math.min(18, fontSize + delta));
    setFontSize(next);
    document.documentElement.style.fontSize = next + 'px';
  };

  return (
    <>
      {/* Font-size + utility controls — top-right */}
      <div className="utility-bar">
        <div className="mnnit-container" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '4px' }}>
          <button className="font-btn" onClick={() => changeFont(-1)} title="Decrease font size">A-</button>
          <button className="font-btn" style={{ fontWeight: 'bold' }} onClick={() => changeFont(0)} title="Normal font size">A</button>
          <button className="font-btn" style={{ fontSize: '13px' }} onClick={() => changeFont(1)} title="Increase font size">A+</button>
        </div>
      </div>

      {/* Main header row */}
      <header className="site-header">
        <div className="mnnit-container" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>

          {/* Logo — MNNIT emblem + "MNNIT ALLAHABAD" wordmark */}
          <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Circular emblem */}
            <img
              src="https://www.mnnit.ac.in/images/stories/headerimages/mnnit_logo.png"
              alt="MNNIT Logo"
              style={{ height: '70px', width: 'auto' }}
              onError={(e) => {
                // Fallback: draw the emblem inline
                e.target.style.display = 'none';
                e.target.nextElementSibling.style.display = 'flex';
              }}
            />
            {/* SVG fallback emblem */}
            <div style={{
              display: 'none',
              width: '70px', height: '70px',
              borderRadius: '50%',
              border: '3px solid #555',
              alignItems: 'center', justifyContent: 'center',
              flexDirection: 'column',
              background: '#f9f9f9',
            }}>
              <div style={{ fontSize: '8px', color: '#333', textAlign: 'center', fontWeight: 'bold', lineHeight: 1.2 }}>
                MNNIT
              </div>
            </div>

            {/* "MNNIT ALLAHABAD" bold wordmark */}
            <div style={{ lineHeight: 1.1 }}>
              <div style={{ fontSize: '28px', fontWeight: '900', color: '#333', letterSpacing: '-0.01em', fontFamily: 'Arial Black, Arial, sans-serif' }}>
                MNNIT
              </div>
              <div style={{ fontSize: '15px', fontWeight: 'bold', color: '#555', letterSpacing: '0.08em' }}>
                ALLAHABAD
              </div>
            </div>
          </div>

          {/* Bilingual institute name — center */}
          <div style={{ flex: 1, paddingLeft: '8px', borderLeft: '1px solid #ddd' }}>
            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#333', lineHeight: 1.4 }}>
              Motilal Nehru National Institute of Technology Allahabad, Prayagraj
            </div>
            <div style={{ fontSize: '12px', color: '#555', lineHeight: 1.5, fontFamily: 'Arial, sans-serif' }}>
              मोतीलाल नेहरू राष्ट्रीय प्रौद्योगिकी संस्थान इलाहाबाद, प्रयागराज
            </div>
          </div>

          {/* Search box + Hindi link */}
          <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
            {/* Search */}
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Search..."
                style={{
                  border: '1px solid #ccc',
                  borderRadius: '14px 0 0 14px',
                  padding: '5px 12px',
                  fontSize: '12px',
                  outline: 'none',
                  width: '160px',
                  background: '#fff',
                  color: '#333',
                }}
              />
              <button style={{
                background: '#35b0bd',
                border: '1px solid #35b0bd',
                borderRadius: '0 14px 14px 0',
                color: '#fff',
                padding: '5px 10px',
                cursor: 'pointer',
                fontSize: '12px',
              }}>🔍</button>
            </div>
            {/* Hindi link */}
            <a
              href="#"
              style={{ color: '#35b0bd', fontSize: '13px', fontWeight: 'bold', textDecoration: 'none' }}
              onMouseEnter={(e) => { e.target.style.textDecoration = 'underline'; }}
              onMouseLeave={(e) => { e.target.style.textDecoration = 'none'; }}
            >
              हिंदी संस्करण
            </a>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
