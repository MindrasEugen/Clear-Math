import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import AuthLayout from './components/AuthLayout';
import DashboardPage from './pages/DashboardPage';
import WorkspacePage from './pages/WorkspacePage';
import ReviewPage from './pages/ReviewPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ResetPasswordPage from './pages/ResetPasswordPage';

/**
 * Applicazione principale ClearMath
 * Gestisce routing e contesto globale
 */
function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <Router>
          <Routes>
            <Route path="/" element={
              <Layout>
                <DashboardPage />
              </Layout>
            } />
            <Route path="/dashboard" element={
              <Layout>
                <DashboardPage />
              </Layout>
            } />
            <Route path="/workspace" element={
              <Layout>
                <WorkspacePage />
              </Layout>
            } />
            <Route path="/review" element={
              <Layout>
                <ReviewPage />
              </Layout>
            } />
            <Route path="/login" element={
              <AuthLayout>
                <LoginPage />
              </AuthLayout>
            } />
            <Route path="/signup" element={
              <AuthLayout>
                <SignupPage />
              </AuthLayout>
            } />
            <Route path="/reset-password" element={
              <AuthLayout>
                <ResetPasswordPage />
              </AuthLayout>
            } />
            {/* Fallback per route sconosciute */}
            <Route path="*" element={
              <Layout>
                <DashboardPage />
              </Layout>
            } />
          </Routes>
        </Router>
      </AppProvider>
    </AuthProvider>
  );
}

export default App;
