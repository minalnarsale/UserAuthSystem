// client/src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/dashboard">UserAuthSystem</Link>
      </div>
      <div className="nav-right">
        {user ? (
          <span>Hi, {user.name || user.email}</span>
        ) : (
          <Link to="/">Login</Link>
        )}
      </div>
    </nav>
  );
}
