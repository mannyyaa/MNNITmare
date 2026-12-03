import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const BASE_LINKS = [
  ['About Us',              '/institute/about'],
  ['About City',            '/institute/city'],
  ['Vision & Mission',      '/institute/vision'],
  ['Administration',        '/institute/administration'],
  ['Visitor',               '/institute/administration/visitor'],
  ['NIT Council',           '/institute/administration/nit-council'],
  ['Board Of Governors',    '/institute/administration/bog'],
  ['Director',              '/institute/administration/director'],
  ['Deans',                 '/institute/administration/deans'],
  ['Head Of Departments',   '/institute/administration/hods'],
  ['Office Administration', '/institute/administration/office'],
  ['IPR Cell',              '/institute/administration/ipr'],
  ['CVO',                   '/institute/administration/cvo'],
  ['Documents',             '/institute/documents'],
  ['Photo Gallery',         '/institute/gallery'],
  ['Video Gallery',         '/institute/videos'],
  ['Interviews',            '/institute/interviews'],
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const ShufflingSidebar = () => {
  const [links, setLinks] = useState(BASE_LINKS);

  /* Shuffle every 120ms — always, unconditionally */
  useEffect(() => {
    const t = setInterval(() => setLinks(prev => shuffle(prev)), 120);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ width: '200px', flexShrink: 0 }}>
      <div style={{ border: '1px solid #ccc' }}>
        <div className="section-heading">Institute</div>
        {links.map(([label, path]) => (
          <div key={label} className="quick-link-item">
            <Link to={path} style={{ color: '#003580', fontSize: '12px' }}>
              {label}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShufflingSidebar;
