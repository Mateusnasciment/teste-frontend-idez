import { useMemo } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@shared/lib/queryClient';
import { PrivacyProvider } from '@shared/contexts/PrivacyContext';
import { AuthProvider } from './contexts/AuthContext';
import { LoginPage } from '@modules/auth/pages/LoginPage';
import { RegisterPage } from '@modules/auth/pages/RegisterPage';
import { ProtectedRoute } from '@modules/auth/components/ProtectedRoute';
import { Dashboard } from '@modules/dashboard/components/Dashboard';

export default function App() {
  const browserRouterFuture = useMemo(() => ({
    v7_startTransition: true,
    v7_relativeSplatPath: true,
  }), []);

  const routes = useMemo(() => (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/registro" element={<RegisterPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  ), []);

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <PrivacyProvider>
          <BrowserRouter future={browserRouterFuture}>
            <div className="min-h-screen bg-background">
              {routes}
            </div>
          </BrowserRouter>
        </PrivacyProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
