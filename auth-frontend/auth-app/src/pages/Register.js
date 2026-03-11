import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../utils/api';
import './AuthPage.css';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', age: '', email: '', password: '' });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });
    try {
      const res = await registerUser({ ...form, age: Number(form.age) });
      setStatus({ type: 'success', msg: res.data.message || 'Registered successfully!' });
      setTimeout(() => navigate('/login'), 1500);
    } catch (err) {
      const msg = err.response?.data?.msg || err.response?.data?.error || 'Registration failed';
      setStatus({ type: 'error', msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="grid-overlay" />
      </div>

      <div className="auth-card" style={{ animationDelay: '0ms' }}>
        <div className="auth-header">
          <div className="auth-badge">New Account</div>
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join AuthVault — all your users, one place</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="field-row">
            <div className="field-group">
              <label className="field-label">Full Name</label>
              <input
                className="field-input"
                name="name"
                type="text"
                placeholder="John Doe"
                value={form.name}
                onChange={handleChange}
                required
                autoFocus
              />
            </div>
            <div className="field-group" style={{ maxWidth: '120px' }}>
              <label className="field-label">Age</label>
              <input
                className="field-input"
                name="age"
                type="number"
                placeholder="25"
                value={form.age}
                onChange={handleChange}
                required
                min="1"
              />
            </div>
          </div>

          <div className="field-group">
            <label className="field-label">Email Address</label>
            <input
              className="field-input"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="field-group">
            <label className="field-label">Password</label>
            <input
              className="field-input"
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          {status.msg && (
            <div className={`alert alert-${status.type}`}>
              <span className="alert-icon">{status.type === 'success' ? '✓' : '✕'}</span>
              {status.msg}
            </div>
          )}

          <button className="btn-submit" type="submit" disabled={loading}>
            {loading ? <span className="spinner" /> : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account?{' '}
          <Link to="/login" className="auth-link">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
