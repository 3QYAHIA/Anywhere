import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';

interface RequireAuthProps {
  children: React.ReactNode;
}

const RequireAuth = ({ children }: RequireAuthProps) => {
  const isAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);

  if (!isAuthenticated) {
    return null; // This will be handled by routing logic
  }

  return <>{children}</>;
};

export default RequireAuth;
