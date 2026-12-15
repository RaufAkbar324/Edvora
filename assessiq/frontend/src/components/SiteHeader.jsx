import React, { useEffect, useRef, useState } from 'react';

export const NAV_GROUPS = [
  {
    id: 'about',
    label: 'About Us',
    items: [
      { id: 'about-company', label: 'Our Company' },
      { id: 'about-mission', label: 'Our Mission & Vision' },
      { id: 'about-contact', label: 'Contact Us' },
    ],
  },
  {
    id: 'features',
    label: 'Features',
    items: [
      { id: 'feat-essay', label: 'AI Essay Grading' },
      { id: 'feat-written', label: 'Written Answer Grading' },
      { id: 'feat-code', label: 'Programming Assignment Grading' },
      { id: 'feat-exam', label: 'Exam Management' },
      { id: 'feat-handwritten', label: 'Handwritten Answer Grading' },
      { id: 'feat-analytics', label: 'Analytics & Reports' },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    items: [
      { id: 'sol-schools', label: 'For Schools' },
      { id: 'sol-universities', label: 'For Universities' },
      { id: 'sol-teachers', label: 'For Teachers' },
      { id: 'sol-students', label: 'For Students' },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    items: [
      { id: 'res-blog', label: 'Blog' },
      { id: 'res-help', label: 'Help Center' },
      { id: 'res-faqs', label: 'FAQs' },
      { id: 'res-docs', label: 'Documentation' },
    ],
  },
];

export default function SiteHeader({ currentPage, onNavigatePage, onNavigateAuth }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header ref={navRef} className={`landing-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="landing-nav-inner">
        <div className="brand-logo" onClick={() => onNavigatePage('home')}>
          <img src="/Edvora.png" alt="Edvora" style={{ width: '52px', height: '52px', borderRadius: '10px', objectFit: 'contain' }} />
          <span>Edvora</span>
        </div>

        <nav className="landing-links">
          <button
            className={`nav-trigger ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigatePage('home')}
          >
            Home
          </button>

          {NAV_GROUPS.map((group) => (
            <div
              key={group.id}
              className="nav-item-wrap"
              onMouseEnter={() => setOpenMenu(group.id)}
            >
              <button
                className={`nav-trigger ${openMenu === group.id || group.items.some((i) => i.id === currentPage) ? 'active' : ''}`}
                onClick={() => setOpenMenu(openMenu === group.id ? null : group.id)}
              >
                {group.label} <span style={{ fontSize: '0.7rem', transition: 'transform 0.2s', transform: openMenu === group.id ? 'rotate(180deg)' : 'none' }}>▾</span>
              </button>
              {openMenu === group.id && (
                <div className="nav-dropdown">
                  {group.items.map((item) => (
                    <button
                      key={item.id}
                      className="nav-dropdown-item"
                      onClick={() => {
                        onNavigatePage(item.id);
                        setOpenMenu(null);
                      }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
          <button
            className="btn btn-sm landing-nav-login"
            onClick={() => onNavigateAuth('login', 'Student')}
          >
            Log in
          </button>
          <button className="btn btn-blue btn-sm" style={{ borderRadius: '999px', padding: '0.5rem 1.1rem' }} onClick={() => onNavigateAuth('register', 'Teacher')}>
            Sign up for free
          </button>
        </div>
      </div>
    </header>
  );
}
