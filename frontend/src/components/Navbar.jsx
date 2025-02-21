import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 24px', background: '#0f172a', color: '#fff', fontFamily: 'sans-serif' }}>
      <div style={{ fontWeight: 'bold', fontSize: '18px', letterSpacing: '0.5px' }}>UpSkill Vision</div>
      <div style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
        <Link to="/" style={{ color: '#e2e8f0', textDecoration: 'none' }}>Course Catalog</Link>
        <Link to="/insights" style={{ color: '#e2e8f0', textDecoration: 'none' }}>Detailed Insights</Link>
        <Link to="/visualization" style={{ color: '#e2e8f0', textDecoration: 'none' }}>Individual Scorecard</Link>
        <Link to="/manager" style={{ color: '#e2e8f0', textDecoration: 'none' }}>Manager/HR Analytics</Link>
        <Link to="/admin" style={{ color: '#38bdf8', textDecoration: 'none', fontWeight: 'bold' }}>Admin Suite</Link>
      </div>
    </nav>
  );
}
