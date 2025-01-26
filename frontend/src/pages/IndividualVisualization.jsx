import React from 'react';

export default function IndividualVisualization() {
  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>Overall Individual Visualization Section</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', margin: '20px 0' }}>
        <div style={{ padding: '16px', background: '#ecfdf5', borderRadius: '8px', border: '1px solid #a7f3d0' }}>
          <span style={{ fontSize: '13px', color: '#047857' }}>OVERALL COMPLETION</span>
          <h2 style={{ margin: '8px 0 0 0', color: '#065f46' }}>78.5%</h2>
        </div>
        <div style={{ padding: '16px', background: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe' }}>
          <span style={{ fontSize: '13px', color: '#1d4ed8' }}>COURSES ENROLLED</span>
          <h2 style={{ margin: '8px 0 0 0', color: '#1e40af' }}>5 Active</h2>
        </div>
        <div style={{ padding: '16px', background: '#fef3c7', borderRadius: '8px', border: '1px solid #fde68a' }}>
          <span style={{ fontSize: '13px', color: '#b45309' }}>TOTAL LEARNING POINTS</span>
          <h2 style={{ margin: '8px 0 0 0', color: '#92400e' }}>1,250 Pts</h2>
        </div>
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px' }}>
        <h3>Completed vs. In-Progress Visual Breakdown</h3>
        <div style={{ height: '24px', background: '#e2e8f0', borderRadius: '12px', overflow: 'hidden', display: 'flex', marginTop: '10px' }}>
          <div style={{ width: '65%', background: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 'bold' }}>Completed (65%)</div>
          <div style={{ width: '35%', background: '#3b82f6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: 'bold' }}>In Progress (35%)</div>
        </div>
      </div>
    </div>
  );
}
