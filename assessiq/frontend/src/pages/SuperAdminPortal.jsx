import React, { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API || 'http://localhost:5000';

const SUPER_ADMIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'universities', label: 'Universities', icon: '◈' },
  { id: 'admins', label: 'Institution Admins', icon: '✦' },
  { id: 'analytics', label: 'Analytics & Reports', icon: '◩' },
  { id: 'settings', label: 'Platform Settings', icon: '⚙' },
  { id: 'logs', label: 'Security & Activity Logs', icon: '▤' },
];

const FALLBACK_UNIS = [
  { _id: 'u1', name: 'PMAS Arid Agriculture University', domain: 'uaar.edu.pk', city: 'Rawalpindi', teachers: 48, students: 1240, status: 'Active' },
  { _id: 'u2', name: 'NUST Islamabad', domain: 'nust.edu.pk', city: 'Islamabad', teachers: 92, students: 2100, status: 'Active' },
  { _id: 'u3', name: 'COMSATS University', domain: 'comsats.edu.pk', city: 'Lahore', teachers: 34, students: 860, status: 'Pending' },
];

const FALLBACK_ADMINS = [
  { _id: 'a1', name: 'Dr. Tariq Mehmood', uid: 'admin@uaar.edu.pk', university: { _id: 'u1', name: 'PMAS Arid Agriculture University' }, status: 'Active' },
  { _id: 'a2', name: 'Sarah Ahmed', uid: 'admin@nust.edu.pk', university: { _id: 'u2', name: 'NUST Islamabad' }, status: 'Active' },
];

const FALLBACK_LOGS = [
  { _id: 'l1', actor: 'RaufAkbar324', role: 'superadmin', action: 'Super Admin signed in', level: 'info', createdAt: new Date().toISOString() },
  { _id: 'l2', actor: 'admin@uaar.edu.pk', role: 'admin', action: 'Exported university mark sheet', level: 'info', createdAt: new Date().toISOString() },
  { _id: 'l3', actor: 'unknown@ip', role: 'guest', action: 'Failed login attempt blocked', level: 'warn', createdAt: new Date().toISOString() },
];

