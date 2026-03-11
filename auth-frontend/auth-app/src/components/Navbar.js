import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = () => {
    setLoggingOut(true);
    setTimeout(() => { logout(); navigate('/login'); }, 400);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-icon">⬡</span>
          <span className="brand-name">AuthVault</span>
        </Link>

        <div className="nav-links">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
                Login
              </Link>
              <Link to="/register" className={`nav-link nav-cta ${isActive('/register') ? 'active' : ''}`}>
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/users" className={`nav-link ${isActive('/users') ? 'active' : ''}`}>
                Users
              </Link>
              <button
                onClick={handleLogout}
                className={`nav-link nav-logout ${loggingOut ? 'fading' : ''}`}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
