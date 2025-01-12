import React, { useState } from 'react';

export default function AdminEditSuite() {
  const [auditLogs, setAuditLogs] = useState([
    { id: 1, action: 'UPDATE_DESCRIPTION', target: 'CRS-101', timestamp: '2025-01-08 14:22', actor: 'HR Admin' },
    { id: 2, action: 'EXTEND_SCHEDULE', target: 'CRS-102', timestamp: '2025-01-11 09:15', actor: 'Instructor Srivar' }
  ]);

  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>Admin Edit Suite &amp; Audit Trail</h2>
      <p style={{ color: '#64748b' }}>Interface for HR admins and instructors to update course descriptions, schedules, and inspect system audit trails.</p>

      <div style={{ marginTop: '20px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px' }}>
        <h3>Accountability Audit Trail</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
              <th style={{ padding: '8px' }}>Action</th>
              <th style={{ padding: '8px' }}>Course ID</th>
              <th style={{ padding: '8px' }}>Updated By</th>
              <th style={{ padding: '8px' }}>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {auditLogs.map(l => (
              <tr key={l.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '8px', fontWeight: '600', color: '#0369a1' }}>{l.action}</td>
                <td style={{ padding: '8px' }}>{l.target}</td>
                <td style={{ padding: '8px' }}>{l.actor}</td>
                <td style={{ padding: '8px', color: '#64748b' }}>{l.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
