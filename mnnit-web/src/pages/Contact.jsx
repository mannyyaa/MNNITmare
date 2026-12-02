import React from 'react';
import Layout from '../components/Layout.jsx';

const Contact = () => {
  return (
    <Layout>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
          <h1 style={{ margin: 0, fontSize: '16px' }}>Contact Us</h1>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {/* Left - Address */}
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ border: '1px solid #ccc', marginBottom: '16px' }}>
              <div className="section-heading">Institute Address</div>
              <div style={{ padding: '14px', fontSize: '12.5px', lineHeight: '1.8', color: '#444' }}>
                <strong style={{ color: '#003580', fontSize: '14px' }}>
                  Motilal Nehru National Institute of Technology Allahabad
                </strong>
                <br />
                (An Institute of National Importance)
                <br /><br />
                Teliarganj, Prayagraj (Allahabad)
                <br />
                Uttar Pradesh – 211 004
                <br />
                India
                <br /><br />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                  <div><strong>Phone (EPABX):</strong> +91-532-2271200</div>
                  <div><strong>Fax:</strong> +91-532-2545341</div>
                  <div><strong>Email (Registrar):</strong>{' '}
                    <a href="mailto:registrar@mnnit.ac.in" style={{ color: '#003580' }}>registrar@mnnit.ac.in</a>
                  </div>
                  <div><strong>Website:</strong>{' '}
                    <a href="https://www.mnnit.ac.in" target="_blank" rel="noreferrer" style={{ color: '#003580' }}>www.mnnit.ac.in</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Key contacts */}
            <div style={{ border: '1px solid #ccc' }}>
              <div className="section-heading">Key Contacts</div>
              <table className="data-table" style={{ marginBottom: 0 }}>
                <thead>
                  <tr>
                    <th>Designation</th>
                    <th>Phone</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Director', '0532-2271200', 'director@mnnit.ac.in'],
                    ['Registrar', '0532-2271200', 'registrar@mnnit.ac.in'],
                    ['Dean (Academic)', '0532-2271200', 'deanacademic@mnnit.ac.in'],
                    ['Dean (R&D)', '0532-2271200', 'deanrnd@mnnit.ac.in'],
                    ['Dean (SW)', '0532-2271200', 'deansw@mnnit.ac.in'],
                    ['Controller of Exam', '0532-2271200', 'coe@mnnit.ac.in'],
                  ].map(([desg, phone, email], i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? '#f5f8ff' : '#fff' }}>
                      <td>{desg}</td>
                      <td>{phone}</td>
                      <td><a href={`mailto:${email}`} style={{ color: '#003580', fontSize: '11px' }}>{email}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right - Map */}
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ border: '1px solid #ccc' }}>
              <div className="section-heading">Location Map</div>
              <div style={{ padding: '10px', background: '#f9f9f9' }}>
                <iframe
                  title="MNNIT Allahabad Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3603.7634867583745!2d81.86348!3d25.491802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399accd11a09e2df%3A0x2e7bfcb8aefc0e88!2sMotilal%20Nehru%20National%20Institute%20of%20Technology!5e0!3m2!1sen!2sin!4v1699999999999"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* How to reach */}
            <div style={{ border: '1px solid #ccc', marginTop: '12px' }}>
              <div className="section-heading">How to Reach</div>
              <div style={{ padding: '12px', fontSize: '12px', lineHeight: '1.7', color: '#444' }}>
                <strong style={{ color: '#003580' }}>By Air:</strong>
                <p style={{ margin: '4px 0 8px' }}>
                  Prayagraj Airport (PAG/VEAB) is approximately 20 km from the campus. 
                  Taxis/auto-rickshaws available from airport.
                </p>
                <strong style={{ color: '#003580' }}>By Train:</strong>
                <p style={{ margin: '4px 0 8px' }}>
                  Prayagraj Junction (Allahabad Junction) is the nearest major railway station, 
                  approximately 8 km from the campus.
                </p>
                <strong style={{ color: '#003580' }}>By Road:</strong>
                <p style={{ margin: '4px 0 0' }}>
                  The campus is located at Teliarganj on the Allahabad–Rewa NH-30 highway. 
                  Regular bus services and auto-rickshaws are available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
