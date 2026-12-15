import React, { useState, useEffect, useRef } from 'react';
import { NAV_MENUS } from '../data/siteData.js';
import { BrandWordmark, Ic } from './Icons.jsx';

export default function Navbar({ route, navigate, dark = false, minimal = false }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [route]);

  const go = (target) => {
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(target);
  };

  if (minimal) {
    return (
      <header className="codio-header minimal" ref={headerRef}>
        <button className="brand-logo-btn" onClick={() => go('/')} aria-label="Edvora Home">
          <BrandWordmark dark={dark} />
        </button>
        <div className="header-right">
          <button className="btn-pill sm gray" onClick={() => go('/')}>
            <Ic n="arrowLeft" size={14} /> Back to Home
          </button>
          <button className="btn-pill sm sky" onClick={() => go('/login')}>
            Open Portals
          </button>
        </div>
      </header>
    );
  }

  const toggle = (name) => setOpenMenu((prev) => (prev === name ? null : name));

  const renderDropdown = (key) => {
    if (openMenu !== key) return null;
    const items = NAV_MENUS[key];
    return (
      <div className="nav-dropdown" role="menu">
        {items.map((item) => (
          <button
            key={item.route}
            className="nav-dropdown-item"
            role="menuitem"
            onClick={() => go(item.route)}
          >
            <div className="nav-dropdown-title">{item.title}</div>
            <div className="nav-dropdown-desc">{item.desc}</div>
          </button>
        ))}
      </div>
    );
  };

  return (
    <>
      <header className="codio-header" ref={headerRef}>
        <div className="header-left">
          <button className="brand-logo-btn" onClick={() => go('/')} aria-label="Edvora Home">
            <BrandWordmark dark={dark} />
          </button>

          <nav className="header-nav" aria-label="Primary Navigation">
            <div className="nav-item-wrap">
              <button
                className={`nav-pill${openMenu === 'platform' ? ' open' : ''}`}
                onClick={() => toggle('platform')}
                aria-expanded={openMenu === 'platform'}
              >
                <span>Platform</span>
                <span className="nav-pill-circle">{openMenu === 'platform' ? '−' : '+'}</span>
              </button>
              {renderDropdown('platform')}
            </div>

            <div className="nav-item-wrap">
              <button
                className={`nav-pill${openMenu === 'workflow' ? ' open' : ''}`}
                onClick={() => toggle('workflow')}
                aria-expanded={openMenu === 'workflow'}
              >
                <span>Workflow</span>
                <span className="nav-pill-circle">{openMenu === 'workflow' ? '−' : '+'}</span>
              </button>
              {renderDropdown('workflow')}
            </div>

            <div className="nav-item-wrap">
              <button
                className={`nav-pill${openMenu === 'architecture' ? ' open' : ''}`}
                onClick={() => toggle('architecture')}
                aria-expanded={openMenu === 'architecture'}
              >
                <span>Architecture</span>
                <span className="nav-pill-circle">{openMenu === 'architecture' ? '−' : '+'}</span>
              </button>
              {renderDropdown('architecture')}
            </div>

            <button
              className={`nav-pill direct${route === '/portals' ? ' active-route' : ''}`}
              onClick={() => go('/portals')}
            >
              Portals
            </button>
          </nav>
        </div>

        <div className="header-right">
          <button
            className="login-circle-btn hide-mobile"
            onClick={() => go('/login')}
            aria-label="Login to Edvora Portal"
            title="Login / Register"
          >
            <Ic n="user" size={16} />
          </button>

          <button
            className={`btn-pill sm ${dark ? 'white-cta' : 'black'} hide-mobile`}
            onClick={() => go('/demo')}
          >
            6-Step Flow
          </button>

          <div className="nav-item-wrap hide-mobile">
            <button
              className={`btn-pill sm sky${openMenu === 'try' ? ' open' : ''}`}
              onClick={() => toggle('try')}
              aria-expanded={openMenu === 'try'}
            >
              <span>Try Portal</span>
              <Ic n="chevDown" size={14} />
            </button>

            {openMenu === 'try' && (
              <div className="nav-dropdown right-aligned" role="menu">
                <button className="nav-dropdown-simple" onClick={() => go('/login?role=student')}>
                  <span>Student Portal</span>
                  <Ic n="arrowRight" size={14} />
                </button>
                <button className="nav-dropdown-simple" onClick={() => go('/login?role=teacher')}>
                  <span>Teacher Portal</span>
                  <Ic n="arrowRight" size={14} />
                </button>
                <button className="nav-dropdown-simple" onClick={() => go('/login?role=admin')}>
                  <span>Admin Portal</span>
                  <Ic n="arrowRight" size={14} />
                </button>
              </div>
            )}
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
          >
            <Ic n={mobileOpen ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-drawer">
          {[
            { label: 'Platform', items: NAV_MENUS.platform },
            { label: 'Workflow', items: NAV_MENUS.workflow },
            { label: 'Architecture', items: NAV_MENUS.architecture },
          ].map((grp) => (
            <div key={grp.label} style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: 14 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-interact-gray)', marginBottom: 8 }}>
                {grp.label}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {grp.items.map((it) => (
                  <button
                    key={it.route}
                    style={{ textAlign: 'left', fontSize: 17, fontWeight: 600, padding: '4px 0' }}
                    onClick={() => go(it.route)}
                  >
                    {it.title}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <button
            style={{ textAlign: 'left', fontSize: 18, fontWeight: 600, padding: '6px 0' }}
            onClick={() => go('/portals')}
          >
            Portals Hub
          </button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            <button className="btn-pill md black" onClick={() => go('/demo')}>
              6-Step Live Flow
            </button>
            <button className="btn-pill md sky" onClick={() => go('/login?role=student')}>
              Student Portal
            </button>
            <button className="btn-pill md purple" onClick={() => go('/login?role=teacher')}>
              Teacher Portal
            </button>
            <button className="btn-pill md outline" onClick={() => go('/login?role=admin')}>
              Admin Portal
            </button>
          </div>
        </div>
      )}
    </>
  );
}
