import React, { useState } from 'react';
import { CLASS_ROSTER } from '../data/mockData';

const API_URL = import.meta.env.VITE_API_URL || import.meta.env.VITE_API || 'http://localhost:5000';

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
    </svg>
  );
}

export default function AuthPage({ initialMode = 'login', initialRole = 'Student', onLogin, onBackHome }) {
  // Pages: 'login' | 'register' | 'choose-role' | 'forgot' | 'reset' | 'verify-reset'
  const [page, setPage] = useState(initialMode);
  const [role, setRole] = useState(initialRole);
  const [uid, setUid] = useState(initialRole === 'Student' ? '23-arid-571@uaar.edu.pk' : initialRole === 'Teacher' ? 'teacher@uaar.edu.pk' : '');
  const [rollNo, setRollNo] = useState('23-Arid-571');
  const [name, setName] = useState('');
  const [password, setPassword] = useState(initialRole === 'Admin' ? '' : '••••••••');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('482910');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isAdminLogin = role === 'Admin';

  const finishAuth = (chosenRole, apiUser, token) => {
    if (token) localStorage.setItem('edvora_token', token);
    const normalized = (apiUser?.uid || uid || '').trim().toLowerCase();
    const rosterMatch = CLASS_ROSTER.find(
      (r) => r.uid.toLowerCase() === normalized || r.email.toLowerCase() === normalized
    );
    const formattedRole = chosenRole.charAt(0).toUpperCase() + chosenRole.slice(1).toLowerCase();
    onLogin({
      role: formattedRole,
      uid: apiUser?.uid || uid,
      name: apiUser?.name || name || rosterMatch?.name || formattedRole,
      rosterStatus: formattedRole === 'Student' ? (rosterMatch ? rosterMatch.status : 'Approved') : 'Approved',
    });
  };

  const handleApiLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ uid: uid.trim(), password, role: role.toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed');
      finishAuth(data.user.role, data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleApiRegister = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), uid: uid.trim(), password, role: role.toLowerCase() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed');
      finishAuth(data.user.role, data.user, data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = () => {
    setNotice('');
    setPage('choose-role');
  };

  return (
    <div className="auth-split" style={{ height: '100vh', overflow: 'hidden' }}>
      {/* Left White Form Panel */}
      <div className="auth-right" style={{ background: 'var(--white)', flexDirection: 'column', justifyContent: 'center', padding: '1.5rem 2.5rem', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '420px', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="brand-logo" style={{ color: 'var(--navy)' }} onClick={onBackHome}>
            <img src="/Edvora.png" alt="Edvora" style={{ width: '32px', height: '32px', borderRadius: '8px', objectFit: 'contain' }} />
            <span>Edvora</span>
          </div>
          <button onClick={onBackHome} style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            ← Back to home
          </button>
        </div>

        <div className="auth-card animate-fade-up" style={{ maxWidth: '440px', border: 'none', boxShadow: 'none', padding: 0 }}>
          {/* 1. LOGIN */}
          {page === 'login' && (
            <form
              onSubmit={handleApiLogin}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}
            >
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate)' }}>
                  {isAdminLogin ? 'Institution Admin Sign In' : 'Welcome back'}
                </h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {isAdminLogin ? 'Sign in with your invited admin email and password.' : 'Sign in to your Edvora account'}
                </p>
              </div>

              {!isAdminLogin && (
                <div className="role-tabs" style={{ margin: '0.25rem 0', gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  {['Student', 'Teacher', 'Admin'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      className={`role-tab ${role === r ? 'active' : ''}`}
                      onClick={() => {
                        setRole(r);
                        setUid(r === 'Student' ? '23-arid-571@uaar.edu.pk' : r === 'Teacher' ? 'teacher@uaar.edu.pk' : '');
                        if (r === 'Admin') setPassword('');
                      }}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              )}

              {!isAdminLogin && (
                <>
                  <button type="button" className="btn btn-outline" style={{ width: '100%', padding: '0.65rem' }} onClick={handleGoogleAuth}>
                    <GoogleIcon /> Continue with Google
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                    <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                    <span>OR</span>
                    <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                  </div>
                </>
              )}

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>
                  {isAdminLogin ? 'Admin Email' : 'Email'}
                </label>
                <input
                  type="email"
                  value={uid}
                  onChange={(e) => setUid(e.target.value)}
                  placeholder={isAdminLogin ? 'admin@university.edu' : '23-arid-571@uaar.edu.pk'}
                  autoComplete="email"
                  required
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600 }}>Password</label>
                  {!isAdminLogin && (
                    <button type="button" onClick={() => { setPage('forgot'); setNotice(''); }} style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--blue)' }}>
                      Forgot password?
                    </button>
                  )}
                </div>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required style={{ width: '100%' }} />
              </div>

              {error && <div className="badge badge-red" style={{ padding: '0.5rem 0.75rem' }}>{error}</div>}
              <button type="submit" disabled={loading} className="btn btn-blue" style={{ width: '100%', padding: '0.72rem' }}>
                {loading ? 'Signing in...' : 'Sign in'}
              </button>

              {!isAdminLogin && (
                <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Don&apos;t have an account?{' '}
                  <button type="button" onClick={() => setPage('register')} style={{ color: 'var(--blue)', fontWeight: 600 }}>
                    Sign up
                  </button>
                </div>
              )}
            </form>
          )}

          {/* 2. SIGN UP */}
          {page === 'register' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setError('');
                setPage('choose-role');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}
            >
              <div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--slate)' }}>Create your account</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Start grading smarter in minutes</p>
              </div>

              <div className="role-tabs" style={{ margin: '0.25rem 0', gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {['Student', 'Teacher'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`role-tab ${role === r ? 'active' : ''}`}
                    onClick={() => {
                      setRole(r);
                      setUid(r === 'Student' ? '23-arid-571@uaar.edu.pk' : r === 'Teacher' ? 'teacher@uaar.edu.pk' : 'admin@uaar.edu.pk');
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <button type="button" className="btn btn-outline" style={{ width: '100%', padding: '0.65rem' }} onClick={handleGoogleAuth}>
                <GoogleIcon /> Sign up with Google
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
                <span>OR</span>
                <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
              </div>

              <div className="grid-2" style={{ gap: '0.65rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Full Name</label>
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Muhammad Umar" required style={{ width: '100%', padding: '0.5rem 0.75rem' }} />
                </div>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Roll No</label>
                  <input value={rollNo} onChange={(e) => setRollNo(e.target.value)} placeholder="23-Arid-571" required style={{ width: '100%', padding: '0.5rem 0.75rem' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Email</label>
                <input type="email" value={uid} onChange={(e) => setUid(e.target.value)} placeholder="email@uaar.edu.pk" required style={{ width: '100%', padding: '0.5rem 0.75rem' }} />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%' }} />
              </div>

              <button type="submit" className="btn btn-blue" style={{ width: '100%', padding: '0.72rem' }}>
                Continue
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Already have an account?{' '}
                <button type="button" onClick={() => setPage('login')} style={{ color: 'var(--blue)', fontWeight: 600 }}>
                  Log in
                </button>
              </div>
            </form>
          )}

          {/* 3. CHOOSE ACCOUNT TYPE (Teacher / Student) */}
          {page === 'choose-role' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>Step 2 of 2</span>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--slate)' }}>Choose Account Type</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Select how you will use Edvora</p>
              </div>

              {[
                { id: 'Teacher', title: 'I am a Teacher', desc: 'Create classes, upload student rosters, build rubrics, and review AI grading.' },
                { id: 'Student', title: 'I am a Student', desc: 'Join your class roster, submit typed/code/handwritten work, and view feedback.' },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setRole(item.id)}
                  style={{
                    padding: '1rem',
                    borderRadius: '10px',
                    border: role === item.id ? '2px solid var(--blue)' : '1px solid var(--border)',
                    background: role === item.id ? '#EFF6FF' : 'var(--white)',
                    cursor: 'pointer',
                  }}
                >
                  <strong style={{ display: 'block', color: 'var(--navy)', marginBottom: '0.2rem' }}>{item.title}</strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{item.desc}</span>
                </div>
              ))}

              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
                Admin accounts are created by your university administrator.
              </p>
              {error && <div className="badge badge-red" style={{ padding: '0.5rem 0.75rem' }}>{error}</div>}
              <button className="btn btn-blue" disabled={loading} style={{ width: '100%', padding: '0.72rem' }} onClick={handleApiRegister}>
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </div>
          )}

          {/* 4. FORGOT PASSWORD */}
          {page === 'forgot' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setNotice('A 6-digit reset code has been sent to your email.');
                setPage('verify-reset');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--slate)' }}>Forgot Password</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Enter your university email to receive a reset code.</p>
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>University Email</label>
                <input type="email" value={uid} onChange={(e) => setUid(e.target.value)} placeholder="23-arid-571@uaar.edu.pk" required style={{ width: '100%' }} />
              </div>
              <button type="submit" className="btn btn-blue" style={{ width: '100%', padding: '0.72rem' }}>
                Send Reset Code
              </button>
              <button type="button" onClick={() => setPage('login')} style={{ fontSize: '0.85rem', color: 'var(--blue)', fontWeight: 600 }}>
                ← Back to Login
              </button>
            </form>
          )}

          {/* 4b. VERIFY RESET CODE */}
          {page === 'verify-reset' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setNotice('Code verified! Please enter your new password.');
                setPage('reset');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
            >
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--slate)' }}>Verify Reset Code</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Enter the 6-digit code sent to <strong>{uid}</strong>.
                </p>
              </div>
              {notice && <div className="badge badge-blue" style={{ padding: '0.5rem 0.75rem' }}>{notice}</div>}
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Verification Code</label>
                <input
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  style={{ width: '100%', textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.35em', fontWeight: 700 }}
                  required
                />
              </div>
              <button type="submit" className="btn btn-blue" style={{ width: '100%', padding: '0.72rem' }}>
                Verify Code
              </button>
              <button type="button" onClick={() => setNotice('Reset code resent!')} style={{ fontSize: '0.83rem', color: 'var(--blue)', fontWeight: 600 }}>
                Resend code
              </button>
            </form>
          )}

          {/* 5. RESET PASSWORD */}
          {page === 'reset' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setNotice('Password updated! You can now sign in.');
                setPage('login');
              }}
              style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}
            >
              <div>
                <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--slate)' }}>Reset Password</h2>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Create a strong new password for your account.</p>
              </div>
              {notice && <div className="badge badge-blue" style={{ padding: '0.5rem 0.75rem' }}>{notice}</div>}
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>New Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.3rem' }}>Confirm New Password</label>
                <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={{ width: '100%' }} />
              </div>
              <button type="submit" className="btn btn-blue" style={{ width: '100%', padding: '0.72rem' }}>
                Update Password
              </button>
            </form>
          )}

        </div>
      </div>

      {/* Right Deep Navy Experience Panel (matching GradyAI) */}
      <div className="auth-left" style={{ justifyContent: 'center', padding: '2rem 3rem' }}>
        <div style={{ maxWidth: '440px' }} className="animate-fade-up">
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '0.35rem', color: '#FFFFFF' }}>
            Sign in to Try Edvora for Yourself
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#CBD5E1', marginBottom: '1.35rem' }}>
            Here&apos;s what you will experience:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.35rem' }}>
            {[
              { num: 1, title: 'Set up and steer the grading', desc: 'Upload the assignment, student submissions, and steer with optional rubrics, instructions, and answer keys.' },
              { num: 2, title: 'Review results and regrade the class', desc: 'If you spot a rubric issue or a question many students misread, add a comment to adjust in one click.' },
              { num: 3, title: 'Edit any grade or comment', desc: 'You stay in full control. Edit any grade or piece of feedback for any student before grades are finalized.' },
              { num: 4, title: 'See where the class is struggling', desc: 'After you finalize grades and feedback, Edvora delivers class analytics to pinpoint weak topics.' },
            ].map((step) => (
              <div key={step.num} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    border: '1px solid rgba(255,255,255,0.3)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    flexShrink: 0,
                    marginTop: '0.1rem',
                  }}
                >
                  {step.num}
                </div>
                <div>
                  <strong style={{ fontSize: '0.95rem', color: '#FFFFFF', display: 'block', marginBottom: '0.2rem' }}>{step.title}</strong>
                  <span style={{ fontSize: '0.82rem', color: '#CBD5E1', lineHeight: 1.5 }}>{step.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: '#FFFFFF', color: 'var(--slate)', borderRadius: '10px', padding: '1.1rem 1.25rem' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.25rem' }}>No assignments handy?</strong>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              We&apos;ve prepared a full course assignment sample with student submissions ready to grade, so you can run Edvora end-to-end on your very first visit.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
