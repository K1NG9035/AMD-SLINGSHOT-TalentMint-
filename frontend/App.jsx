import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import useAuthStore from './store/useAuthStore';

// Components
import StudentDashboard from './components/StudentDashboard';
import CollegePlacementDashboard from './components/CollegePlacementDashboard';
import CompanyShortlist from './components/CompanyShortlist';
import Login from './components/Login';
import Register from './components/Register';
import Unauthorized from './components/Unauthorized';
import ProtectedRoute from './components/ProtectedRoute';
import CollegeLayout from './components/CollegeLayout';
import CollegeOverview from './components/CollegeOverview';
import CollegeStudents from './components/CollegeStudents';
import CollegeShortlists from './components/CollegeShortlists';
import CollegeCompanies from './components/CollegeCompanies';

function App() {
  // Hydrate auth store from localStorage on app load
  useEffect(() => {
    useAuthStore.getState().hydrate();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Student Route */}
        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={['STUDENT']}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected College Route with Nested Layout */}
        <Route
          path="/college"
          element={
            <ProtectedRoute allowedRoles={['COLLEGE']}>
              <CollegeLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<CollegeOverview />} />
          <Route path="students" element={<CollegeStudents />} />
          <Route path="shortlists" element={<CollegeShortlists />} />
          <Route path="companies" element={<CollegeCompanies />} />
        </Route>

        {/* Protected Company Route */}
        <Route
          path="/company"
          element={
            <ProtectedRoute allowedRoles={['COMPANY']}>
              <CompanyShortlist />
            </ProtectedRoute>
          }
        />

        {/* Unauthorized Route */}
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Catch-all Route - redirect to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
