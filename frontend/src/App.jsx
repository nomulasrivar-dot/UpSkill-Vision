import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import CourseOverview from './pages/CourseOverview';
import CourseInsights from './pages/CourseInsights';
import IndividualVisualization from './pages/IndividualVisualization';
import ManagerAnalytics from './pages/ManagerAnalytics';
import AdminEditSuite from './pages/AdminEditSuite';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<CourseOverview />} />
        <Route path="/insights" element={<CourseInsights />} />
        <Route path="/visualization" element={<IndividualVisualization />} />
        <Route path="/manager" element={<ManagerAnalytics />} />
        <Route path="/admin" element={<AdminEditSuite />} />
      </Routes>
    </BrowserRouter>
  );
}