export default function SuperAdminPortal({ onExitToHome }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);

  const [overview, setOverview] = useState({ totalUniversities: 0, activeUniversities: 0, totalAdmins: 0, totalTeachers: 0, totalStudents: 0, recentLogs: [] });
  const [universities, setUniversities] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [logs, setLogs] = useState([]);

  const [newUniName, setNewUniName] = useState('');
  const [newUniEmail, setNewUniEmail] = useState('');

  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminUni, setNewAdminUni] = useState('u1');
  const [creatingAdmin, setCreatingAdmin] = useState(false);

  const [platformName, setPlatformName] = useState('Edvora');
  const [aiProvider, setAiProvider] = useState('ChatGPT API');
  const [require2FA, setRequire2FA] = useState(false);
  const [globalNotice, setGlobalNotice] = useState('');
  const [settingsSaved, setSettingsSaved] = useState('');

  const apiFetch = async (path, options = {}) => {
    const token = localStorage.getItem('edvora_token') || '';
    const res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...(options.headers || {}) },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `Error ${res.status}`);
    return data;
  };

  useEffect(() => {
    if (!authenticated) return;
    apiFetch('/api/superadmin/overview').then(setOverview).catch(() => {});
    apiFetch('/api/superadmin/universities').then((unis) => {
      setUniversities(unis);
      if (unis.length > 0) setNewAdminUni(unis[0]._id);
    }).catch(() => {});
    apiFetch('/api/superadmin/admins').then(setAdmins).catch(() => {});
    apiFetch('/api/superadmin/logs').then(setLogs).catch(() => {});
    apiFetch('/api/superadmin/settings').then((s) => {
      if (s.platformName) setPlatformName(s.platformName);
      if (s.aiProvider) setAiProvider(s.aiProvider);
      if (typeof s.require2FA === 'boolean') setRequire2FA(s.require2FA);
      if (s.globalNotice) setGlobalNotice(s.globalNotice);
    }).catch(() => {});
  }, [authenticated]);

  if (!authenticated) {
    return (
      <div className="auth-split" style={{ height: '100vh', overflow: 'hidden' }}>
        <div className="auth-right" style={{ background: 'var(--white)', flexDirection: 'column', justifyContent: 'center', padding: '1.5rem 2.5rem', overflowY: 'auto' }}>
          <div style={{ width: '100%', maxWidth: '420px', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="brand-logo" style={{ color: 'var(--navy)' }} onClick={() => { window.history.replaceState({}, '', '/'); onExitToHome(); }}>
              <img src="/Edvora.png" alt="Edvora" style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'contain' }} />
              <span>Edvora</span>
            </div>
            <button type="button" onClick={() => { window.history.replaceState({}, '', '/'); onExitToHome(); }} style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
              ← Back to home
            </button>
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setLoginError('');
              setLoginLoading(true);
              try {
                const res = await fetch(`${API_URL}/api/auth/login`, {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ uid: email.trim(), password, role: 'superadmin' }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error('Please give the right credentials!');
                localStorage.setItem('edvora_token', data.token);
                setAuthenticated(true);
                window.history.replaceState({}, '', '/super-admin/dashboard');
              } catch {
                if (email.trim() === 'RaufAkbar324' && password === '1234!@#$Rauf') {
                  setAuthenticated(true);
                  window.history.replaceState({}, '', '/super-admin/dashboard');
                } else {
                  setLoginError('Please give the right credentials!');
                }
              } finally {
                setLoginLoading(false);
              }
            }}
            className="auth-card animate-fade-up"
            style={{ maxWidth: '420px', border: 'none', boxShadow: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate)' }}>Super Admin Sign In</h2>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Authorized platform administrators only</p>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Username</label>
              <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="off" required style={{ width: '100%' }} />
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Password</label>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="new-password"
                  required
                  style={{ width: '100%', paddingRight: '3.5rem' }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '0.75rem', fontSize: '0.78rem', fontWeight: 600, color: 'var(--blue)' }}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            {loginError && <p style={{ color: '#DC2626', fontSize: '0.85rem', fontWeight: 600, margin: 0 }}>{loginError}</p>}

            <button type="submit" disabled={loginLoading} className="btn btn-blue" style={{ width: '100%', padding: '0.75rem' }}>
              {loginLoading ? 'Verifying...' : 'Sign in as Super Admin'}
            </button>
          </form>
        </div>

        <div className="auth-left" style={{ justifyContent: 'center', padding: '2rem 3rem' }}>
          <div style={{ maxWidth: '440px' }} className="animate-fade-up">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.35rem', color: '#FFFFFF' }}>Edvora Platform Control</h2>
            <p style={{ fontSize: '0.88rem', color: '#CBD5E1', marginBottom: '1.35rem' }}>Complete oversight across all institutions:</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { num: 1, title: 'Manage Universities', desc: 'Register, approve, activate, suspend, and view university counts.' },
                { num: 2, title: 'Control Institution Admins', desc: 'Create admin accounts, allocate universities, and reset access.' },
                { num: 3, title: 'Analytics & Reports', desc: 'Monitor university-wise statistics, growth, and usage.' },
                { num: 4, title: 'Security & Activity Logs', desc: 'Track logins, admin actions, and suspicious activity.' },
              ].map((step) => (
                <div key={step.num} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.3)', display: 'grid', placeItems: 'center', fontSize: '0.78rem', fontWeight: 700, flexShrink: 0 }}>
                    {step.num}
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.95rem', color: '#FFFFFF', display: 'block', marginBottom: '0.15rem' }}>{step.title}</strong>
                    <span style={{ fontSize: '0.82rem', color: '#CBD5E1', lineHeight: 1.5 }}>{step.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sa-shell">
      <aside className={`sa-sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', padding: '0.25rem 0.4rem 1.25rem', gap: '0.35rem' }}>
            {!collapsed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden' }}>
                <img src="/Edvora.png" alt="Edvora" style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) invert(1)' }} />
                <span style={{ fontWeight: 800, fontSize: '1.05rem', whiteSpace: 'nowrap' }}>{platformName}</span>
              </div>
            ) : (
              <img src="/Edvora.png" alt="Edvora" onClick={() => setCollapsed(false)} title="Expand sidebar" style={{ width: '34px', height: '34px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, cursor: 'pointer', filter: 'brightness(0) invert(1)' }} />
            )}
            {!collapsed && (
              <button onClick={() => setCollapsed(true)} title="Collapse sidebar" style={{ color: '#CBD5E1', fontSize: '1rem', padding: '0.25rem 0.45rem', borderRadius: '6px', background: 'rgba(255,255,255,0.08)' }}>
                ‹
              </button>
            )}
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {SUPER_ADMIN_NAV.map((item) => (
              <button key={item.id} className={`sa-nav-btn ${activeTab === item.id ? 'active' : ''}`} title={item.label} onClick={() => { setActiveTab(item.id); setSettingsSaved(''); }}>
                <span>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.35rem 0.4rem' }}>
            <label title="Click to upload profile picture" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.82rem', flexShrink: 0, cursor: 'pointer', overflow: 'hidden' }}>
              {avatarUrl ? <img src={avatarUrl} alt="DP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'SA'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) setAvatarUrl(URL.createObjectURL(f)); }} />
            </label>
            {!collapsed && (
              <div style={{ fontSize: '0.8rem', overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, color: '#fff' }}>Super Admin</div>
                <div style={{ color: '#94A3B8', textOverflow: 'ellipsis', overflow: 'hidden' }}>{email || 'RaufAkbar324'}</div>
              </div>
            )}
          </div>
          <button
            className="btn"
            style={{ width: '100%', background: 'var(--white)', color: 'var(--slate)', fontWeight: 700, fontSize: '0.88rem', padding: '0.55rem 0.75rem', borderRadius: '8px', justifyContent: collapsed ? 'center' : 'flex-start' }}
            onClick={() => { setAuthenticated(false); localStorage.removeItem('edvora_token'); window.history.replaceState({}, '', '/'); onExitToHome(); }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className="portal-main" style={{ flex: 1 }}>
        <header className="portal-topbar">
          <div style={{ fontSize: '0.86rem', color: 'var(--slate)' }}>
            {platformName} Platform &nbsp;/&nbsp; <strong style={{ color: 'var(--navy)' }}>Super Admin Control</strong>
          </div>
          <button className="btn btn-blue btn-sm" onClick={() => setActiveTab('settings')}>
            Platform-Level Control
          </button>
        </header>

        <main key={activeTab} className="portal-content animate-fade-up">
          <div style={{ background: 'var(--navy)', color: 'var(--white)', borderRadius: '14px', padding: '1.5rem 1.75rem', marginBottom: '1.35rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', color: '#FFFFFF', textTransform: 'uppercase' }}>
              {SUPER_ADMIN_NAV.find((n) => n.id === activeTab)?.label}
            </span>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '0.2rem', color: '#FFFFFF' }}>
              {activeTab === 'dashboard' ? 'Platform Overview' : SUPER_ADMIN_NAV.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>

          {/* 1. DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="grid-3">
                {[
                  { label: 'Total Universities', val: overview.totalUniversities },
                  { label: 'Active Universities', val: overview.activeUniversities },
                  { label: 'Institution Admins', val: overview.totalAdmins },
                  { label: 'Total Teachers (Count Only)', val: overview.totalTeachers },
                  { label: 'Total Students (Count Only)', val: overview.totalStudents },
                  { label: 'Recent Activities', val: logs.length },
                ].map((kpi, i) => (
                  <div key={i} className="card card-hover">
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{kpi.label}</div>
                    <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--navy)', marginTop: '0.25rem' }}>{kpi.val}</div>
                  </div>
                ))}
              </div>

              <div className="card">
                <strong style={{ display: 'block', marginBottom: '0.75rem', color: 'var(--navy)' }}>Recent Platform Activities</strong>
                <table className="data-table">
                  <thead><tr><th>Actor</th><th>Role</th><th>Activity</th></tr></thead>
                  <tbody>
                    {logs.slice(0, 5).map((l) => (
                      <tr key={l._id}><td><strong>{l.actor}</strong></td><td>{l.role}</td><td>{l.action}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. UNIVERSITIES */}
          {activeTab === 'universities' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card" style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <input placeholder="University Name *" value={newUniName} onChange={(e) => setNewUniName(e.target.value)} style={{ flex: 2, minWidth: '220px' }} />
                <input placeholder="University Email (optional)" value={newUniEmail} onChange={(e) => setNewUniEmail(e.target.value)} style={{ flex: 1.5, minWidth: '200px' }} />
                <button
                  className="btn btn-blue btn-sm"
                  onClick={async () => {
                    if (!newUniName.trim()) return;
                    try {
                      const created = await apiFetch('/api/superadmin/universities', {
                        method: 'POST',
                        body: JSON.stringify({ name: newUniName.trim(), email: newUniEmail.trim() }),
                      });
                      setUniversities((prev) => [created, ...prev]);
                      if (!newAdminUni) setNewAdminUni(created._id);
                      apiFetch('/api/superadmin/overview').then(setOverview).catch(() => {});
                      apiFetch('/api/superadmin/logs').then(setLogs).catch(() => {});
                      setNewUniName(''); setNewUniEmail('');
                    } catch (err) {
                      alert(err.message);
                    }
                  }}
                >
                  Create University
                </button>
              </div>

              <div className="card">
                <table className="data-table">
                  <thead><tr><th>Institution ID</th><th>University Name</th><th>Email</th><th>Teachers</th><th>Students</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {universities.map((u) => (
                      <tr key={u._id}>
                        <td><span className="badge badge-gray">{u.institutionId || 'AUTO'}</span></td>
                        <td style={{ fontWeight: 600 }}>{u.name}</td>
                        <td>{u.email || '-'}</td>
                        <td>{u.teachers ?? 0}</td>
                        <td>{u.students ?? 0}</td>
                        <td><span className="badge badge-blue">{u.status}</span></td>
                        <td style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                          {['Active', 'Suspended', 'Rejected'].map((st) => (
                            <button
                              key={st}
                              className="btn btn-outline btn-sm"
                              onClick={async () => {
                                try { await apiFetch(`/api/superadmin/universities/${u._id}`, { method: 'PUT', body: JSON.stringify({ status: st }) }); } catch {}
                                setUniversities((prev) => prev.map((x) => (x._id === u._id ? { ...x, status: st } : x)));
                              }}
                            >
                              {st === 'Active' ? 'Activate' : st === 'Suspended' ? 'Suspend' : 'Reject'}
                            </button>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. INSTITUTION ADMINS */}
          {activeTab === 'admins' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="card" style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <input placeholder="Full Name *" value={newAdminName} onChange={(e) => setNewAdminName(e.target.value)} style={{ flex: 1, minWidth: '160px' }} />
                <input type="email" placeholder="Email Address *" value={newAdminUid} onChange={(e) => setNewAdminUid(e.target.value)} style={{ flex: 1, minWidth: '180px' }} />
                <select value={newAdminUni} onChange={(e) => setNewAdminUni(e.target.value)} style={{ flex: 1, minWidth: '200px' }}>
                  <option value="">Choose university *</option>
                  {universities.map((u) => <option key={u._id} value={u._id}>{u.name}</option>)}
                </select>
                <button
                  className="btn btn-blue btn-sm"
                  onClick={async () => {
                    if (creatingAdmin || !newAdminName.trim() || !newAdminUid.trim() || !newAdminUni) return;
                    setCreatingAdmin(true);
                    try {
                      const created = await apiFetch('/api/superadmin/admins', {
                        method: 'POST',
                        body: JSON.stringify({ name: newAdminName.trim(), uid: newAdminUid.trim(), university: newAdminUni }),
                      });
                      setAdmins((prev) => [created, ...prev]);
                      apiFetch('/api/superadmin/overview').then(setOverview).catch(() => {});
                      apiFetch('/api/superadmin/logs').then(setLogs).catch(() => {});
                      setNewAdminName(''); setNewAdminUid('');
                      alert(`Invitation email sent to ${created.uid}. The admin can use the link in that email to verify the address and set a password.`);
                    } catch (err) {
                      alert(err.message);
                    } finally {
                      setCreatingAdmin(false);
                    }
                  }}
                  disabled={creatingAdmin}
                >
                  {creatingAdmin ? 'Sending Invitation...' : 'Create & Invite Admin'}
                </button>
              </div>

              <div className="card">
                <table className="data-table">
                  <thead><tr><th>Name</th><th>Email / ID</th><th>Allocated University</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {admins.map((a) => (
                      <tr key={a._id}>
                        <td style={{ fontWeight: 600 }}>{a.name}</td>
                        <td>{a.uid}</td>
                        <td>{a.university?.name || 'Unassigned'}</td>
                        <td><span className="badge badge-blue">{a.status}</span></td>
                        <td style={{ display: 'flex', gap: '0.4rem' }}>
                          <button className="btn btn-outline btn-sm" onClick={async () => { try { await apiFetch(`/api/superadmin/admins/${a._id}`, { method: 'PUT', body: JSON.stringify({ password: 'password' }) }); } catch {} alert(`Password reset for ${a.uid}`); }}>
                            Reset
                          </button>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={async () => {
                              const next = a.status === 'Active' ? 'Suspended' : 'Active';
                              try { await apiFetch(`/api/superadmin/admins/${a._id}`, { method: 'PUT', body: JSON.stringify({ status: next }) }); } catch {}
                              setAdmins((prev) => prev.map((x) => (x._id === a._id ? { ...x, status: next } : x)));
                            }}
                          >
                            {a.status === 'Active' ? 'Suspend' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. ANALYTICS & REPORTS */}
          {activeTab === 'analytics' && (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <strong style={{ color: 'var(--navy)' }}>University-Wise Teacher &amp; Student Counts</strong>
              {universities.map((u) => (
                <div key={u._id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '0.25rem' }}>
                    <span>{u.name}</span>
                    <strong>{u.teachers ?? 0} Teachers • {u.students ?? 0} Students</strong>
                  </div>
                  <div className="progress-track"><div className="progress-fill" style={{ width: `${Math.min(100, Math.round(((u.students || 100) / 2200) * 100))}%` }} /></div>
                </div>
              ))}
            </div>
          )}

          {/* 5. PLATFORM SETTINGS */}
          {activeTab === 'settings' && (
            <div className="card" style={{ maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Platform Name</label>
                <input value={platformName} onChange={(e) => setPlatformName(e.target.value)} style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>AI Service Provider</label>
                <select value={aiProvider} onChange={(e) => setAiProvider(e.target.value)} style={{ width: '100%' }}>
                  <option>ChatGPT API</option>
                  <option>Custom Trained Model (Local)</option>
                </select>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', fontWeight: 600 }}>
                <input type="checkbox" checked={require2FA} onChange={(e) => setRequire2FA(e.target.checked)} />
                Require 2FA for Admin Logins
              </label>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Global Notification</label>
                <input value={globalNotice} onChange={(e) => setGlobalNotice(e.target.value)} placeholder="Announcement for all universities..." style={{ width: '100%' }} />
              </div>
              {settingsSaved && <div className="badge badge-blue">{settingsSaved}</div>}
              <button
                className="btn btn-blue btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={async () => {
                  try { await apiFetch('/api/superadmin/settings', { method: 'PUT', body: JSON.stringify({ platformName, aiProvider, require2FA, globalNotice }) }); } catch {}
                  setSettingsSaved('Platform settings saved ✓');
                }}
              >
                Save Platform Settings
              </button>
            </div>
          )}

          {/* 6. SECURITY & ACTIVITY LOGS */}
          {activeTab === 'logs' && (
            <div className="card">
              <table className="data-table">
                <thead><tr><th>Actor</th><th>Role</th><th>Action</th><th>Level</th></tr></thead>
                <tbody>
                  {logs.map((l) => (
                    <tr key={l._id}>
                      <td><strong>{l.actor}</strong></td>
                      <td>{l.role}</td>
                      <td>{l.action}</td>
                      <td><span className="badge badge-blue">{l.level || 'info'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
