import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import navigationData from '../data/navigation.js';
import ChaosDeptDropdown from './ChaosDeptDropdown.jsx';

/* ── Level-2 dropdown item (may have sub-dropdown) ─────── */
const DropdownItem = ({ item }) => {
  const [open, setOpen] = useState(false);

  if (!item.children?.length) {
    return (
      <Link
        to={item.path}
        className="nav-dd-item"
        style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 12px', fontSize: '12px', color: '#333', borderBottom: '1px solid #f0f0f0', textDecoration: 'none' }}
        onMouseEnter={e => { e.currentTarget.style.background = '#35b0bd'; e.currentTarget.style.color = '#fff'; }}
        onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.color = '#333'; }}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div
      style={{ position: 'relative' }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '7px 12px', fontSize: '12px', color: open ? '#fff' : '#333',
          borderBottom: '1px solid #f0f0f0', cursor: 'pointer',
          background: open ? '#35b0bd' : '',
        }}
      >
        <span>{item.label}</span>
        <span style={{ fontSize: '9px', marginLeft: '6px' }}>▶</span>
      </div>
      {open && (
        <div className="nav-subdropdown">
          {item.children.map(child => (
            <Link
              key={child.path}
              to={child.path}
              style={{ display: 'block', padding: '7px 12px', fontSize: '12px', color: '#333', borderBottom: '1px solid #f0f0f0', textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#35b0bd'; e.currentTarget.style.color = '#fff'; }}
              onMouseLeave={e => { e.currentTarget.style.background = ''; e.currentTarget.style.color = '#333'; }}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Top-level nav item ──────────────────────────────────── */
const NavItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const location = useLocation();

  const isActive = item.path === '/'
    ? location.pathname === '/'
    : location.pathname === item.path || location.pathname.startsWith(item.path + '/');

  useEffect(() => {
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div
      ref={ref}
      className="nav-item"
      onMouseEnter={() => item.children?.length && setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        to={item.path}
        className={`nav-link${isActive ? ' active' : ''}`}
      >
        {item.label}
        {item.children?.length > 0 && (
          <span style={{ fontSize: '8px', marginLeft: '4px', verticalAlign: 'middle' }}>▼</span>
        )}
      </Link>

      {open && item.children?.length > 0 && (
        item.label === 'Department'
          ? <ChaosDeptDropdown />
          : (
            <div className="nav-dropdown">
              {item.children.map(child => (
                <DropdownItem key={child.path} item={child} />
              ))}
            </div>
          )
      )}
    </div>
  );
};

/* ── Navbar shell ────────────────────────────────────────── */
const Navbar = () => (
  <nav className="main-nav" role="navigation" aria-label="Main Navigation">
    <div className="mnnit-container">
      <div className="nav-inner">
        {navigationData.map(item => (
          <NavItem key={item.path} item={item} />
        ))}
      </div>
    </div>
  </nav>
);

export default Navbar;
