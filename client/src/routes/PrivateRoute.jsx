// client/src/routes/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function PrivateRoute({ children }) {
  const { user, checkingAuth } = useAuth();

  // while auth status is being checked, don't redirect - you can show a spinner
  if (checkingAuth)
    return (
      <div className="center">
        <div className="card">Checking authentication...</div>
      </div>
    );

  return user ? children : <Navigate to="/" replace />;
}
