import React from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../components/Layout.jsx';
import CraneCollapse from '../components/CraneCollapse.jsx';

// Reusable placeholder for pages not fully implemented
const PlaceholderPage = ({ title, description }) => {
  const location = useLocation();

  const pageTitle = title || location.pathname
    .split('/')
    .filter(Boolean)
    .map(p => p.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '))
    .join(' › ');

  return (
    <Layout>
      <CraneCollapse>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px 10px' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          {/* Left sidebar */}
          <div style={{ width: '200px', flexShrink: 0 }}>
            <div style={{ border: '1px solid #ccc' }}>
              <div className="section-heading">Related Links</div>
              <div>
                {[
                  'About MNNIT',
                  'Vision & Mission',
                  'Administration',
                  'Director',
                  'Deans',
                  'Head of Departments',
                  'Documents',
                  'Photo Gallery',
                ].map((item, i) => (
                  <div key={i} className="quick-link-item">
                    <a href="#" style={{ color: '#003580', fontSize: '12px' }}>
                      {item}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ background: '#003580', color: '#fff', padding: '8px 12px', marginBottom: '16px' }}>
              <h1 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold' }}>{pageTitle}</h1>
            </div>

            <div style={{
              border: '2px dashed #c0c0c0',
              borderRadius: '4px',
              padding: '40px',
              textAlign: 'center',
              background: '#f9f9f9',
              color: '#666',
            }}>
              <div style={{ fontSize: '36px', marginBottom: '12px' }}>🏗️</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#003580', marginBottom: '8px' }}>
                {pageTitle}
              </div>
              <div style={{ fontSize: '12px', lineHeight: '1.6', maxWidth: '400px', margin: '0 auto' }}>
                {description || `This page is a frontend placeholder for the "${pageTitle}" section. 
                Content from the official MNNIT website would appear here in a full implementation.`}
              </div>
              <div style={{ marginTop: '16px', fontSize: '11px', color: '#999' }}>
                Path: <code style={{ background: '#eee', padding: '1px 4px' }}>{location.pathname}</code>
              </div>
            </div>
          </div>
        </div>
      </div>
      </CraneCollapse>
    </Layout>
  );
};

export default PlaceholderPage;
