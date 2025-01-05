import React, { useState, useEffect } from 'react';

export default function CourseOverview() {
  const [courses, setCourses] = useState([
    { id: 'CRS-101', title: 'Full-Stack Web Architecture with Flask & React', instructor: 'Dr. Rao', duration: '4 Weeks', status: 'Enrolled', creationDate: '2024-12-15' },
    { id: 'CRS-102', title: 'Enterprise Role-Based Access Control (RBAC)', instructor: 'Srivar Reddy', duration: '3 Weeks', status: 'Completed', creationDate: '2024-12-20' },
    { id: 'CRS-103', title: 'Data-Driven Analytics & KPI Visualizations', instructor: 'Sarah Jenkins', duration: '6 Weeks', status: 'Not Enrolled', creationDate: '2025-01-10' }
  ]);
  const [filter, setFilter] = useState('All');

  const filteredCourses = courses.filter(c => {
    if (filter === 'All') return true;
    if (filter === 'Enrolled') return c.status === 'Enrolled';
    if (filter === 'Completed') return c.status === 'Completed';
    return true;
  });

  const handleEnroll = (id) => {
    setCourses(courses.map(c => c.id === id ? { ...c, status: 'Enrolled' } : c));
  };

  return (
    <div style={{ padding: '24px', fontFamily: 'system-ui, sans-serif' }}>
      <h2>UpSkill Vision – Course Overview</h2>
      
      {/* Category filter tabs */}
      <div style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
        {['All', 'Enrolled', 'Completed'].map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            style={{
              padding: '8px 18px',
              borderRadius: '20px',
              border: filter === tab ? '2px solid #0284c7' : '1px solid #cbd5e1',
              background: filter === tab ? '#e0f2fe' : '#fff',
              color: filter === tab ? '#0369a1' : '#475569',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            {tab} Courses
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {filteredCourses.map(course => (
          <div key={course.id} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '18px', background: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.04)' }}>
            <span style={{ fontSize: '12px', background: '#f1f5f9', padding: '3px 8px', borderRadius: '4px', color: '#64748b' }}>{course.id}</span>
            <h3 style={{ margin: '10px 0 6px 0', fontSize: '17px', color: '#0f172a' }}>{course.title}</h3>
            <p style={{ margin: '0 0 12px 0', fontSize: '14px', color: '#64748b' }}>Instructor: <strong>{course.instructor}</strong> | {course.duration}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px', borderTop: '1px solid #f1f5f9', paddingTop: '10px' }}>
              <span style={{
                fontSize: '13px',
                fontWeight: '600',
                color: course.status === 'Completed' ? '#16a34a' : course.status === 'Enrolled' ? '#0284c7' : '#d97706'
              }}>
                {course.status}
              </span>
              {course.status === 'Not Enrolled' ? (
                <button onClick={() => handleEnroll(course.id)} style={{ padding: '6px 14px', background: '#0284c7', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Enroll Now</button>
              ) : (
                <button style={{ padding: '6px 14px', background: '#f8fafc', color: '#334155', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}>View Materials</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
