// client/src/pages/Dashboard.jsx
import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="center">
      <div className="card">
        <h2>Dashboard</h2>
        <p>
          Welcome <strong>{user?.name || user?.email}</strong>
        </p>
        <p>
          <small>Role: {user?.role || "user"}</small>
        </p>
        <div style={{ marginTop: 16 }}>
          <button onClick={() => logout()}>Logout</button>
        </div>
      </div>
    </div>
  );
}
