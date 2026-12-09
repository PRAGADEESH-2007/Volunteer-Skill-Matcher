import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LoadingSpinner from './components/LoadingSpinner';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BrowseOpportunities from './pages/BrowseOpportunities';
import OpportunityDetail from './pages/OpportunityDetail';

// Volunteer Pages
import VolunteerDashboard from './pages/VolunteerDashboard';
import VolunteerMatches from './pages/VolunteerMatches';
import VolunteerApplications from './pages/VolunteerApplications';
import VolunteerProfile from './pages/VolunteerProfile';
import SavedOpportunities from './pages/SavedOpportunities';

// Organizer Pages
import OrganizerDashboard from './pages/OrganizerDashboard';
import OrganizerOpportunities from './pages/OrganizerOpportunities';
import CreateEditOpportunity from './pages/CreateEditOpportunity';
import OrganizerApplicants from './pages/OrganizerApplicants';
import OrganizerProfile from './pages/OrganizerProfile';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminOpportunities from './pages/AdminOpportunities';

import NotFoundPage from './pages/NotFoundPage';

// Route Guard Component
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner text="Authenticating session..." />;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar />
      <div className="flex-1">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/opportunities" element={<BrowseOpportunities />} />
          <Route path="/opportunities/:id" element={<OpportunityDetail />} />

          {/* Volunteer Portal Protected Routes */}
          <Route
            path="/volunteer/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_VOLUNTEER', 'ROLE_ADMIN']}>
                <VolunteerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer/matches"
            element={
              <ProtectedRoute allowedRoles={['ROLE_VOLUNTEER', 'ROLE_ADMIN']}>
                <VolunteerMatches />
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer/applications"
            element={
              <ProtectedRoute allowedRoles={['ROLE_VOLUNTEER', 'ROLE_ADMIN']}>
                <VolunteerApplications />
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer/profile"
            element={
              <ProtectedRoute allowedRoles={['ROLE_VOLUNTEER', 'ROLE_ADMIN']}>
                <VolunteerProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer/saved"
            element={
              <ProtectedRoute allowedRoles={['ROLE_VOLUNTEER', 'ROLE_ADMIN']}>
                <SavedOpportunities />
              </ProtectedRoute>
            }
          />

          {/* Organizer Portal Protected Routes */}
          <Route
            path="/organizer/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_ADMIN']}>
                <OrganizerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/opportunities"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_ADMIN']}>
                <OrganizerOpportunities />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/create-opportunity"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_ADMIN']}>
                <CreateEditOpportunity />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/edit-opportunity/:id"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_ADMIN']}>
                <CreateEditOpportunity />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/applicants"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_ADMIN']}>
                <OrganizerApplicants />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organizer/profile"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ORGANIZER', 'ROLE_ADMIN']}>
                <OrganizerProfile />
              </ProtectedRoute>
            }
          />

          {/* Admin Portal Protected Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminUsers />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/opportunities"
            element={
              <ProtectedRoute allowedRoles={['ROLE_ADMIN']}>
                <AdminOpportunities />
              </ProtectedRoute>
            }
          />

          {/* Fallback 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
