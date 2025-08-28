import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import ConsumerDashboard from './ConsumerDashboard';
import FarmerDashboard from './FarmerDashboard';

export default function DashboardScreen() {
  const { user } = useAuth();

  console.log('DashboardScreen - Current user:', user);
  console.log('DashboardScreen - User role:', user?.role);

  // Route to appropriate dashboard based on user role
  if (user?.role === 'farmer') {
    console.log('Routing to FarmerDashboard');
    return <FarmerDashboard />;
  }

  console.log('Routing to ConsumerDashboard (default)');
  // Default to consumer dashboard
  return <ConsumerDashboard />;
}
