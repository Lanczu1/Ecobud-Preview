import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from './stores/useAppStore';

// Mobile App Screens
import Login from './apps/mobile-preview/Login';
import Home from './apps/mobile-preview/Home';
import Learn from './apps/mobile-preview/Learn';
import Challenges from './apps/mobile-preview/Challenges';
import Leaderboard from './apps/mobile-preview/Leaderboard';
import Swap from './apps/mobile-preview/Swap';
import Rewards from './apps/mobile-preview/Rewards';
import Events from './apps/mobile-preview/Events';
import Chatbot from './apps/mobile-preview/Chatbot';
import Profile from './apps/mobile-preview/Profile';

// Admin Dashboard Screens
import AdminDashboard from './apps/admin-dashboard/Dashboard';
import UsersManagement from './apps/admin-dashboard/Users';
import LearningManagement from './apps/admin-dashboard/Learning';
import ChallengesManagement from './apps/admin-dashboard/Challenges';
import EventsManagement from './apps/admin-dashboard/Events';
import VendorsManagement from './apps/admin-dashboard/Vendors';
import SwapManagement from './apps/admin-dashboard/Swap';
import ReportsManagement from './apps/admin-dashboard/Reports';
import AccessDenied from './apps/admin-dashboard/AccessDenied';

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = type === 'success' ? 'bg-eco-green-600' : 
                  type === 'error' ? 'bg-red-600' : 
                  'bg-blue-600';

  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={`fixed top-4 right-4 z-50 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg max-w-sm`}
    >
      <p className="font-medium">{message}</p>
    </motion.div>
  );
};

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, isAdmin } = useAppStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    return <AccessDenied />;
  }

  return children;
};

function App() {
  const { toast, clearToast } = useAppStore();

  return (
    <div className="App">
      <AnimatePresence>
        {toast && (
          <Toast 
            message={toast.message} 
            type={toast.type} 
            onClose={clearToast} 
          />
        )}
      </AnimatePresence>

      <Routes>
        {/* Mobile App Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
        
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        
        <Route path="/learn" element={
          <ProtectedRoute>
            <Learn />
          </ProtectedRoute>
        } />
        
        <Route path="/challenges" element={
          <ProtectedRoute>
            <Challenges />
          </ProtectedRoute>
        } />
        
        <Route path="/leaderboard" element={
          <ProtectedRoute>
            <Leaderboard />
          </ProtectedRoute>
        } />
        
        <Route path="/swap" element={
          <ProtectedRoute>
            <Swap />
          </ProtectedRoute>
        } />
        
        <Route path="/rewards" element={
          <ProtectedRoute>
            <Rewards />
          </ProtectedRoute>
        } />
        
        <Route path="/events" element={
          <ProtectedRoute>
            <Events />
          </ProtectedRoute>
        } />
        
        <Route path="/chatbot" element={
          <ProtectedRoute>
            <Chatbot />
          </ProtectedRoute>
        } />
        
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/users" element={
          <ProtectedRoute adminOnly>
            <UsersManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/learning" element={
          <ProtectedRoute adminOnly>
            <LearningManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/challenges" element={
          <ProtectedRoute adminOnly>
            <ChallengesManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/events" element={
          <ProtectedRoute adminOnly>
            <EventsManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/vendors" element={
          <ProtectedRoute adminOnly>
            <VendorsManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/swap" element={
          <ProtectedRoute adminOnly>
            <SwapManagement />
          </ProtectedRoute>
        } />
        
        <Route path="/admin/reports" element={
          <ProtectedRoute adminOnly>
            <ReportsManagement />
          </ProtectedRoute>
        } />

        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;
