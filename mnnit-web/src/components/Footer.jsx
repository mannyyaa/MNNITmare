import React from 'react';

const Footer = () => {
  return (
    <footer className="site-footer">
      {/* Main footer */}
      <div style={{ padding: '20px 0 10px', borderBottom: '1px solid #2a4a70' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px', display: 'flex', flexWrap: 'wrap', gap: '20px' }}>

          {/* About */}
          <div style={{ flex: '2 1 250px' }}>
            <div className="footer-heading">About MNNIT</div>
            <p style={{ fontSize: '11px', color: '#bbb', lineHeight: '1.6', marginBottom: '8px' }}>
              Motilal Nehru National Institute of Technology (MNNIT) Allahabad is one of the premier National Institutes of Technology in India, 
              located in Prayagraj (Allahabad), Uttar Pradesh. Established in 1961, it is an Institute of National Importance.
            </p>
            <div style={{ fontSize: '11px', color: '#bbb', lineHeight: '1.8' }}>
              <div>📍 MNNIT Campus, Prayagraj – 211004, U.P., India</div>
              <div>📞 +91-532-2271200</div>
              <div>📠 +91-532-2545341</div>
              <div>✉️ <a href="mailto:registrar@mnnit.ac.in" className="footer-link">registrar@mnnit.ac.in</a></div>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ flex: '1 1 150px' }}>
            <div className="footer-heading">Quick Links</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              {[
                ['Home', '/'],
                ['About MNNIT', '/institute/about'],
                ['Vision & Mission', '/institute/vision'],
                ['Director', '/institute/administration/director'],
                ['Board of Governors', '/institute/administration/bog'],
                ['NIRF Data', '#'],
                ['Annual Report', '#'],
                ['RTI', '#'],
                ['Photo Gallery', '/institute/gallery'],
                ['Contact Us', '/contact'],
              ].map(([label, href], i) => (
                <a key={i} href={href} className="footer-link">» {label}</a>
              ))}
            </div>
          </div>

          {/* Academic */}
          <div style={{ flex: '1 1 150px' }}>
            <div className="footer-heading">Academics</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              {[
                ['UG Programmes', '/academic/ug'],
                ['PG Programmes', '/academic/pg'],
                ['Doctoral Programmes', '/academic/phd'],
                ['Academic Calendar', '/academic/calendar'],
                ['Academic Portal', '/academic/portal'],
                ['Ordinances', '/academic/ordinances'],
                ['Senate', '/academic/senate'],
                ['Admissions', '#'],
                ['Examinations', '#'],
                ['Fee Structure', '#'],
              ].map(([label, href], i) => (
                <a key={i} href={href} className="footer-link">» {label}</a>
              ))}
            </div>
          </div>

          {/* Departments */}
          <div style={{ flex: '1 1 170px' }}>
            <div className="footer-heading">Departments</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              {[
                ['Applied Mechanics', '/department/applied-mechanics'],
                ['Biotechnology', '/department/biotechnology'],
                ['Chemical Engg.', '/department/chemical'],
                ['Civil Engg.', '/department/civil'],
                ['Computer Science', '/department/cse'],
                ['Electrical Engg.', '/department/electrical'],
                ['Electronics & Comm.', '/department/ece'],
                ['Mechanical Engg.', '/department/mechanical'],
                ['Chemistry', '/department/chemistry'],
                ['Mathematics', '/department/mathematics'],
                ['Physics', '/department/physics'],
                ['School of Mgmt.', '/department/sms'],
                ['H & SS', '/department/hss'],
              ].map(([label, href], i) => (
                <a key={i} href={href} className="footer-link">» {label}</a>
              ))}
            </div>
          </div>

          {/* Student Links */}
          <div style={{ flex: '1 1 150px' }}>
            <div className="footer-heading">Student Corner</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
              {[
                ['Academic Portal', '#'],
                ['Library OPAC', '/facilities/library'],
                ['Hostel Information', '/facilities/hostels'],
                ['Health Centre', '/facilities/health'],
                ['Placement Cell', '#'],
                ['Alumni Portal', '#'],
                ['Grievance Portal', '#'],
                ['Anti-Ragging', '#'],
                ['Student Council', '#'],
                ['Gymkhana', '#'],
              ].map(([label, href], i) => (
                <a key={i} href={href} className="footer-link">» {label}</a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div style={{ padding: '8px 0', background: '#00245a' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 10px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <div style={{ fontSize: '11px', color: '#bbb' }}>
            © {new Date().getFullYear()} Motilal Nehru National Institute of Technology Allahabad. All Rights Reserved.
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {[
              ['Privacy Policy', '#'],
              ['Disclaimer', '#'],
              ['Sitemap', '/sitemap'],
              ['Accessibility', '#'],
              ['Hyperlinking Policy', '#'],
              ['Copyright Policy', '#'],
            ].map(([label, href], i) => (
              <a key={i} href={href} style={{ color: '#bbb', fontSize: '10px', textDecoration: 'none' }}
                onMouseEnter={(e) => { e.target.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.target.style.color = '#bbb'; }}>
                {label}
              </a>
            ))}
          </div>
          <div style={{ fontSize: '10px', color: '#888' }}>
            Designed & Developed by MNNIT Web Team
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
