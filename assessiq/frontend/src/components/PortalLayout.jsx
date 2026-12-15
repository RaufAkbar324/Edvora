import React from 'react';

export default function PortalLayout({ user, navItems, activeTab, onSelectTab, onLogout, children }) {
  return (
    <div className="portal-shell">
      {/* Sidebar */}
      <aside className="portal-sidebar">
        <div>
          <div className="sidebar-brand">
            <span>Edvora</span>
          </div>
          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`sidebar-link ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => onSelectTab(item.id)}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: '0.85rem' }}>
          <div style={{ padding: '0 0.75rem 0.65rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)' }}>
            <div style={{ fontWeight: 700, color: '#fff' }}>{user.name}</div>
            <div>{user.uid} • {user.role}</div>
          </div>
          <button
            className="sidebar-link"
            style={{ width: '100%', color: '#fecaca' }}
            onClick={onLogout}
          >
            Log out
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="portal-main">
        <header className="portal-topbar">
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>
            Edvora &nbsp;/&nbsp; <strong style={{ color: 'var(--text-main)' }}>{user.role} Portal</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span className="badge badge-green">{user.role}</span>
            <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{user.uid}</span>
          </div>
        </header>
        <main className="portal-content">{children}</main>
      </div>
    </div>
  );
}
