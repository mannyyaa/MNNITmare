import React, { useState } from 'react';
import Layout from '../components/Layout.jsx';
import { Link } from 'react-router-dom';

const departments = [
  {
    category: 'Engineering',
    depts: [
      { name: 'Applied Mechanics', path: '/department/applied-mechanics', programs: 'B.Tech. (ECM), M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
      { name: 'Biotechnology', path: '/department/biotechnology', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '2005' },
      { name: 'Chemical Engineering', path: '/department/chemical', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1988' },
      { name: 'Civil Engineering', path: '/department/civil', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
      { name: 'Computer Science & Engg.', path: '/department/cse', programs: 'B.Tech., M.Tech., MCA, Ph.D.', hod: 'Prof. [Name]', established: '1976' },
      { name: 'Electrical Engineering', path: '/department/electrical', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
      { name: 'Electronics & Comm. Engg.', path: '/department/ece', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1982' },
      { name: 'Mechanical Engineering', path: '/department/mechanical', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
      { name: 'Production & Industrial Engg.', path: '/department/mechanical', programs: 'B.Tech., M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1982' },
    ],
  },
  {
    category: 'Sciences',
    depts: [
      { name: 'Chemistry', path: '/department/chemistry', programs: 'M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
      { name: 'Mathematics', path: '/department/mathematics', programs: 'M.Sc., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
      { name: 'Physics', path: '/department/physics', programs: 'M.Tech., Ph.D.', hod: 'Prof. [Name]', established: '1961' },
    ],
  },
  {
    category: 'Management & Humanities',
    depts: [
      { name: 'School of Management Studies', path: '/department/sms', programs: 'MBA, Ph.D.', hod: 'Prof. [Name]', established: '2000' },
      { name: 'Humanities & Social Science', path: '/department/hss', programs: 'Ph.D.', hod: 'Prof. [Name]', established: '1961' },
    ],
  },
];

const Departments = () => {
  const [activeCategory, setActiveCategory] = useState('Engineering');
  const activeDepts = departments.find(d => d.category === activeCategory)?.depts || [];

  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
          <h1 style={{ margin: 0, fontSize: '16px' }}>Departments</h1>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #003580', marginBottom: '16px' }}>
          {departments.map((cat) => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category)}
              style={{
                padding: '7px 16px',
                fontSize: '12px',
                fontWeight: 'bold',
                border: 'none',
                cursor: 'pointer',
                background: activeCategory === cat.category ? '#003580' : '#f0f0f0',
                color: activeCategory === cat.category ? '#fff' : '#003580',
                borderRight: '1px solid #ccc',
                textTransform: 'uppercase',
              }}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Departments grid */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          {activeDepts.map((dept, i) => (
            <div
              key={i}
              style={{
                width: 'calc(33.33% - 8px)',
                minWidth: '250px',
                border: '1px solid #ccc',
                background: '#fff',
                transition: 'box-shadow 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,53,128,0.2)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = ''; }}
            >
              <div style={{ background: '#003580', color: '#fff', padding: '8px 10px', fontSize: '12.5px', fontWeight: 'bold' }}>
                {dept.name}
              </div>
              <div style={{ padding: '10px', fontSize: '12px', color: '#555' }}>
                <div style={{ marginBottom: '5px' }}>
                  <strong style={{ color: '#003580' }}>Programmes:</strong> {dept.programs}
                </div>
                <div style={{ marginBottom: '5px' }}>
                  <strong style={{ color: '#003580' }}>Established:</strong> {dept.established}
                </div>
                <div style={{ marginTop: '8px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {['Courses', 'Faculty', 'Research', 'Labs'].map((link) => (
                    <Link
                      key={link}
                      to={dept.path}
                      style={{
                        fontSize: '11px',
                        color: '#fff',
                        background: '#003580',
                        padding: '2px 7px',
                        textDecoration: 'none',
                        display: 'inline-block',
                      }}
                      onMouseEnter={(e) => { e.target.style.background = '#c00'; }}
                      onMouseLeave={(e) => { e.target.style.background = '#003580'; }}
                    >
                      {link}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Departments;
