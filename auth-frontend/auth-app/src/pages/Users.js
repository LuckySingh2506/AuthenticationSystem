import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchAllUsers } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import './Users.css';

const avatarColor = (name = '') => {
  const colors = ['#7c6af7','#a78bfa','#4ade80','#fbbf24','#f87171','#60a5fa','#f472b6','#34d399'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
};

const UserCard = ({ user, index }) => {
  const initials = user.name
    ? user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : '?';
  const color = avatarColor(user.name);

  const formatDate = (d) => {
    if (!d) return 'N/A';
    return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="user-card" style={{ animationDelay: `${index * 60}ms` }}>
      <div className="user-avatar" style={{ background: color }}>
        {initials}
      </div>
      <div className="user-info">
        <div className="user-name">{user.name || 'Unknown'}</div>
        <div className="user-email">{user.email}</div>
      </div>
      <div className="user-meta">
        <div className="meta-item">
          <span className="meta-label">Age</span>
          <span className="meta-value">{user.age ?? '—'}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Joined</span>
          <span className="meta-value">{formatDate(user.createdAt)}</span>
        </div>
      </div>
      <div className="user-id">
        <span className="meta-label">ID</span>
        <code className="id-code">{user._id?.slice(-8) || '—'}</code>
      </div>
    </div>
  );
};

const Users = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchAllUsers(token);
        setUsers(res.data.response || []);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          logout();
          navigate('/login');
        } else {
          setError(err.response?.data?.error || 'Failed to load users');
        }
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token, logout, navigate]);

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="users-page">
      <div className="users-header">
        <div>
          <div className="users-eyebrow">Protected Route</div>
          <h1 className="users-title">All Users</h1>
          <p className="users-subtitle">
            {loading ? 'Loading...' : `${users.length} registered user${users.length !== 1 ? 's' : ''}`}
          </p>
        </div>
        <div className="header-right">
          <div className="token-badge">
            <span className="token-dot" />
            JWT Authenticated
          </div>
        </div>
      </div>

      {!loading && !error && users.length > 0 && (
        <div className="search-bar">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>✕</button>
          )}
        </div>
      )}

      {loading && (
        <div className="users-loading">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 100}ms` }} />
          ))}
        </div>
      )}

      {error && (
        <div className="users-error">
          <div className="error-icon">⚠</div>
          <div>
            <div className="error-title">Failed to load users</div>
            <div className="error-msg">{error}</div>
          </div>
          <button className="btn-retry" onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <div className="users-empty">
              <div className="empty-icon">◎</div>
              <div className="empty-title">{search ? 'No results found' : 'No users yet'}</div>
              <p className="empty-msg">{search ? `No users match "${search}"` : 'Register some users to see them here'}</p>
            </div>
          ) : (
            <div className="users-grid">
              {filtered.map((user, i) => (
                <UserCard key={user._id || i} user={user} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Users;
