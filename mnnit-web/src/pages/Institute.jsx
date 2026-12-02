import React from 'react';
import Layout from '../components/Layout.jsx';
import { Link } from 'react-router-dom';

const SidebarLinks = () => (
  <div style={{ width: '200px', flexShrink: 0 }}>
    <div style={{ border: '1px solid #ccc' }}>
      <div className="section-heading">Institute</div>
      <div>
        {[
          ['About Us', '/institute/about'],
          ['About City', '/institute/city'],
          ['Vision & Mission', '/institute/vision'],
          ['Administration', '/institute/administration'],
          ['Visitor', '/institute/administration/visitor'],
          ['NIT Council', '/institute/administration/nit-council'],
          ['Board Of Governors', '/institute/administration/bog'],
          ['Chairperson', '/institute/administration/chairperson'],
          ['Director', '/institute/administration/director'],
          ['Deans', '/institute/administration/deans'],
          ['Head Of Departments', '/institute/administration/hods'],
          ['Office Administration', '/institute/administration/office'],
          ['IPR Cell', '/institute/administration/ipr'],
          ['CVO', '/institute/administration/cvo'],
          ['Documents', '/institute/documents'],
          ['Photo Gallery', '/institute/gallery'],
          ['Video Gallery', '/institute/videos'],
          ['Interviews', '/institute/interviews'],
        ].map(([label, path], i) => (
          <div key={i} className="quick-link-item">
            <Link to={path} style={{ color: '#003580', fontSize: '12px' }}>{label}</Link>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Institute = () => {
  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <SidebarLinks />
          <div style={{ flex: 1 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px' }}>About MNNIT Allahabad</h1>
            </div>

            <div style={{ fontSize: '12.5px', lineHeight: '1.8', color: '#444' }}>
              <p>
                Motilal Nehru National Institute of Technology (MNNIT) Allahabad, formerly known as 
                Motilal Nehru Regional Engineering College (MNREC), was established in 1961. 
                It is one of the 31 National Institutes of Technology (NITs) in India and is located 
                in Prayagraj (formerly Allahabad), Uttar Pradesh.
              </p>
              <p>
                The institute is recognised as an <strong>Institute of National Importance</strong> under the 
                National Institutes of Technology, Science Education and Research Act, 2007. 
                The college has the distinction of being the first in the country to start an undergraduate 
                programme in Computer Science &amp; Engineering, in 1976–77.
              </p>

              <h2 style={{ color: '#003580', fontSize: '14px', borderBottom: '1px solid #ccc', paddingBottom: '4px' }}>
                Vision
              </h2>
              <p>
                To attain a distinct identity for the Institute through technology innovation, 
                knowledge creation and dissemination for the benefit of the society.
              </p>

              <h2 style={{ color: '#003580', fontSize: '14px', borderBottom: '1px solid #ccc', paddingBottom: '4px' }}>
                Mission
              </h2>
              <ul style={{ paddingLeft: '20px' }}>
                <li>To nurture an eco-system for continuous enhancement of value-based teaching and learning process in the emerging areas of technology.</li>
                <li>To train quality human and knowledge resources in the service of society.</li>
                <li>To develop sustainable products and technologies.</li>
              </ul>

              <h2 style={{ color: '#003580', fontSize: '14px', borderBottom: '1px solid #ccc', paddingBottom: '4px' }}>
                Key Facts
              </h2>
              <table className="data-table" style={{ marginBottom: '16px' }}>
                <tbody>
                  {[
                    ['Established', '1961'],
                    ['Type', 'Autonomous Institute under MHRD, Govt. of India'],
                    ['Location', 'Prayagraj (Allahabad), Uttar Pradesh, India'],
                    ['Campus Area', '90 ha (222 acres)'],
                    ['Director', 'Prof. Rama Shanker Verma'],
                    ['Total Students', '6,266+'],
                    ['Faculty', '280+'],
                    ['Website', 'www.mnnit.ac.in'],
                    ['NIRF Engineering Rank (2025)', '62'],
                  ].map(([key, val], i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                      <td style={{ fontWeight: 'bold', color: '#003580', width: '220px' }}>{key}</td>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <h2 style={{ color: '#003580', fontSize: '14px', borderBottom: '1px solid #ccc', paddingBottom: '4px' }}>
                Academic Programmes
              </h2>
              <p>MNNIT offers the following programmes:</p>
              <ul style={{ paddingLeft: '20px' }}>
                <li><strong>B.Tech.</strong> (10 programmes) — 4-year undergraduate engineering programme</li>
                <li><strong>M.Tech.</strong> (23 programmes) — 2-year postgraduate engineering programme</li>
                <li><strong>MBA</strong> — Master of Business Administration (School of Management Studies)</li>
                <li><strong>MCA</strong> — Master of Computer Applications</li>
                <li><strong>M.Sc.</strong> — Mathematics and Scientific Computing</li>
                <li><strong>Ph.D.</strong> — Doctoral programme in all departments</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Institute;
