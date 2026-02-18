import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import { useAuth } from './contexts/AuthContext';

// Page Imports
import Home from './pages/Home';
import BrowsePets from './pages/BrowsePets';
import Login from './pages/Login';
import Register from './pages/Register';

// Lazy load pages for better performance
const PetDetails = React.lazy(() => import('./pages/PetDetails'));
const UserDashboard = React.lazy(() => import('./pages/user/UserDashboard'));
const UserProfile = React.lazy(() => import('./pages/user/UserProfile'));
const ShelterDashboard = React.lazy(() => import('./pages/shelter/ShelterDashboard'));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));

// Loading component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
  </div>
);

// Protected Route Component
const ProtectedRoute = ({ children, requiredRole }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Access Denied</h1>
          <p className="text-gray-300">You don't have permission to access this page.</p>
        </div>
      </div>
    );
  }

  return children;
};

const App = () => {
  const { loading } = useAuth();

  if (loading) {
    return <PageLoader />;
  }

  return (
    <div className="min-h-screen bg-dark-primary">
      <Navbar />
      
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/browse-pets" element={<BrowsePets />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route 
            path="/pet/:id" 
            element={
              <React.Suspense fallback={<PageLoader />}>
                <PetDetails />
              </React.Suspense>
            } 
          />
          
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <React.Suspense fallback={<PageLoader />}>
                  <UserDashboard />
                </React.Suspense>
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <React.Suspense fallback={<PageLoader />}>
                  <UserProfile />
                </React.Suspense>
              </ProtectedRoute>
            } 
          />
          
          {/* Shelter Routes */}
          <Route 
            path="/shelter/dashboard" 
            element={
              <ProtectedRoute requiredRole="shelter">
                <React.Suspense fallback={<PageLoader />}>
                  <ShelterDashboard />
                </React.Suspense>
              </ProtectedRoute>
            } 
          />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute requiredRole="admin">
                <React.Suspense fallback={<PageLoader />}>
                  <AdminDashboard />
                </React.Suspense>
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Route */}
          <Route 
            path="*" 
            element={
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="min-h-screen flex items-center justify-center"
              >
                <div className="text-center">
                  <h1 className="text-6xl font-bold text-white mb-4">404</h1>
                  <h2 className="text-2xl font-semibold text-white mb-4">Page Not Found</h2>
                  <p className="text-gray-300 mb-8">
                    The page you're looking for doesn't exist.
                  </p>
                  <a 
                    href="/"
                    className="btn btn-primary"
                  >
                    Go Home
                  </a>
                </div>
              </motion.div>
            } 
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;
