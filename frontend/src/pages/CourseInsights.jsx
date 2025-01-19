import React from 'react';

export default function CourseInsights() {
  const modules = [
    { title: 'Module 1: Architecture Foundations & Flask Setup', points: 100, status: 'completed' },
    { title: 'Module 2: Role-Based Access Control Design', points: 150, status: 'in progress' },
    { title: 'Module 3: Real-Time Visualization & Dashboard Analytics', points: 200, status: 'not started' }
  ];

  const quizzes = [
    { title: 'Assessment 1: RBAC Middleware Concepts', score: 92, passed: true },
    { title: 'Assessment 2: REST API Security', score: 85, passed: true }
  ];

  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>Detailed Course Insights</h2>
      
      <div style={{ margin: '20px 0', padding: '16px', background: '#f8fafc', borderRadius: '8px' }}>
        <h3>Module List &amp; Learning Milestones</h3>
        {modules.map((m, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #e2e8f0' }}>
            <span>{m.title}</span>
            <span><strong>{m.points} pts</strong> | <em style={{ textTransform: 'capitalize', color: m.status === 'completed' ? '#16a34a' : '#d97706' }}>{m.status}</em></span>
          </div>
        ))}
      </div>

      <div style={{ margin: '20px 0', padding: '16px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
        <h3>Quizzes &amp; Assessments</h3>
        {quizzes.map((q, idx) => (
          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid #f1f5f9' }}>
            <span>{q.title}</span>
            <span>Score: <strong>{q.score}%</strong> ({q.passed ? 'PASS' : 'FAIL'})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
