import React, { useState } from 'react';
import { newsEvents } from '../data/notices.js';

const NewsEvents = () => {
  const [activeTab, setActiveTab] = useState('all');

  const filtered = activeTab === 'all'
    ? newsEvents
    : newsEvents.filter(n => n.category.toLowerCase() === activeTab);

  return (
    <div style={{ border: '1px solid #ccc' }}>
      <div className="section-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>News &amp; Events</span>
        <a href="/news" style={{ color: '#ffd700', fontSize: '10px', textDecoration: 'none' }}>All News »</a>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '2px solid #003580', background: '#f5f7fb' }}>
        {[
          { key: 'all', label: 'All' },
          { key: 'news', label: 'News' },
          { key: 'events', label: 'Events' },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{
              padding: '5px 14px',
              fontSize: '11px',
              fontWeight: 'bold',
              border: 'none',
              cursor: 'pointer',
              background: activeTab === tab.key ? '#003580' : 'transparent',
              color: activeTab === tab.key ? '#fff' : '#003580',
              borderRight: '1px solid #ccc',
              textTransform: 'uppercase',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* News list */}
      <div>
        {filtered.map((item) => (
          <div
            key={item.id}
            style={{
              padding: '6px 10px',
              borderBottom: '1px dotted #ccc',
              display: 'flex',
              gap: '8px',
            }}
          >
            {/* Date box */}
            <div style={{
              flexShrink: 0,
              background: '#003580',
              color: '#fff',
              width: '44px',
              textAlign: 'center',
              padding: '3px',
              fontSize: '10px',
              lineHeight: '1.2',
            }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', lineHeight: '1' }}>
                {item.date.split(' ')[0]}
              </div>
              <div>{item.date.split(' ')[1]}</div>
              <div>{item.date.split(' ')[2]}</div>
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <span style={{
                display: 'inline-block',
                background: item.category === 'News' ? '#c00' : '#ff6b00',
                color: '#fff',
                fontSize: '9px',
                padding: '1px 4px',
                marginBottom: '2px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
              }}>
                {item.category}
              </span>
              <a
                href={item.link}
                style={{ display: 'block', color: '#003580', fontSize: '12px', lineHeight: '1.3' }}
                onMouseEnter={(e) => { e.target.style.color = '#c00'; }}
                onMouseLeave={(e) => { e.target.style.color = '#003580'; }}
              >
                {item.title}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsEvents;
