import React from 'react';
import { eConnectLinks, collaborations, nationalPrograms } from '../data/notices.js';

const SectionBox = ({ title, children }) => (
  <div style={{ border: '1px solid #ccc', marginBottom: '12px' }}>
    <div className="section-heading">{title}</div>
    <div style={{ padding: '10px', background: '#f9f9f9' }}>
      {children}
    </div>
  </div>
);

const IconLink = ({ item, bg = '#003580' }) => (
  <div style={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '8px',
    border: '1px solid #ddd',
    background: '#fff',
    cursor: 'pointer',
    textAlign: 'center',
    minWidth: '100px',
    flex: '1 1 100px',
  }}
    onMouseEnter={(e) => { e.currentTarget.style.background = '#e8f0fb'; }}
    onMouseLeave={(e) => { e.currentTarget.style.background = '#fff'; }}
  >
    <div style={{
      width: '44px',
      height: '44px',
      background: bg,
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: '5px',
    }}>
      <span style={{ fontSize: '20px' }}>{item.icon || '🔗'}</span>
    </div>
    <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#003580' }}>{item.label}</div>
    {item.description && (
      <div style={{ fontSize: '10px', color: '#666', marginTop: '2px', lineHeight: '1.2' }}>{item.description}</div>
    )}
  </div>
);

const EConnect = () => {
  return (
    <div>
      {/* e-Connect section */}
      <SectionBox title="e-Connect">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {eConnectLinks.map((item, idx) => (
            <IconLink key={idx} item={item} bg="#003580" />
          ))}
        </div>
      </SectionBox>

      {/* Collaboration section */}
      <SectionBox title="Collaboration">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {collaborations.map((item, idx) => (
            <IconLink key={idx} item={{ ...item, icon: '🤝' }} bg="#1a237e" />
          ))}
        </div>
      </SectionBox>

      {/* National Programmes */}
      <SectionBox title="National Abhiyaan / Programme">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {nationalPrograms.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                background: '#003580',
                color: '#fff',
                fontSize: '11px',
                textDecoration: 'none',
                border: '1px solid #002060',
              }}
              onMouseEnter={(e) => { e.target.style.background = '#c00'; }}
              onMouseLeave={(e) => { e.target.style.background = '#003580'; }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </SectionBox>
    </div>
  );
};

export default EConnect;
