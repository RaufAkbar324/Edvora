import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API || 'http://localhost:5000';

export default function AdminSetPassword({ onGoToAdminLogin }) {
  const params = new URLSearchParams(window.location.search);
  const token = params.get('token') || '';
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/set-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to set password');
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem' }}>
      <div className="card animate-fade-up" style={{ width: '100%', maxWidth: '430px', padding: '2.25rem', borderRadius: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
          <img src="/Edvora.png" alt="Edvora" style={{ width: '34px', height: '34px', borderRadius: '8px', objectFit: 'contain' }} />
          <strong style={{ fontSize: '1.2rem', color: 'var(--navy)' }}>Edvora</strong>
        </div>

        {done ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <span className="badge badge-blue" style={{ alignSelf: 'flex-start' }}>Account Activated ✓</span>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--slate)' }}>Password Set Successfully</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Your Institution Admin account is now active. You can log in at <code>/admin/login</code>.
            </p>
            <button className="btn btn-blue" onClick={onGoToAdminLogin}>
              Go to Admin Login
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--slate)' }}>Set Your Password</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Create a password to activate your Institution Admin account.</p>
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>New Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%' }} />
            </div>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Confirm Password</label>
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required style={{ width: '100%' }} />
            </div>
            {error && <p style={{ color: '#DC2626', fontSize: '0.85rem', fontWeight: 600, margin: 0 }}>{error}</p>}
            <button type="submit" disabled={loading} className="btn btn-blue" style={{ width: '100%', padding: '0.75rem' }}>
              {loading ? 'Activating...' : 'Set Password & Activate Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
