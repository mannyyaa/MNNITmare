import React from 'react';
import Header from './Header.jsx';
import Navbar from './Navbar.jsx';
import Breadcrumb from './Breadcrumb.jsx';
import Footer from './Footer.jsx';
import DisclaimerBanner from './DisclaimerBanner.jsx';

const Layout = ({ children, showBreadcrumb = true }) => (
  <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f2f2f2' }}>
    <DisclaimerBanner />
    <Header />
    <Navbar />
    {showBreadcrumb && <Breadcrumb />}
    <main id="maincontent" style={{ flex: 1 }}>
      {children}
    </main>
    <Footer />
  </div>
);

export default Layout;
