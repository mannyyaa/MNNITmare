import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';
import ShufflingSidebar from '../components/ShufflingSidebar.jsx';

const BASE_ROWS = [
  { sno: '1.',  role: 'Minister of HRD, Government of India',                                                                       designation: 'Chairman' },
  { sno: '2.',  role: 'Education Secretary, Ministry of HRD, Government of India',                                                  designation: 'Member'   },
  { sno: '3.',  role: 'Principal Advisor (Education), Planning Commission',                                                          designation: 'Member'   },
  { sno: '4.',  role: 'Secretary, Department of Science & Technology, Govt. of India',                                              designation: 'Member'   },
  { sno: '5.',  role: 'Director General, Council of Scientific & Industrial Research',                                              designation: 'Member'   },
  { sno: '6.',  role: 'Special Secretary/Additional Secretary/ Educational advisor (T), Ministry of HRD, Government of India',      designation: 'Member'   },
  { sno: '7.',  role: 'Chairman, USC',                                                                                               designation: 'Member'   },
  { sno: '8.',  role: 'Chairman, AICTE',                                                                                            designation: 'Member'   },
  { sno: '9.',  role: 'Financial Advisor, Ministry of HRD, Government of India',                                                    designation: 'Member'   },
  { sno: '10.', role: 'Two Chairman of the Boards of the Institutes (By rotation)',                                                  designation: 'Member'   },
  { sno: '11.', role: 'Five Directors of the Institutes (by rotation)',                                                              designation: 'Member'   },
  { sno: '12.', role: 'One Director of NIT (By rotation in alphabetic order)',                                                      designation: 'Member'   },
  { sno: '13.', role: 'Two Secretaries of Higher/Technical Education from States where NITs are located (By rotation)',             designation: 'Member'   },
  { sno: '14.', role: 'Two persons from Industry nominated by the Central Government',                                              designation: 'Member'   },
  { sno: '15.', role: 'Joint Secretary (Technical Education) / Joint Educational Adviser (T), Ministry of HRD, Government of India', designation: 'Member'  },
];

function shuffleArr(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Shuffles only the values within each column independently,
   so S.No, Role, and Designation all scramble separately —
   making it impossible to match who does what. */
function shuffleColumns(rows) {
  const snos  = shuffleArr(rows.map(r => r.sno));
  const roles = shuffleArr(rows.map(r => r.role));
  const desig = shuffleArr(rows.map(r => r.designation));
  return rows.map((_, i) => ({ sno: snos[i], role: roles[i], designation: desig[i] }));
}

const NITCouncil = () => {
  const [rows, setRows] = useState(BASE_ROWS);

  useEffect(() => {
    const t = setInterval(() => setRows(shuffleColumns(BASE_ROWS)), 150);
    return () => clearInterval(t);
  }, []);

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <ShufflingSidebar />

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '4px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>NIT Council</h1>
            </div>
            <div style={{ fontSize: '11px', color: '#888', marginBottom: '14px' }}>
              Last Updated: 23 February 2026
            </div>

            <p style={{ fontSize: '12.5px', lineHeight: '1.8', color: '#444', marginBottom: '16px' }}>
              In order to co-ordinate the activities of all NITs the Central Government has
              constituted a NIT Council, as under:
            </p>

            <table className="data-table" style={{ width: '100%' }}>
              <thead>
                <tr>
                  <th style={{ width: '50px' }}>S.No</th>
                  <th>Role / Position</th>
                  <th style={{ width: '120px' }}>Designation</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                    <td style={{ textAlign: 'center', fontWeight: 'bold', color: '#003580' }}>
                      {row.sno}
                    </td>
                    <td>{row.role}</td>
                    <td style={{ textAlign: 'center', color: row.designation === 'Chairman' ? '#c00' : '#333', fontWeight: row.designation === 'Chairman' ? 'bold' : 'normal' }}>
                      {row.designation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
};

export default NITCouncil;
