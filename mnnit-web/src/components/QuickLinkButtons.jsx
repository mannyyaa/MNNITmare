import React from 'react';

const rows = [
  [
    { label: 'Admission',                        href: '#' },
    { label: 'Web Mail',                         href: '#' },
    { label: 'Dean R&C',                         href: '#' },
    { label: 'Academic Portal',                  href: '#' },
    { label: 'Dean (SW)',                        href: '#' },
    { label: 'Chief Warden Office (CWO)',        href: '#' },
    { label: 'हिंदी प्रकोष्ठ',                   href: '#' },
  ],
  [
    { label: 'Industrial Estate (औद्योगिक संस्थान)', href: '#' },
    { label: 'Meetings, Conferences & Workshops', href: '#' },
    { label: 'ARIIA',                            href: '#' },
    { label: 'MoUs',                             href: '#' },
    { label: 'Media Cell',                       href: '#' },
    { label: 'Citizen Charter',                  href: '#' },
  ],
  [
    { label: 'TBI',    href: '#' },
    { label: 'EDC',    href: '#' },
    { label: 'Donate', href: '#', green: true },
  ],
];

const QuickLinkButtons = () => (
  <div style={{ padding: '12px 0 6px' }}>
    {rows.map((row, ri) => (
      <div key={ri} className="qlink-row">
        {row.map((btn, bi) => (
          <a
            key={bi}
            href={btn.href}
            className={`qlink-btn${btn.green ? ' green' : ''}`}
          >
            {btn.label}
          </a>
        ))}
      </div>
    ))}
  </div>
);

export default QuickLinkButtons;
