import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { AUTHORIZED_CREATOR_EMAIL, ROLE_CREATOR } from './AdminConstants';


const ProtectedRoute = ({ children }) => {
  const { email, roles, loading } = useSelector((state) => state.user);
  const hasToken = !!localStorage.getItem("auth");

  if (loading || (hasToken && !email)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const isAuthorized =
    email === AUTHORIZED_CREATOR_EMAIL &&
    roles.some(role => role.rolename === ROLE_CREATOR);

  if (!isAuthorized) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
