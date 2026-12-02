import React, { useState } from 'react';
import { notices, tenderNotices } from '../data/notices.js';

const NoticeItem = ({ notice }) => (
  <div style={{
    padding: '5px 8px',
    borderBottom: '1px dotted #ccc',
    display: 'flex',
    gap: '6px',
    alignItems: 'flex-start',
  }}>
    <span style={{ color: '#c00', flexShrink: 0, marginTop: '1px' }}>»</span>
    <div>
      <a
        href={notice.link}
        style={{ color: '#003580', fontSize: '12px', lineHeight: '1.3', display: 'block' }}
        onMouseEnter={(e) => { e.target.style.color = '#c00'; }}
        onMouseLeave={(e) => { e.target.style.color = '#003580'; }}
      >
        {notice.title}
        {notice.isNew && (
          <img
            src="https://www.mnnit.ac.in/images/stories/new.gif"
            alt="New"
            style={{ marginLeft: '4px', height: '12px', verticalAlign: 'middle' }}
            onError={(e) => {
              e.target.replaceWith((() => {
                const span = document.createElement('span');
                span.textContent = ' NEW';
                span.style.cssText = 'color:#c00;font-size:10px;font-weight:bold;vertical-align:middle;margin-left:3px;';
                return span;
              })());
            }}
          />
        )}
      </a>
      <span style={{ fontSize: '10px', color: '#888' }}>{notice.date}</span>
    </div>
  </div>
);

// Scrolling notice panel
const ScrollingNotices = ({ items, height = 200 }) => {
  const doubled = [...items, ...items]; // duplicate for seamless scroll

  return (
    <div
      style={{
        height: `${height}px`,
        overflow: 'hidden',
        position: 'relative',
      }}
      onMouseEnter={(e) => {
        const track = e.currentTarget.querySelector('.notice-track');
        if (track) track.style.animationPlayState = 'paused';
      }}
      onMouseLeave={(e) => {
        const track = e.currentTarget.querySelector('.notice-track');
        if (track) track.style.animationPlayState = 'running';
      }}
    >
      <div
        className="notice-track"
        style={{
          animation: `notice-scroll-up ${items.length * 3}s linear infinite`,
        }}
      >
        {doubled.map((notice, idx) => (
          <NoticeItem key={`${notice.id}-${idx}`} notice={notice} />
        ))}
      </div>
    </div>
  );
};

const Announcements = () => {
  const [activeTab, setActiveTab] = useState('notices');

  return (
    <div style={{ display: 'flex', gap: '0', border: '1px solid #ccc' }}>
      {/* Notices */}
      <div style={{ flex: 1, minWidth: 0, borderRight: '1px solid #ccc' }}>
        <div className="section-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Announcements / Notices</span>
          <a href="/notices" style={{ color: '#ffd700', fontSize: '10px', textDecoration: 'none' }}>All Notices »</a>
        </div>
        <ScrollingNotices items={notices} height={220} />
      </div>

      {/* Tenders */}
      <div style={{ flex: 1, minWidth: 0, borderRight: '1px solid #ccc' }}>
        <div className="section-heading" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Tenders</span>
          <a href="/tenders" style={{ color: '#ffd700', fontSize: '10px', textDecoration: 'none' }}>All Tenders »</a>
        </div>
        <ScrollingNotices items={tenderNotices} height={220} />
      </div>
    </div>
  );
};

export default Announcements;
