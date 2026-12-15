import React, { useState } from 'react';
import LandingPage from './pages/LandingPage';
import MarketingPages from './pages/MarketingPages';
import AuthPage from './pages/AuthPage';
import StudentPortal from './pages/StudentPortal';
import TeacherPortal from './pages/TeacherPortal';
import AdminPortal from './pages/AdminPortal';
import SuperAdminPortal from './pages/SuperAdminPortal';
import AdminSetPassword from './pages/AdminSetPassword';

export default function App() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isSuperAdminRoute = path.startsWith('/super-admin');
  const isAdminSetPassword = path.startsWith('/admin/set-password');
  const isAdminLogin = path.startsWith('/admin/login');
  const [view, setView] = useState(
    isSuperAdminRoute ? 'super-admin' : isAdminSetPassword ? 'admin-set-password' : isAdminLogin ? 'auth' : 'page'
  );
  const [currentPage, setCurrentPage] = useState('home');
  const [authConfig, setAuthConfig] = useState({ mode: 'login', role: isAdminLogin ? 'Admin' : 'Student' });
  const [user, setUser] = useState(null);

  const handleNavigatePage = (pageId) => {
    setCurrentPage(pageId);
    setView('page');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateAuth = (mode, role) => {
    setAuthConfig({ mode, role });
    setView('auth');
  };

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
    setView('portal');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
    setView('page');
  };

  if (view === 'super-admin') {
    return <SuperAdminPortal onExitToHome={() => handleNavigatePage('home')} />;
  }

  if (view === 'admin-set-password') {
    return (
      <AdminSetPassword
        onGoToAdminLogin={() => {
          window.history.replaceState({}, '', '/admin/login');
          handleNavigateAuth('login', 'Admin');
        }}
      />
    );
  }

  if (view === 'auth') {
    return (
      <AuthPage
        initialMode={authConfig.mode}
        initialRole={authConfig.role}
        onLogin={handleLogin}
        onBackHome={() => handleNavigatePage('home')}
      />
    );
  }

  if (view === 'portal' && user) {
    if (user.role === 'Teacher') return <TeacherPortal user={user} onLogout={handleLogout} />;
    if (user.role === 'Admin') return <AdminPortal user={user} onLogout={handleLogout} />;
    return <StudentPortal user={user} onLogout={handleLogout} />;
  }

  if (currentPage === 'home') {
    return <LandingPage onNavigatePage={handleNavigatePage} onNavigateAuth={handleNavigateAuth} />;
  }

  return (
    <MarketingPages
      pageId={currentPage}
      onNavigatePage={handleNavigatePage}
      onNavigateAuth={handleNavigateAuth}
    />
  );
}
