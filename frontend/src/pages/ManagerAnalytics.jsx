import React from 'react';

export default function ManagerAnalytics() {
  const teamMembers = [
    { name: 'Alex Johnson', enrolled: 4, completed: 3, avgQuiz: 88, status: 'On Track' },
    { name: 'Priya Sharma', enrolled: 3, completed: 3, avgQuiz: 94, status: 'Top Performer' },
    { name: 'David Lee', enrolled: 2, completed: 0, avgQuiz: 62, status: 'Needs Assistance' }
  ];

  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>Manager &amp; HR Performance Analytics</h2>
      <p style={{ color: '#64748b' }}>Centralized oversight of team training outcomes, skill gaps, and drill-down performance metrics.</p>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', fontSize: '14px' }}>
        <thead>
          <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
            <th style={{ padding: '10px' }}>Employee</th>
            <th style={{ padding: '10px' }}>Enrolled Courses</th>
            <th style={{ padding: '10px' }}>Completed</th>
            <th style={{ padding: '10px' }}>Avg Quiz Score</th>
            <th style={{ padding: '10px' }}>Assessment Status</th>
          </tr>
        </thead>
        <tbody>
          {teamMembers.map((m, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '10px', fontWeight: '600' }}>{m.name}</td>
              <td style={{ padding: '10px' }}>{m.enrolled}</td>
              <td style={{ padding: '10px' }}>{m.completed}</td>
              <td style={{ padding: '10px', fontWeight: 'bold' }}>{m.avgQuiz}%</td>
              <td style={{ padding: '10px', color: m.status === 'Top Performer' ? '#16a34a' : m.status === 'On Track' ? '#0284c7' : '#ef4444' }}>{m.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
