import React from 'react';
import useAuthStore from '../store/useAuthStore';
import StudentDashboard from './StudentDashboard';
import CollegePlacementDashboard from './CollegePlacementDashboard';
import CompanyShortlist from './CompanyShortlist';

const Dashboard = () => {
  const { user } = useAuthStore();

  if (!user) {
    return null;
  }

  // Route to appropriate dashboard based on user role
  switch (user.role) {
    case 'STUDENT':
      return <StudentDashboard />;
    case 'COLLEGE':
      return <CollegePlacementDashboard />;
    case 'COMPANY':
      return <CompanyShortlist />;
    default:
      return <StudentDashboard />;
  }
};

export default Dashboard;
