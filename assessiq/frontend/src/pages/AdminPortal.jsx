import React, { useState } from 'react';
import { INITIAL_COURSES, INITIAL_TASKS, INITIAL_USERS } from '../data/mockData';

const ADMIN_NAV = [
  { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
  { id: 'users', label: 'Teachers & Students', icon: '◎' },
  { id: 'departments', label: 'Departments & Classes', icon: '◈' },
  { id: 'assignments', label: 'Assignments & Exams', icon: '▤' },
  { id: 'reports', label: 'Grading & Reports', icon: '◩' },
  { id: 'settings', label: 'Settings', icon: '⚙' },
];

export default function AdminPortal({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [collapsed, setCollapsed] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState(null);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All roles');
  const [settingsSaved, setSettingsSaved] = useState('');

  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.uid.toLowerCase().includes(search.toLowerCase());
    const matchesRole = roleFilter === 'All roles' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const toggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: u.status === 'Active' ? 'Disabled' : 'Active' } : u))
    );
  };

  return (
    <div className="sa-shell">
      {/* ElevenLabs-style Animated Sidebar */}
      <aside className={`sa-sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'space-between', padding: '0.25rem 0.4rem 1.25rem', gap: '0.35rem' }}>
            {!collapsed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', overflow: 'hidden' }}>
                <img src="/Edvora.png" alt="Edvora" style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, filter: 'brightness(0) invert(1)' }} />
                <span style={{ fontWeight: 800, fontSize: '1.05rem', whiteSpace: 'nowrap' }}>Edvora</span>
              </div>
            ) : (
              <img
                src="/Edvora.png"
                alt="Edvora"
                onClick={() => setCollapsed(false)}
                title="Expand sidebar"
                style={{ width: '34px', height: '34px', borderRadius: '8px', objectFit: 'contain', flexShrink: 0, cursor: 'pointer', filter: 'brightness(0) invert(1)' }}
              />
            )}
            {!collapsed && (
              <button
                onClick={() => setCollapsed(true)}
                title="Collapse sidebar"
                style={{ color: '#CBD5E1', fontSize: '1rem', padding: '0.25rem 0.45rem', borderRadius: '6px', background: 'rgba(255,255,255,0.08)' }}
              >
                ‹
              </button>
            )}
          </div>

          <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {ADMIN_NAV.map((item) => (
              <button
                key={item.id}
                className={`sa-nav-btn ${activeTab === item.id ? 'active' : ''}`}
                title={item.label}
                onClick={() => {
                  setActiveTab(item.id);
                  setSettingsSaved('');
                }}
              >
                <span style={{ fontSize: '1rem', width: '20px', textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
                {!collapsed && <span>{item.label}</span>}
              </button>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '0.85rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.35rem 0.4rem' }}>
            <label title="Click to upload profile picture" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.28)', display: 'grid', placeItems: 'center', fontWeight: 700, fontSize: '0.82rem', flexShrink: 0, cursor: 'pointer', overflow: 'hidden' }}>
              {avatarUrl ? <img src={avatarUrl} alt="DP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : 'UA'}
              <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) setAvatarUrl(URL.createObjectURL(f)); }} />
            </label>
            {!collapsed && (
              <div style={{ fontSize: '0.8rem', overflow: 'hidden' }}>
                <div style={{ fontWeight: 700, color: '#fff' }}>{user.name}</div>
                <div style={{ color: '#94A3B8', textOverflow: 'ellipsis', overflow: 'hidden' }}>{user.uid}</div>
              </div>
            )}
          </div>
          <button
            className="btn"
            style={{ width: '100%', background: 'var(--white)', color: 'var(--slate)', fontWeight: 700, fontSize: '0.88rem', padding: '0.55rem 0.75rem', borderRadius: '8px', justifyContent: collapsed ? 'center' : 'flex-start' }}
            onClick={onLogout}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="portal-main" style={{ flex: 1 }}>
        <header className="portal-topbar">
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            PMAS Arid Agriculture University &nbsp;/&nbsp; <strong style={{ color: 'var(--navy)' }}>Institution Admin</strong>
          </div>
          <button
            className="btn btn-blue btn-sm"
            onClick={() => alert('Downloaded all university marks in one Excel/CSV file (Edvora_all_marks.csv).')}
          >
            Download All Marks (Excel/CSV)
          </button>
        </header>

        <main key={activeTab} className="portal-content animate-fade-up">
          <div style={{ background: 'var(--navy)', color: 'var(--white)', borderRadius: '14px', padding: '1.5rem 1.75rem', marginBottom: '1.35rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em', color: '#FFFFFF', textTransform: 'uppercase' }}>
              {ADMIN_NAV.find((n) => n.id === activeTab)?.label}
            </span>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, marginTop: '0.2rem', color: '#FFFFFF' }}>
              {activeTab === 'dashboard' ? 'Institution Dashboard' : ADMIN_NAV.find((n) => n.id === activeTab)?.label}
            </h1>
          </div>
          {/* 1. DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h1 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--navy)' }}>Institution Dashboard</h1>
              <div className="grid-4">
                {[
                  { label: 'Students', val: '120' },
                  { label: 'Teachers', val: '8' },
                  { label: 'Active Classes', val: INITIAL_COURSES.length },
                  { label: 'Pending Reviews', val: '18' },
                ].map((kpi, i) => (
                  <div key={i} className="card card-hover">
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{kpi.label}</div>
                    <div style={{ fontSize: '1.85rem', fontWeight: 800, color: 'var(--navy)', marginTop: '0.25rem' }}>{kpi.val}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. TEACHERS & STUDENTS */}
          {activeTab === 'users' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1 style={{ fontSize: '1.55rem', fontWeight: 800, color: 'var(--navy)' }}>Teachers &amp; Students</h1>
                <button
                  className="btn btn-blue btn-sm"
                  onClick={() =>
                    setUsers((prev) => [
                      ...prev,
                      { id: `u${prev.length + 1}`, name: 'New Student', uid: `23-Arid-58${prev.length}`, role: 'Student', status: 'Active' },
                    ])
                  }
                >
                  + Add User
                </button>
              </div>
              <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  <input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ flex: 1, minWidth: '220px' }} />
                  <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                    <option>All roles</option>
                    <option>Student</option>
                    <option>Teacher</option>
                  </select>
                </div>
                <table className="data-table">
                  <thead><tr><th>Name</th><th>ID</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    {filteredUsers.map((u) => (
                      <tr key={u.id}>
                        <td style={{ fontWeight: 600 }}>{u.name}</td>
                        <td>{u.uid}</td>
                        <td><span className="badge badge-blue">{u.role}</span></td>
                        <td>{u.status}</td>
                        <td style={{ display: 'flex', gap: '0.45rem' }}>
                          <button className="btn btn-outline btn-sm" onClick={() => alert(`Password reset sent for ${u.uid}`)}>Reset</button>
                          <button className="btn btn-outline btn-sm" onClick={() => toggleStatus(u.id)}>
                            {u.status === 'Active' ? 'Disable' : 'Enable'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. DEPARTMENTS & CLASSES */}
          {activeTab === 'departments' && (
            <div className="card">
              <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '0.85rem' }}>Departments &amp; Classes</h1>
              <table className="data-table">
                <thead><tr><th>Code</th><th>Class Name</th><th>Students</th><th>Semester</th></tr></thead>
                <tbody>
                  {INITIAL_COURSES.map((c) => (
                    <tr key={c.id}>
                      <td><strong>{c.code}</strong></td>
                      <td>{c.name}</td>
                      <td>{c.studentsCount}</td>
                      <td>{c.semester}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 4. ASSIGNMENTS & EXAMS */}
          {activeTab === 'assignments' && (
            <div className="card">
              <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--navy)', marginBottom: '0.85rem' }}>Assignments &amp; Exams</h1>
              <table className="data-table">
                <thead><tr><th>Title</th><th>Course</th><th>Type</th><th>Submitted</th><th>Status</th></tr></thead>
                <tbody>
                  {INITIAL_TASKS.map((t) => (
                    <tr key={t.id}>
                      <td style={{ fontWeight: 600 }}>{t.title}</td>
                      <td>{t.course}</td>
                      <td>{t.type}</td>
                      <td>{t.submittedCount}/{t.totalStudents}</td>
                      <td><span className="badge badge-blue">{t.reviewStatus}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* 5. GRADING & REPORTS */}
          {activeTab === 'reports' && (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--navy)' }}>Grading &amp; Reports</h1>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Download all approved marks across departments in a single Excel/CSV file.
              </p>
              <button
                className="btn btn-blue btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => alert('Downloaded Edvora_all_marks.csv')}
              >
                Export All Marks (Excel/CSV)
              </button>
            </div>
          )}

          {/* 6. SETTINGS */}
          {activeTab === 'settings' && (
            <div className="card" style={{ maxWidth: '540px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <h1 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--navy)' }}>Institution Settings</h1>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>AI-Content Signal Threshold (%)</label>
                <input type="number" defaultValue={25} style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>OCR Low Confidence Threshold (%)</label>
                <input type="number" defaultValue={70} style={{ width: '100%' }} />
              </div>
              {settingsSaved && <div className="badge badge-blue">{settingsSaved}</div>}
              <button className="btn btn-blue btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => setSettingsSaved('Settings saved ✓')}>
                Save Settings
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
