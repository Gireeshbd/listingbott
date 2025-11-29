import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Websites } from './pages/Websites';
import { CampaignDetails } from './pages/CampaignDetails';

// Simple wrapper for authenticated routes
const AppRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <Layout>{children}</Layout>;
};

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/app/dashboard" element={<AppRoute><Dashboard /></AppRoute>} />
        <Route path="/app/websites" element={<AppRoute><Websites /></AppRoute>} />
        <Route path="/app/campaigns/:id" element={<AppRoute><CampaignDetails /></AppRoute>} />
        <Route path="/app/billing" element={<AppRoute><div className="p-8 text-center text-gray-500">Billing Portal Integration Placeholder</div></AppRoute>} />
        <Route path="/app/settings" element={<AppRoute><div className="p-8 text-center text-gray-500">Settings Placeholder</div></AppRoute>} />
        
        {/* Admin Placeholders */}
        <Route path="/admin" element={<AppRoute><div className="p-8 text-center text-gray-500">Admin Dashboard Placeholder (Access Restricted)</div></AppRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;