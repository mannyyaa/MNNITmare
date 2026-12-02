import React from 'react';
import { quickLinks } from '../data/notices.js';

const QuickLinks = () => {
  return (
    <div style={{ border: '1px solid #ccc' }}>
      <div className="section-heading">
        Quick Links
      </div>
      <div>
        {quickLinks.map((item, idx) => (
          <div key={idx} className="quick-link-item">
            <a
              href={item.link}
              style={{ color: '#003580', fontSize: '12px', flex: 1 }}
              onMouseEnter={(e) => { e.target.style.color = '#c00'; }}
              onMouseLeave={(e) => { e.target.style.color = '#003580'; }}
            >
              {item.label}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickLinks;
