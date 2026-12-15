import React from 'react';
import { NAV_GROUPS } from './SiteHeader';

export default function SiteFooter({ onNavigatePage, onNavigateAuth }) {
  return (
    <footer style={{ background: 'var(--border)', color: 'var(--slate)', padding: '4rem 1.5rem 2.25rem', borderTop: '1px solid #CBD5E1' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: '2.25rem', marginBottom: '3rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', color: 'var(--navy)', fontWeight: 800, fontSize: '1.3rem', marginBottom: '0.85rem' }}>
            <img src="/Edvora.png" alt="Edvora" style={{ width: '48px', height: '48px', borderRadius: '10px', objectFit: 'contain' }} />
            Edvora
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', maxWidth: '280px', lineHeight: 1.6 }}>
            AI-Assisted Hybrid Assessment &amp; Integrity Platform. Built for schools, universities, teachers, and students.
          </p>
        </div>

        {NAV_GROUPS.map((group) => (
          <div key={group.id}>
            <strong style={{ color: 'var(--navy)', fontSize: '0.95rem', fontWeight: 700, display: 'block', marginBottom: '0.9rem' }}>
              {group.label}
            </strong>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigatePage(item.id)}
                  style={{ textAlign: 'left', color: 'var(--slate)', fontSize: '0.9rem', fontWeight: 500 }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto', paddingTop: '1.75rem', borderTop: '1px solid #CBD5E1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        <span>© 2026 Edvora — PMAS Arid Agriculture University, Rawalpindi</span>
        <div style={{ display: 'flex', gap: '1.25rem', fontWeight: 600 }}>
          <button style={{ color: 'var(--navy)', fontSize: '0.9rem' }} onClick={() => onNavigateAuth('login', 'Student')}>Student Login</button>
          <button style={{ color: 'var(--navy)', fontSize: '0.9rem' }} onClick={() => onNavigateAuth('login', 'Teacher')}>Teacher Login</button>
          <button style={{ color: 'var(--navy)', fontSize: '0.9rem' }} onClick={() => onNavigateAuth('login', 'Admin')}>University Admin</button>
        </div>
      </div>
    </footer>
  );
}
