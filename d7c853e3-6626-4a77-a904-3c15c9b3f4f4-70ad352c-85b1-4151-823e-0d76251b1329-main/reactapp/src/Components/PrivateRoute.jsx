import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

function PrivateRoute({ allowedRoles }) { 
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");
    let user = null;

    if (userString) {
        try {
            user = JSON.parse(userString);
        } catch (e) {
            console.error("Failed to parse user data from localStorage:", e);
            localStorage.removeItem("user");
            localStorage.removeItem("token"); 
            alert("Invalid user data. Please log in again.");
            return <Navigate to="/login" replace />;
        }
    }

    if (!token) {
        alert("Please log in to access this page.");
        localStorage.clear();
        return <Navigate to='/login' replace />;
    }

    if (allowedRoles && user && !allowedRoles.includes(user.role)) {
        alert("You are not authorized to access this page.");
        localStorage.clear();
        return <Navigate to='/login' replace />; 
    }

    return <Outlet />;
}

export default PrivateRoute;