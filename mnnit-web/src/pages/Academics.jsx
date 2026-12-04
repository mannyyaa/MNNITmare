import React from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import { Link } from 'react-router-dom';

const ugPrograms = [
  'B.Tech. in Biotechnology',
  'B.Tech. in Chemical Engineering',
  'B.Tech. in Civil Engineering',
  'B.Tech. in Computer Science & Engineering',
  'B.Tech. in Electrical Engineering',
  'B.Tech. in Electronics & Communication Engineering',
  'B.Tech. in Mechanical Engineering',
  'B.Tech. in Production & Industrial Engineering',
  'B.Tech. in Engineering & Computational Mechanics',
  'B.Tech. in Materials Engineering',
];

const pgPrograms = [
  'M.Tech. in various specializations (23 programmes)',
  'M.B.A. — School of Management Studies',
  'M.C.A. — Computer Applications',
  'M.Sc. — Mathematics & Scientific Computing',
  'Ph.D. — All Departments',
];

const Academics = () => (
  <Layout>
    <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>

          {/* Sidebar */}
          <div style={{ width: '200px', flexShrink: 0 }}>
            <div style={{ border: '1px solid #ccc' }}>
              <div className="section-heading">Academics</div>
              {[
                ['Senate', '/academic/senate'],
                ['Academic Portal', '/academic-portal'],
                ['Academic Calendar', '/academic/calendar'],
                ['UG Programme', '/academic/ug'],
                ['PG Programme', '/academic/pg'],
                ['Doctoral Programmes', '/academic/phd'],
                ['Ordinances', '/academic/ordinances'],
              ].map(([label, path], i) => (
                <div key={i} className="quick-link-item">
                  <Link to={path} style={{ color: '#003580', fontSize: '12px' }}>{label}</Link>
                </div>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px' }}>Academic Programmes</h1>
            </div>

            {/* UG */}
            <div style={{ marginBottom: '20px' }}>
              <div className="section-heading" style={{ marginBottom: '10px' }}>
                Undergraduate (B.Tech.) Programmes
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Programme</th>
                    <th>Duration</th>
                    <th>Admission</th>
                  </tr>
                </thead>
                <tbody>
                  {ugPrograms.map((prog, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                      <td style={{ width: '50px', textAlign: 'center' }}>{i + 1}</td>
                      <td><a href="#" style={{ color: '#003580', fontSize: '12px' }}>{prog}</a></td>
                      <td style={{ width: '80px', textAlign: 'center' }}>4 Years</td>
                      <td style={{ width: '120px' }}>JEE Main / JoSAA</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* PG */}
            <div style={{ marginBottom: '20px' }}>
              <div className="section-heading" style={{ marginBottom: '10px' }}>
                Postgraduate &amp; Doctoral Programmes
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>Programme</th>
                    <th>Duration</th>
                    <th>Admission</th>
                  </tr>
                </thead>
                <tbody>
                  {pgPrograms.map((prog, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                      <td style={{ width: '50px', textAlign: 'center' }}>{i + 1}</td>
                      <td><a href="#" style={{ color: '#003580', fontSize: '12px' }}>{prog}</a></td>
                      <td style={{ width: '80px', textAlign: 'center' }}>2 Years / 3-5 Yrs</td>
                      <td style={{ width: '120px' }}>GATE / CAT / JAM</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Academic Calendar notice */}
            <div style={{ background: '#fffde7', border: '1px solid #f9a825', padding: '10px 14px', fontSize: '12px', color: '#5d4037' }}>
              <strong>Academic Calendar 2026-27:</strong>{' '}
              <a href="#" style={{ color: '#003580' }}>Click here to download the Academic Calendar (PDF)</a>
            </div>

            {/* Course Catalogue link */}
            <div style={{ marginTop: '14px', background: '#fff0f0', border: '2px solid #cc0000', padding: '10px 14px', fontSize: '12px', color: '#5d0000', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '20px' }}>📚</span>
              <span>
                <strong>Course Catalogue (Chaos Edition):</strong>{' '}
                <a href="/academic/courses" style={{ color: '#cc0000', fontWeight: 'bold' }}>Browse all courses →</a>
                <span style={{ fontSize: '10px', color: '#888', marginLeft: '6px' }}>(Warning: filters may not work as expected)</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </CraneCollapse>
  </Layout>
);

export default Academics;
