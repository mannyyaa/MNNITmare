import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumb = () => {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);

  if (parts.length === 0) return null;

  const crumbs = [
    { label: 'Home', path: '/' },
    ...parts.map((part, idx) => ({
      label: part
        .split('-')
        .map(w => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
      path: '/' + parts.slice(0, idx + 1).join('/'),
    })),
  ];

  return (
    <div className="breadcrumb">
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px' }}>
        {crumbs.map((crumb, idx) => (
          <span key={idx}>
            {idx < crumbs.length - 1 ? (
              <>
                <Link to={crumb.path} style={{ color: '#003580', fontSize: '11px' }}>
                  {crumb.label}
                </Link>
                <span style={{ margin: '0 4px', color: '#999' }}>›</span>
              </>
            ) : (
              <span style={{ color: '#666', fontSize: '11px' }}>{crumb.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
};

export default Breadcrumb;
