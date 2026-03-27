import React, { useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute = React.memo(({ children }: ProtectedRouteProps) => {
  const { isAuthenticated, isLoading } = useAuth();

  const loadingElement = useMemo(() => (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
    </div>
  ), []);

  const redirectElement = useMemo(() => (
    <Navigate to="/login" replace />
  ), []);

  if (isLoading) {
    return loadingElement;
  }

  if (!isAuthenticated) {
    return redirectElement;
  }

  return <>{children}</>;
});

ProtectedRoute.displayName = 'ProtectedRoute';
