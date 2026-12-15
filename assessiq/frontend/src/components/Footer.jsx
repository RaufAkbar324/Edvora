import React from 'react';
import { FOOTER_COLUMNS } from '../data/siteData.js';
import { GiantFooterWordmark } from './Icons.jsx';

export default function Footer({ navigate, dark = false }) {
  return (
    <footer className="codio-footer">
      <div className="container">
        <div className="footer-cols">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading}>
              <div className="footer-col-title">{col.heading}</div>
              <div className="footer-col-links">
                {col.links.map((lk) => (
                  <button
                    key={lk.label}
                    className="footer-link"
                    onClick={() => navigate(lk.route)}
                  >
                    {lk.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="footer-wordmark-wrap">
          <GiantFooterWordmark dark={dark} />
        </div>

        <div className="footer-bottom-bar">
          <div>
            Edvora — AI-Assisted Hybrid Assessment &amp; Integrity Platform · Supervised by Ms. Nergis Gulzar Abbasi
          </div>
          <div className="footer-legal-links">
            <button className="footer-link" style={{ fontSize: 13.5 }} onClick={() => navigate('/resources/architecture')}>
              Architecture
            </button>
            <button className="footer-link" style={{ fontSize: 13.5 }} onClick={() => navigate('/resources/team')}>
              Team
            </button>
          </div>
          <div className="footer-socials" aria-label="Quick Portal Links">
            <button className="social-circle" onClick={() => navigate('/login?role=student')} title="Student Portal">
              <span style={{ fontSize: 11, fontWeight: 700 }}>ST</span>
            </button>
            <button className="social-circle" onClick={() => navigate('/login?role=teacher')} title="Teacher Portal">
              <span style={{ fontSize: 11, fontWeight: 700 }}>TR</span>
            </button>
            <button className="social-circle" onClick={() => navigate('/login?role=admin')} title="Admin Portal">
              <span style={{ fontSize: 11, fontWeight: 700 }}>AD</span>
            </button>
            <button className="social-circle" onClick={() => navigate('/demo')} title="6-Step Flow">
              <span style={{ fontSize: 11, fontWeight: 700 }}>6S</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
