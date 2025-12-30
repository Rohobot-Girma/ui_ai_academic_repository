import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { User } from '../types';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: 'Student' | 'Faculty' | 'Admin';
  allowedRoles?: ('Student' | 'Faculty' | 'Admin')[];
}

export const ProtectedRoute = ({ children, requiredRole, allowedRoles }: ProtectedRouteProps) => {
  const storedUser = localStorage.getItem('user');
  
  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  const user: User = JSON.parse(storedUser);

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

