import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="home-page">
      <div className="home-bg">
        <div className="home-orb o1" />
        <div className="home-orb o2" />
        <div className="home-orb o3" />
        <div className="grid-overlay" />
      </div>

      <main className="home-hero">
        <div className="hero-eyebrow">
          <span className="dot-live" />
          JWT · Express · MongoDB
        </div>

        <h1 className="hero-title">
          Manage Users
          <br />
          <span className="hero-accent">Seamlessly</span>
        </h1>

        <p className="hero-desc">
          A full-stack authentication system. Register accounts,
          sign in securely with JWT tokens, and explore user data
          through a protected API.
        </p>

        <div className="hero-actions">
          {isAuthenticated ? (
            <Link to="/users" className="btn-primary">View All Users →</Link>
          ) : (
            <>
              <Link to="/register" className="btn-primary">Get Started</Link>
              <Link to="/login" className="btn-ghost">Sign In</Link>
            </>
          )}
        </div>

        <div className="hero-stats">
          {[
            { label: 'Authentication', value: 'JWT' },
            { label: 'Token Expiry', value: '1 Hour' },
            { label: 'Protection', value: 'Middleware' },
          ].map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-value">{s.value}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </main>

      <div className="api-panel">
        <div className="api-panel-header">
          <span className="api-title">API Endpoints</span>
          <span className="api-version">v1.0</span>
        </div>
        {[
          { method: 'POST', path: '/auth/signin', desc: 'Register new user', color: '#4ade80' },
          { method: 'POST', path: '/auth/login', desc: 'Login & get JWT', color: '#60a5fa' },
          { method: 'GET', path: '/users', desc: 'Fetch all users (protected)', color: '#fbbf24', locked: true },
        ].map((ep) => (
          <div key={ep.path} className="endpoint-row">
            <span className="ep-method" style={{ color: ep.color, borderColor: ep.color + '30', background: ep.color + '10' }}>
              {ep.method}
            </span>
            <code className="ep-path">{ep.path}</code>
            <span className="ep-desc">{ep.desc}</span>
            {ep.locked && <span className="ep-lock">🔒</span>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
