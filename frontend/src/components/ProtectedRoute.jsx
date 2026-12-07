import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    const isAuthenticated = sessionStorage.getItem('adminAuthenticated') === 'true';
    const loginTime = sessionStorage.getItem('adminLoginTime');
    const currentTime = new Date().getTime();
    const sessionLimit = 60 * 60 * 1000; // 1 hour in ms

    const isExpired = loginTime && (currentTime - parseInt(loginTime)) > sessionLimit;

    if (!isAuthenticated || isExpired) {
        if (isExpired) {
            sessionStorage.removeItem('adminAuthenticated');
            sessionStorage.removeItem('adminLoginTime');
        }
        return <Navigate to="/admin/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
