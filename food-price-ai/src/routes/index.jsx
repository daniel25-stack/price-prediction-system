import { createBrowserRouter, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import DashboardPage from '../pages/dashboard/DashboardPage';
import PredictionsPage from '../pages/predictions/PredictionsPage';
import ModelPerformancePage from '../pages/model-performance/ModelPerformancePage';
import DataInsightsPage from '../pages/data-insights/DataInsightsPage';
import AboutPage from '../pages/about/AboutPage';
import ProfileSettingsPage from '../pages/settings/ProfileSettingsPage';
import SecuritySettingsPage from '../pages/settings/SecuritySettingsPage';

const router = createBrowserRouter([
  { path: '/register', element: <RegisterPage /> },
  { path: '/login',    element: <LoginPage /> },
  {
    element: <ProtectedRoute />,
    children: [
      { path: '/dashboard',         element: <DashboardPage /> },
      { path: '/predictions',       element: <PredictionsPage /> },
      { path: '/model-performance', element: <ModelPerformancePage /> },
      { path: '/data-insights',     element: <DataInsightsPage /> },
      { path: '/about',             element: <AboutPage /> },
      { path: '/settings/profile',  element: <ProfileSettingsPage /> },
      { path: '/settings/security', element: <SecuritySettingsPage /> },
    ],
  },
  { path: '/',  element: <Navigate to="/dashboard" replace /> },
  { path: '*',  element: <Navigate to="/dashboard" replace /> },
]);

export default router;
