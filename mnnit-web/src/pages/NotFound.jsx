import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout.jsx';

const NotFound = () => (
  <Layout>
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 10px', textAlign: 'center' }}>
      <div style={{
        border: '1px solid #ccc',
        padding: '40px',
        background: '#f9f9f9',
      }}>
        <div style={{ fontSize: '60px', color: '#003580', marginBottom: '16px' }}>404</div>
        <div style={{ fontSize: '20px', color: '#003580', marginBottom: '8px', fontWeight: 'bold' }}>
          Page Not Found
        </div>
        <p style={{ fontSize: '13px', color: '#666', marginBottom: '20px' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            padding: '8px 20px',
            background: '#003580',
            color: '#fff',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: 'bold',
          }}
        >
          ← Return to Home Page
        </Link>
      </div>
    </div>
  </Layout>
);

export default NotFound;
